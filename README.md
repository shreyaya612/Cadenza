# Cadenza — Sheet Music to Playable Sound

Cadenza is an interactive Optical Music Recognition (OMR) studio that turns images of printed piano sheet music into verified notation, expressive piano audio, and downloadable digital formats.

## Features

- **Guided 4-Step Studio**: Upload a PNG/JPG score, inspect and correct uncertain symbols, shape tempo (`50–150%`) and key transposition (`-12 to +12` semitones), and export all formats.
- **Confidence-Guided Review**: Displays predicted `**kern` tokens alongside confidence meters and flagged-token indicators while preserving original predictions.
- **Real-Time Audio Visualiser**: Connects directly to the Web Audio API (`AudioContext` + `AnalyserNode`) to visualise live audio frequency and amplitude during playback.
- **Multi-Format Exports**: Downloads real generated `.mid`, `.wav`, and `.musicxml` files with proper MIME types and descriptive filenames.
- **Responsive & Accessible**: Keyboard navigation, focus indicators, mobile navigation drawer, and `prefers-reduced-motion` support.

## Architecture Overview

- `src/pages/` — `Home.jsx`, `Explore.jsx`, `Studio.jsx`, `About.jsx`, `HowItWorks.jsx`, and `Results.jsx` (Technical Evaluation accessible at `/evaluation`)
- `src/config/exploreCatalog.js` — Curated Classical, Romantic, and Contemporary piano collections with generated PNG previews and Studio handoff
- `src/components/studio/` — `StepTracker.jsx`, `UploadStep.jsx`, `CorrectStep.jsx`, `PlaybackStep.jsx`, `ExportStep.jsx`
- `src/components/ui/` — `MusicalLandscape.jsx`, `Waveform.jsx`, `TicketCard.jsx`, `Loader.jsx`, `Logo.jsx`, `Button.jsx`
- `src/hooks/useAudioPlayer.js` — `<audio>` element + Web Audio `AnalyserNode` controller
- `src/api/index.js` — Switches between browser demo engine (`src/api/mockApi.js`) and Flask integration client (`src/api/realApi.js`)
- `backend/app.py` — Flask API bridge exposing `/api/predict`, `/api/convert`, and `/api/synthesize`

## Local Setup (Frontend)

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. By default (`VITE_USE_MOCK` unset or `true`), Cadenza runs the in-browser MIDI, MusicXML, and WAV synthesis engine so every Studio control and download works immediately.

### Production Build

```bash
npm run build
npm run preview
```

## Backend Integration (Stage 1–3 Flask API)

1. Copy `.env.example` to `.env` and configure:
   ```env
   VITE_USE_MOCK=false
   VITE_API_URL=http://localhost:5000
   CADENZA_SOUNDFONT=/path/to/SalamanderGrandPiano.sf2
   ```
2. Install Python dependencies and FluidSynth on your system:
   ```bash
   pip install -r backend/requirements.txt
   ```
3. Place the Stage 1–3 modules inside `backend/stages/`:
   - `backend/stages/stage1.py` exporting `predict(image_path: str) -> {"kern_tokens": [...], "confidence_scores": [...]}`
   - Optional overrides `backend/stages/stage2.py` (`convert(...)`) and `backend/stages/stage3.py` (`synthesize(...)`) — if omitted, `backend/app.py` uses `music21` for transposition/MusicXML/MIDI and `pretty_midi` + `fluidsynth` for tempo scaling and WAV synthesis.
4. Start the backend server:
   ```bash
   python backend/app.py
   ```
5. Start the frontend with `VITE_USE_MOCK=false`.

## Evaluation Benchmarks

Model evaluation values live in `src/config/results.js`. Until measured benchmark runs are entered there, the Results page displays an honest `Unavailable` / `Evaluation Pending` state and keeps individual user Studio session summaries separate from model benchmarks.

## Deployment

- **Static / Jamstack Hosting (Vercel, Netlify, Cloudflare Pages)**: Build with `npm run build` and deploy the `dist/` directory. Set `VITE_USE_MOCK=false` and `VITE_API_URL` to your deployed Flask API URL when connecting the Python backend.
- **Hugging Face Spaces (Streamlit SDK)**: A compatible `streamlit_app.py` and root `requirements.txt` are included. Build `dist/` (`npm run build`) before pushing to the Space.
