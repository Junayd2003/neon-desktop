// The visualisers, in menu order, and the hologram's shapes. spin: you can drag it round. art: made around the playing album's cover. PICKS: which MilkDrop preset is behind an id (the others are in flat-scenes.js and three-scenes.js)
const me = 'Neon Desktop';
export const LIST = [
  { id: 'cover', name: 'Cover Pulse', dim: 2, by: me, art: true }, { id: 'hud', name: 'Target HUD', dim: 2, by: me }, { id: 'ribbons', name: 'Light Threads', dim: 2, by: me },
  { id: 'kaleido', name: 'Kaleidoscope', dim: 2, by: me }, { id: 'mandala', name: 'Mandala Chasers', dim: 2, by: 'Phat + Fishbrain + Eo.S.' }, { id: 'magma', name: "Magellan's Nebula", dim: 2, by: 'TonyMilkdrop + Flexi' }, { id: 'magmab', name: "Magellan's Nebula II", dim: 2, by: 'TonyMilkdrop + Flexi' },
  { id: 'jelly', name: 'Jellyfish Mandala', dim: 2, by: 'Flexi' }, { id: 'passage', name: 'Mandala Passage', dim: 2, by: 'Cope' }, { id: 'fractal', name: 'Fractal Drop', dim: 2, by: 'Rovastar + Loadus + Geiss' }, { id: 'acid', name: 'Smashing Fractals', dim: 2, by: 'Flexi' },
  { id: 'relief', name: 'Cover Sculpture', dim: 3, by: me, spin: true, art: true }, { id: 'blackhole', name: 'Black Hole', dim: 3, by: 'xDi8blox, reworked', spin: true }, { id: 'nebula', name: 'Nebula', dim: 3, by: 'xDi8blox, reworked', spin: true }, { id: 'sphere', name: 'Pulse Sphere', dim: 3, by: 'after S. Sutar', spin: true },
  { id: 'warp', name: 'Hyperspace', dim: 3, by: 'xDi8blox' },
];
export const HOLOS = [{ id: 'cover', name: 'Cover Pulse', art: true }, { id: 'vinyl', name: 'Vinyl', art: true }, { id: 'globe', name: 'Globe' }, { id: 'helix', name: 'Helix' }, { id: 'bars', name: 'Equaliser' }, { id: 'tesseract', name: 'Tesseract' }, { id: 'heart', name: 'Heart' }];
// calm: a preset that is too loud as it comes: [brightness, colour, speed]
export const PICKS = { milk: { mandala: 'Phat+fiShbRaiN+Eo.S_Mandala_Chasers_remix', magma: "TonyMilkdrop - Magellan's Nebula [Flexi - you enter first + multiverse]", magmab: "TonyMilkdrop - Magellan's Nebula [Flexi - fancy + $this shall not retain]", jelly: 'flexi - jelly fish mandala', passage: 'Cope - Passage (mandala mix)', fractal: 'Rovastar + Loadus + Geiss - Tone-mapped FractalDrop 7c',
  acid: 'Flexi - smashing fractals [acid etching mix]' } };
export const CALM = { magma: [.68, .8, .6], magmab: [.7, .9, .55], passage: [.7, .95, .8] };
