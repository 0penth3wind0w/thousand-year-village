/** Crafts a villager can discover. Effects are read by the food, sea and health systems. */
export type Need = 'hunger' | 'sea' | 'sickness' | 'field' | 'any';
export interface CraftDef { id: string; name: string; need: Need; first: string }

export const CRAFTS: CraftDef[] = [
  { id: 'nets', name: 'knotted nets', need: 'hunger', first: 'knotted a net wide enough for a whole shoal' },
  { id: 'traps', name: 'stone fish-traps', need: 'hunger', first: 'built a ring of stones that caught fish as the tide fell' },
  { id: 'keel', name: 'deep-keeled boats', need: 'sea', first: 'built a boat with a deep keel that would not roll over' },
  { id: 'stars', name: 'steering by stars', need: 'sea', first: 'learned to steer home by the stars' },
  { id: 'salting', name: 'salting fish', need: 'hunger', first: 'found that fish packed in sea salt would keep all winter' },
  { id: 'jars', name: 'sealed jars', need: 'hunger', first: 'fired clay jars that kept the damp and the mice out' },
  { id: 'manure', name: 'seaweed manure', need: 'field', first: 'dug seaweed into tired soil and saw it recover' },
  { id: 'plough', name: 'the plough', need: 'field', first: 'dragged a hooked branch through the soil and made the first plough' },
  { id: 'resting', name: 'resting the fields', need: 'field', first: 'showed that a field left alone for a year gives more the next' },
  { id: 'terraces', name: 'terraces', need: 'field', first: 'cut steps into the hillside and planted them' },
  { id: 'ditches', name: 'watering ditches', need: 'field', first: 'led water to the fields through ditches' },
  { id: 'acorns', name: 'acorn bread', need: 'hunger', first: 'washed the bitterness out of acorns and baked them' },
  { id: 'goats', name: 'goat-keeping', need: 'hunger', first: 'penned the wild goats and got milk from them' },
  { id: 'bark', name: 'fever bark', need: 'sickness', first: 'brewed a bark that cooled fevers' },
  { id: 'midwife', name: 'midwifery', need: 'sickness', first: 'learned to turn a child in the womb' },
  { id: 'boiling', name: 'boiling water', need: 'sickness', first: 'noticed that those who boiled their water stayed well' },
  { id: 'bones', name: 'bone-setting', need: 'any', first: 'set a broken leg so well that it carried weight again' },
  { id: 'knots', name: 'knot records', need: 'any', first: 'began to keep debts and dates in knotted cord' },
  { id: 'songs', name: 'memory songs', need: 'any', first: 'put the old stories into songs, so they were harder to forget' },
];
export const craft = (id: string): CraftDef => CRAFTS.find((c) => c.id === id)!;
