// Every instrument-specific string/value lives here.
// Adding a new instrument later = adding one object to this file,
// not touching any component.

export const piano = {
  id: 'piano',
  label: 'Piano',
  heroCopy: 'Upload your piano sheet music',
  uploadHint: 'PNG or JPG — a clean scan or a phone photo both work.',
  keyRange: [21, 108], // MIDI note range, used for piano-roll rendering
  soundfontLabel: 'Salamander Grand Piano',
  acceptedFileTypes: ['image/png', 'image/jpeg'],
}

export const instruments = { piano }

export const DEFAULT_INSTRUMENT = 'piano'
