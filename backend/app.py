"""Cadenza Flask integration server.

Exposes the exact API endpoints expected by src/api/realApi.js:
  POST /api/predict     -> Stage 1 OMR prediction
  POST /api/convert     -> Stage 2 MusicXML & MIDI conversion (with music21 transposition)
  POST /api/synthesize  -> Stage 3 MIDI tempo scaling (pretty_midi) & FluidSynth WAV synthesis

Generated artifacts are served from Flask's static directory (/static/outputs/...).
"""

from __future__ import annotations

import importlib
import os
import subprocess
import uuid
from pathlib import Path
from typing import Any

from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.utils import secure_filename

BASE_DIR = Path(__file__).resolve().parent
UPLOAD_DIR = BASE_DIR / "uploads"
OUTPUT_DIR = BASE_DIR / "static" / "outputs"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

ALLOWED_EXTENSIONS = {".png", ".jpg", ".jpeg"}
CONFIDENCE_THRESHOLD = 0.70

app = Flask(__name__, static_folder=str(BASE_DIR / "static"))
CORS(app)


def _load_stage(module_name: str, func_name: str):
    """Attempt to import an optional Stage 1/2/3 module placed under backend/stages/."""
    try:
        mod = importlib.import_module(f"stages.{module_name}")
        return getattr(mod, func_name, None)
    except ImportError:
        return None


def _tokens_to_music21_stream(kern_tokens: list[str]):
    """Parse **kern tokens into a music21 stream using humdrum/kern converter."""
    import music21  # type: ignore

    kern_lines = ["**kern"]
    for tok in kern_tokens:
        clean = str(tok).strip()
        if clean:
            kern_lines.append(clean)
    kern_lines.append("*-")
    kern_text = "\n".join(kern_lines)
    return music21.converter.parseData(kern_text, format="humdrum")


def _scale_midi_tempo(src_midi: Path, dst_midi: Path, tempo_pct: float) -> None:
    """Scale MIDI note/control timings without mutating the original unscaled MIDI."""
    import pretty_midi  # type: ignore

    pm = pretty_midi.PrettyMIDI(str(src_midi))
    scale = 100.0 / max(50.0, min(150.0, float(tempo_pct)))

    for inst in pm.instruments:
        for note in inst.notes:
            note.start *= scale
            note.end *= scale
        for cc in inst.control_changes:
            cc.time *= scale
        for pb in inst.pitch_bends:
            pb.time *= scale

    pm.write(str(dst_midi))


def _render_with_fluidsynth(midi_path: Path, wav_path: Path) -> None:
    """Render MIDI to WAV via FluidSynth using the configured SoundFont."""
    soundfont = os.environ.get("CADENZA_SOUNDFONT", "")
    if not soundfont or not Path(soundfont).exists():
        raise RuntimeError(
            "CADENZA_SOUNDFONT is not set or points to a missing .sf2 file."
        )
    cmd = [
        "fluidsynth",
        "-ni",
        soundfont,
        str(midi_path),
        "-F",
        str(wav_path),
        "-r",
        "44100",
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        raise RuntimeError(f"FluidSynth failed: {proc.stderr.strip() or proc.stdout.strip()}")


@app.post("/api/predict")
def api_predict():
    if "image" not in request.files:
        return jsonify({"error": "No image file provided under form field 'image'."}), 400

    image_file = request.files["image"]
    filename = secure_filename(image_file.filename or "score.png")
    ext = Path(filename).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        return jsonify({"error": "Unsupported image type. Use PNG or JPG/JPEG."}), 400

    saved_path = UPLOAD_DIR / f"{uuid.uuid4().hex}{ext}"
    image_file.save(saved_path)

    stage1_predict = _load_stage("stage1", "predict")
    if stage1_predict is None:
        return (
            jsonify(
                {
                    "error": (
                        "Stage 1 OMR model (backend/stages/stage1.py -> predict) is not "
                        "installed yet. Enable browser demo mode (VITE_USE_MOCK=true) or "
                        "place your Stage 1 prediction module in backend/stages/stage1.py."
                    )
                }
            ),
            503,
        )

    try:
        result: dict[str, Any] = stage1_predict(str(saved_path))
        return jsonify(
            {
                "kern_tokens": result["kern_tokens"],
                "confidence_scores": result["confidence_scores"],
            }
        )
    except Exception as exc:
        return jsonify({"error": f"Stage 1 prediction error: {exc}"}), 500


@app.post("/api/convert")
def api_convert():
    body = request.get_json(silent=True) or {}
    tokens = body.get("kern_tokens")
    confidences = body.get("confidence_scores") or []
    transpose = int(body.get("transpose", 0))

    if not isinstance(tokens, list) or not tokens:
        return jsonify({"error": "kern_tokens must be a non-empty list."}), 400

    flagged_tokens = [
        {"token_index": idx, "token": tok, "confidence": confidences[idx]}
        for idx, tok in enumerate(tokens)
        if idx < len(confidences) and float(confidences[idx]) < CONFIDENCE_THRESHOLD
    ]

    stage2_convert = _load_stage("stage2", "convert")
    job_id = uuid.uuid4().hex[:10]
    xml_name = f"cadenza-{job_id}-t{transpose}.musicxml"
    mid_name = f"cadenza-{job_id}-t{transpose}.mid"
    xml_path = OUTPUT_DIR / xml_name
    mid_path = OUTPUT_DIR / mid_name

    try:
        if stage2_convert is not None:
            out = stage2_convert(
                tokens,
                confidences,
                transpose=transpose,
                musicxml_path=str(xml_path),
                midi_path=str(mid_path),
            )
            return jsonify(
                {
                    "musicxml_url": out.get("musicxml_url", f"/static/outputs/{xml_name}"),
                    "midi_url": out.get("midi_url", f"/static/outputs/{mid_name}"),
                    "flagged_tokens": out.get("flagged_tokens", flagged_tokens),
                }
            )

        score = _tokens_to_music21_stream(tokens)
        if transpose != 0:
            score = score.transpose(transpose)

        score.write("musicxml", fp=str(xml_path))
        score.write("midi", fp=str(mid_path))

        return jsonify(
            {
                "musicxml_url": f"/static/outputs/{xml_name}",
                "midi_url": f"/static/outputs/{mid_name}",
                "flagged_tokens": flagged_tokens,
            }
        )
    except ImportError as exc:
        return jsonify({"error": f"Stage 2 dependency missing ({exc}). Install music21."}), 503
    except Exception as exc:
        return jsonify({"error": f"Stage 2 conversion error: {exc}"}), 500


@app.post("/api/synthesize")
def api_synthesize():
    body = request.get_json(silent=True) or {}
    midi_url = str(body.get("midi_url", ""))
    tempo = float(body.get("tempo", 100))

    if not midi_url:
        return jsonify({"error": "midi_url is required."}), 400

    midi_filename = Path(midi_url.split("?")[0]).name
    src_midi = OUTPUT_DIR / midi_filename
    if not src_midi.exists():
        return jsonify({"error": f"Source MIDI file not found: {midi_filename}"}), 404

    job_id = uuid.uuid4().hex[:8]
    scaled_midi = OUTPUT_DIR / f"{src_midi.stem}-tempo{int(tempo)}-{job_id}.mid"
    wav_name = f"{src_midi.stem}-tempo{int(tempo)}-{job_id}.wav"
    wav_path = OUTPUT_DIR / wav_name

    stage3_synthesize = _load_stage("stage3", "synthesize")

    try:
        _scale_midi_tempo(src_midi, scaled_midi, tempo)

        if stage3_synthesize is not None:
            out = stage3_synthesize(str(scaled_midi), output_wav=str(wav_path), tempo=tempo)
            return jsonify({"wav_url": out.get("wav_url", f"/static/outputs/{wav_name}")})

        _render_with_fluidsynth(scaled_midi, wav_path)
        return jsonify({"wav_url": f"/static/outputs/{wav_name}"})
    except ImportError as exc:
        return jsonify({"error": f"Stage 3 dependency missing ({exc}). Install pretty_midi."}), 503
    except Exception as exc:
        return jsonify({"error": f"Stage 3 synthesis error: {exc}"}), 500


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    app.run(host="0.0.0.0", port=port, debug=os.environ.get("FLASK_ENV") == "development")
