// Fill these in from Person 1/2/3's evaluation output. null shows as "—".
export const omrResults = [
  { model: 'Baseline A — CNN + BiLSTM', ser: null, seqErr: null },
  { model: 'Baseline B — CNN + Transformer', ser: null, seqErr: null },
  { model: 'ViT encoder (ours)', ser: null, seqErr: null },
]

export const postProcess = { precision: null, recall: null, f1: null } // Stage 2 note-level
export const synthesis = {
  mosFlat: null, // MOS 1–5, flat soundfont playback
  mosExpressive: null, // MOS 1–5, expressive rendering
  onsetErrMs: null,
  velocityDev: null,
}