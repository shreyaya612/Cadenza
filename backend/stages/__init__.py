# Stage integration package.
# Drop Stage 1/2/3 modules here as:
#   backend/stages/stage1.py -> predict(image_path: str) -> {"kern_tokens": [...], "confidence_scores": [...]}
#   backend/stages/stage2.py -> convert(tokens, confidences, transpose=0, musicxml_path=..., midi_path=...)
#   backend/stages/stage3.py -> synthesize(midi_path, output_wav=..., tempo=100)
