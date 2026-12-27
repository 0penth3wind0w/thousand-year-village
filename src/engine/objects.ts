/**
 * The things a player can leave behind. What an object really does is fixed here, and so are the
 * ways it can be misread. Which reading wins depends on who finds it, where, and in what sort of year.
 * How the paper describes it lives in src/lang/<code>/news/bank/objects.
 */
import type { Trait } from './types.ts';

export type Mood = 'use' | 'awe' | 'dread' | 'delight';
export interface Reading {
  key: string;
  mood: Mood;
  /** Finders and tellers with these traits lean towards it. */
  fits: Trait[];
  /** What the village calls it. Follows no article of its own. */
  name: string;
  /** What it is, after "it is". */
  gloss: string;
  /** After "no one may". */
  ban?: string;
  /** After "everyone must". */
  duty?: string;
  /** A feast day. `act` follows "the village". */
  feast?: { name: string; act: string };
}
export interface ObjectKind {
  id: string;
  /** The modern name, for the player only. The paper never prints it. */
  name: string;
  /** Chance each year that it does what it does, while it still works. */
  wakes?: number;
  /** Years it keeps working once found. Left out if it never stops. */
  runs?: number;
  /** Chance each year of being broken. */
  breaks?: number;
  /** Years until it has worn, faded or rotted away. Left out if it never does. */
  lasts?: number;
  shines?: true; loud?: true; floats?: true; heavy?: true; burns?: true;
  /** `tall`: will not go on a shelf or under an arm. `bulky`: will, but not into a basket or behind the flour. Only for the wording. */
  size?: 'tall' | 'bulky';
  readings: [Reading, Reading, Reading, Reading];
  /** What people do with it when they treat it as a tool. After "to". */
  uses: [string, string, string];
}

export const OBJECTS: readonly ObjectKind[] = [
  {
    id: 'umbrella', size: 'bulky', name: 'an umbrella', wakes: 0.05, breaks: 0.01, lasts: 170, floats: true, burns: true,
    readings: [
      { key: 'wing', mood: 'awe', fits: ['pious', 'curious'], name: 'Night Wing', gloss: 'the wing of a bird that has not come back for it', duty: 'look up before leaving the house', feast: { name: 'Unfolding', act: 'stands on the hill with its arms out' } },
      { key: 'house', mood: 'use', fits: ['patient', 'humble', 'generous'], name: 'Smallest House', gloss: 'a house for one person, without a floor', duty: 'knock before speaking to someone standing under it' },
      { key: 'mouth', mood: 'dread', fits: ['fearful', 'stern'], name: 'Black Mouth', gloss: 'a mouth that shuts on whoever is holding it', ban: 'open it under a roof' },
      { key: 'flower', mood: 'delight', fits: ['restless', 'boastful'], name: 'Rain Flower', gloss: 'a flower that opens only in bad weather', feast: { name: 'First Opening', act: 'goes out in the rain on purpose' } },
    ],
    uses: ['carry eggs in', 'keep the rain off a hen', 'dry herring under'],
  },
  {
    id: 'mirror', name: 'a hand mirror', breaks: 0.013, shines: true,
    readings: [
      { key: 'aunt', mood: 'awe', fits: ['pious', 'loyal'], name: 'Watching Aunt', gloss: 'a dead aunt, who looks out whenever family looks in', duty: 'greet it by name before breakfast', feast: { name: 'the Visit', act: 'queues up to be looked at' } },
      { key: 'village', mood: 'delight', fits: ['curious', 'restless'], name: 'Left-Handed Village', gloss: 'a way of looking in on a village like ours, where everyone is left-handed', duty: 'wave first', feast: { name: 'Neighbor Day', act: 'does everything with the left hand' } },
      { key: 'thief', mood: 'dread', fits: ['fearful', 'proud'], name: 'Face Taker', gloss: 'a thing that takes a face and gives it back the wrong way around', ban: 'yawn in front of it' },
      { key: 'water', mood: 'use', fits: ['patient', 'greedy'], name: 'Standing Water', gloss: 'a piece of pond that does not spill' },
    ],
    uses: ['see who is coming up the path behind', 'throw sunlight at gulls', 'check whether a face is clean'],
  },
  {
    id: 'clock', name: 'an alarm clock', wakes: 0.16, runs: 22, breaks: 0.008, loud: true, heavy: true,
    readings: [
      { key: 'heart', mood: 'awe', fits: ['pious', 'patient'], name: 'Loud Heart', gloss: 'the heart of somebody who was in a hurry', duty: 'stand still while it counts', feast: { name: 'Beating Night', act: 'taps on tables until morning' } },
      { key: 'elder', mood: 'use', fits: ['stern', 'honest'], name: 'Little Elder', gloss: 'a small elder who shouts once and is then quiet all day', duty: 'end an argument when it shouts' },
      { key: 'counter', mood: 'dread', fits: ['fearful', 'sly'], name: 'Counter', gloss: 'something that is counting, and will not say what', ban: 'ask how many are left' },
      { key: 'cricket', mood: 'delight', fits: ['curious', 'boastful'], name: 'Round Cricket', gloss: 'a cricket with both its legs on its face', feast: { name: 'Cricket Morning', act: 'gets up early and is sorry' } },
    ],
    uses: ['wake the fishers', 'frighten rats', 'decide whose turn it is to talk'],
  },
  {
    id: 'shoe', name: 'a left shoe', lasts: 130, floats: true, burns: true,
    readings: [
      { key: 'guest', mood: 'awe', fits: ['loyal', 'pious'], name: 'One-Footed Guest', gloss: 'all that has arrived so far of somebody important', duty: 'leave room beside it at the door', feast: { name: 'the Other Foot', act: 'hops as far as the spring' } },
      { key: 'boat', mood: 'use', fits: ['patient', 'greedy'], name: 'Laced Boat', gloss: 'a boat for something the size of a rat' },
      { key: 'step', mood: 'dread', fits: ['fearful', 'proud'], name: 'First Step', gloss: 'one footstep of somebody who is still walking', ban: 'put it down pointing at a house' },
      { key: 'tongue', mood: 'delight', fits: ['restless', 'generous'], name: 'Good Listener', gloss: 'an animal that is all tongue and never interrupts', duty: 'tell it bad news first' },
    ],
    uses: ['scoop grain', 'raise a hen in', 'bail out a small boat'],
  },
  {
    id: 'globe', name: 'a snow globe', wakes: 0.03, breaks: 0.014, shines: true,
    readings: [
      { key: 'winter', mood: 'awe', fits: ['pious', 'patient'], name: 'Kept Winter', gloss: 'a winter that somebody caught and closed the lid on', duty: 'set it down gently', feast: { name: 'the Shaking', act: 'shakes it once and waits to see what falls' } },
      { key: 'held', mood: 'dread', fits: ['fearful', 'curious'], name: 'Held Village', gloss: 'our own village, as seen by whoever is holding it', ban: 'shake anything that has people in it' },
      { key: 'eye', mood: 'delight', fits: ['boastful', 'restless'], name: 'Weather Fish', gloss: 'the eye of a fish that has seen snow', feast: { name: 'Eye Day', act: 'stares at the sea until the sea looks away' } },
      { key: 'weather', mood: 'use', fits: ['stern', 'honest'], name: 'Small Weather', gloss: 'a weather maker that has only ever worked on the inside' },
    ],
    uses: ['ask about snow', 'hold down a cloth in the wind', 'quiet a baby'],
  },
  {
    id: 'duck', name: 'a rubber duck', wakes: 0.07, lasts: 320, floats: true, loud: true,
    readings: [
      { key: 'unsinkable', mood: 'awe', fits: ['pious', 'bold'], name: 'Unsinkable', gloss: 'a very small sea god, who has never once gone under', duty: 'float it before a boat goes out', feast: { name: 'Floating Day', act: 'puts it in the water and cheers when it stays up' } },
      { key: 'smile', mood: 'dread', fits: ['fearful', 'sly'], name: 'Yellow Witness', gloss: 'a bird that knows something, and squeaks instead of saying it', ban: 'laugh near water' },
      { key: 'chick', mood: 'delight', fits: ['generous', 'loyal'], name: 'Patient Chick', gloss: 'a chick that stopped growing because it was happy', feast: { name: 'Hatching Eve', act: 'sits very still and is proud of itself' } },
      { key: 'float', mood: 'use', fits: ['patient', 'honest'], name: 'Bobber', gloss: 'a marker for nets, made by someone who liked company' },
    ],
    uses: ['mark a net', 'keep children in the bath water', 'test whether a pond is deep'],
  },
  {
    id: 'glasses', name: 'a pair of spectacles', breaks: 0.012, shines: true,
    readings: [
      { key: 'spare', mood: 'use', fits: ['patient', 'generous'], name: 'Spare Face', gloss: 'a second pair of eyes, for when the first are tired' },
      { key: 'stare', mood: 'dread', fits: ['fearful', 'proud'], name: 'Stare', gloss: 'a face with everything taken off it but the looking', ban: 'leave it facing a bed' },
      { key: 'judge', mood: 'awe', fits: ['stern', 'honest'], name: 'Wise Nose', gloss: 'something that makes the nose under it wise', duty: 'wear it to give an opinion', feast: { name: 'Opinion Day', act: 'lets everyone wear it and be right for a while' } },
      { key: 'ponds', mood: 'delight', fits: ['curious', 'boastful'], name: 'Dry Pond', gloss: 'two ponds on legs, which can set fire to grass', feast: { name: 'Pond Noon', act: 'lights one pipe from the sun and applauds' } },
    ],
    uses: ['light a fire at noon', 'find splinters', 'thread needles'],
  },
  {
    id: 'whistle', name: 'a referee\'s whistle', wakes: 0.08, loud: true, shines: true,
    readings: [
      { key: 'bird', mood: 'awe', fits: ['pious', 'loyal'], name: 'Bird Without a Bird', gloss: 'the voice of a bird, kept after the bird was finished with it', duty: 'answer it if they are alone' },
      { key: 'storm', mood: 'dread', fits: ['fearful', 'wrathful'], name: 'Storm Caller', gloss: 'the thing that tells storms where we live', ban: 'blow into anything that has not asked for it' },
      { key: 'judge', mood: 'delight', fits: ['boastful', 'stern'], name: 'Thumb Judge', gloss: 'a judge the size of a thumb, with one opinion', duty: 'stop at the sound and look guilty', feast: { name: 'the Halt', act: 'stops where it stands and argues about why' } },
      { key: 'come', mood: 'use', fits: ['patient', 'curious'], name: 'Come-Here', gloss: 'a way of calling goats that also works on children' },
    ],
    uses: ['call goats', 'find boats in fog', 'end supper'],
  },
  {
    id: 'lens', name: 'a magnifying glass', wakes: 0.03, breaks: 0.01, shines: true,
    readings: [
      { key: 'thumb', mood: 'awe', fits: ['pious', 'proud'], name: 'Sun\'s Thumb', gloss: 'the place where the sun presses down', duty: 'keep it covered when nobody needs burning', feast: { name: 'Thumb Noon', act: 'burns one leaf and nothing else' } },
      { key: 'large', mood: 'dread', fits: ['fearful', 'sly'], name: 'Enlarger', gloss: 'a thing that makes ants bigger, and has to be stopped', ban: 'show it an ant' },
      { key: 'torch', mood: 'use', fits: ['patient', 'greedy'], name: 'Cold Torch', gloss: 'a torch that has to be fed with sunlight' },
      { key: 'door', mood: 'delight', fits: ['curious', 'restless'], name: 'Ant Door', gloss: 'a door into the country of the ants, too small to use', feast: { name: 'Ant Day', act: 'lies on its stomach and is polite to ants' } },
    ],
    uses: ['light the morning fire', 'look for lice', 'read the grain in a plank'],
  },
  {
    id: 'musicbox', name: 'a music box', wakes: 0.12, runs: 60, breaks: 0.012, loud: true,
    readings: [
      { key: 'choir', mood: 'awe', fits: ['pious', 'loyal'], name: 'Shut Choir', gloss: 'a choir of very small people who know one song', duty: 'hum the last note, because it does not', feast: { name: 'Lid Night', act: 'sings one song until somebody begs' } },
      { key: 'same', mood: 'dread', fits: ['fearful', 'forgetful'], name: 'Same Song', gloss: 'somebody trying to remember something, over and over', ban: 'hum along' },
      { key: 'sleep', mood: 'use', fits: ['patient', 'generous'], name: 'Sleep Box', gloss: 'a box for putting babies to sleep, and some adults' },
      { key: 'bird', mood: 'delight', fits: ['curious', 'restless'], name: 'Boxed Bird', gloss: 'a bird that liked the box and stayed', feast: { name: 'One Dance', act: 'does the only dance that fits' } },
    ],
    uses: ['put a baby to sleep', 'keep a goat still for milking', 'show guests that it is late'],
  },
  {
    id: 'bear', name: 'a teddy bear', breaks: 0.004, lasts: 150, floats: true, burns: true,
    readings: [
      { key: 'child', mood: 'delight', fits: ['generous', 'loyal'], name: 'Quiet Child', gloss: 'a child who was good for so long that it stuck', duty: 'say goodnight to it', feast: { name: 'the Third Birthday', act: 'gives it a birthday, always the third' } },
      { key: 'judge', mood: 'awe', fits: ['honest', 'pious'], name: 'Stuffed Judge', gloss: 'the only person on the island who has never lied', duty: 'tell it the truth when it is put on the table' },
      { key: 'skin', mood: 'dread', fits: ['fearful', 'sly'], name: 'Skin', gloss: 'the skin of something, with something else put in it', ban: 'sleep with their back to it' },
      { key: 'guard', mood: 'use', fits: ['patient', 'curious'], name: 'Cradle Guard', gloss: 'a weight for keeping blankets on babies' },
    ],
    uses: ['keep a blanket on a baby', 'plug a draft', 'hold a place at table'],
  },
  {
    id: 'cards', name: 'a deck of cards', breaks: 0.006, lasts: 140, burns: true,
    readings: [
      { key: 'families', mood: 'awe', fits: ['loyal', 'curious'], name: 'Flat Village', gloss: 'four families who have not spoken to each other for years', duty: 'keep the four families apart overnight', feast: { name: 'the Shuffle', act: 'sits next to people it cannot stand' } },
      { key: 'debts', mood: 'use', fits: ['greedy', 'stern'], name: 'Debt Book', gloss: 'a record of who owes what, in a hand nobody can read', duty: 'show one when they borrow' },
      { key: 'halves', mood: 'dread', fits: ['fearful', 'pious'], name: 'Wrong Half', gloss: 'people who were cut in half and mended with the wrong half', ban: 'turn over a thing that is lying face down' },
      { key: 'roofs', mood: 'delight', fits: ['patient', 'restless'], name: 'Indoor Village', gloss: 'a village for building indoors when it rains', feast: { name: 'the Long Breath', act: 'builds a tower of them and does not breathe' } },
    ],
    uses: ['settle who fetches water', 'keep track of loans', 'build small houses on a table'],
  },
  {
    id: 'ball', size: 'bulky', name: 'a bowling ball', wakes: 0.02, heavy: true, shines: true,
    readings: [
      { key: 'moon', mood: 'awe', fits: ['pious', 'curious'], name: 'Dropped Moon', gloss: 'a moon that fell, with the marks where it was being held', duty: 'cover it on nights with no moon', feast: { name: 'Lifting Night', act: 'lifts it one hand higher than last year' } },
      { key: 'skull', mood: 'dread', fits: ['fearful', 'proud'], name: 'Three-Holed Head', gloss: 'the head of somebody who had very little to look forward to', ban: 'put a finger in a hole they did not dig' },
      { key: 'door', mood: 'use', fits: ['patient', 'honest'], name: 'Door Stone', gloss: 'a stone for deciding whether a door is open' },
      { key: 'roller', mood: 'delight', fits: ['restless', 'bold'], name: 'Downhill Stone', gloss: 'a stone that knows where it wants to go', feast: { name: 'Rolling Day', act: 'lets it go at the top of the hill and runs' } },
    ],
    uses: ['hold a door', 'crush barley', 'press cheese'],
  },
  {
    id: 'gnome', size: 'bulky', name: 'a garden gnome', breaks: 0.009, heavy: true,
    readings: [
      { key: 'founder', mood: 'awe', fits: ['loyal', 'proud'], name: 'Short Founder', gloss: 'one of the founders, shown at true size', duty: 'greet him on the way to the fields', feast: { name: 'Small Founder\'s Day', act: 'goes about on its knees out of respect' } },
      { key: 'watcher', mood: 'dread', fits: ['fearful', 'sly'], name: 'Clay Neighbor', gloss: 'a man who was turned to clay for watching other people\'s gardens', ban: 'turn their back on him' },
      { key: 'hand', mood: 'use', fits: ['patient', 'greedy'], name: 'Field Hand', gloss: 'a field hand who has never asked for anything to eat' },
      { key: 'hat', mood: 'delight', fits: ['boastful', 'generous'], name: 'Red Hat', gloss: 'a red hat with a man attached', feast: { name: 'Hat Day', act: 'wears red on its head and fishes in dry ditches' } },
    ],
    uses: ['frighten crows', 'mark the end of a field', 'keep a gate shut'],
  },
  {
    id: 'teeth', name: 'a set of false teeth', breaks: 0.005, wakes: 0.03, shines: true,
    readings: [
      { key: 'smile', mood: 'awe', fits: ['loyal', 'pious'], name: 'Grandfather\'s Smile', gloss: 'a smile that an ancestor left behind for the family', duty: 'smile back at it', feast: { name: 'the Long Smile', act: 'smiles from breakfast until it hurts' } },
      { key: 'bite', mood: 'dread', fits: ['fearful', 'stern'], name: 'Last Word', gloss: 'what was left of somebody who would not stop talking', ban: 'talk with a full mouth where it can hear' },
      { key: 'edge', mood: 'use', fits: ['patient', 'honest'], name: 'Pie Edge', gloss: 'a tool for closing pies' },
      { key: 'clap', mood: 'delight', fits: ['boastful', 'restless'], name: 'Pink Clapper', gloss: 'a pink shellfish that claps when it is pleased', feast: { name: 'Clapping Day', act: 'asks it questions and counts the claps' } },
    ],
    uses: ['close the edge of a pie', 'comb wool', 'crack nuts'],
  },
  {
    id: 'colander', name: 'a colander', shines: true, loud: true,
    readings: [
      { key: 'stars', mood: 'awe', fits: ['pious', 'proud'], name: 'Star Helmet', gloss: 'the night sky, made to be worn', duty: 'bow to whoever has it on', feast: { name: 'Lamp Under the Helmet', act: 'puts a lamp under it and names the stars wrongly' } },
      { key: 'honest', mood: 'use', fits: ['honest', 'patient'], name: 'Honest Bowl', gloss: 'a bowl that will not keep what it is not owed' },
      { key: 'eaten', mood: 'dread', fits: ['fearful', 'greedy'], name: 'Bitten Bowl', gloss: 'a bowl that something ate its way out of', ban: 'serve soup to a mourner' },
      { key: 'rain', mood: 'delight', fits: ['generous', 'restless'], name: 'Rain Bowl', gloss: 'a bowl for making a small amount of rain', feast: { name: 'Small Rain', act: 'stands under it one by one and complains about the weather' } },
    ],
    uses: ['wash mussels', 'water seedlings', 'drain curds'],
  },
  {
    id: 'key', name: 'a door key', shines: true,
    readings: [
      { key: 'hole', mood: 'awe', fits: ['curious', 'pious'], name: 'Last Tooth', gloss: 'the last tooth of the island, which has to go back', duty: 'try it in any hole they find', feast: { name: 'Hole Day', act: 'tries it in every hole on the island and goes home' } },
      { key: 'half', mood: 'dread', fits: ['fearful', 'sly'], name: 'Missing Half', gloss: 'half of something, and the other half is not on this island', ban: 'close a hole without looking into it' },
      { key: 'spoon', mood: 'use', fits: ['patient', 'greedy'], name: 'Ear Spoon', gloss: 'a spoon for ears' },
      { key: 'comb', mood: 'delight', fits: ['boastful', 'generous'], name: 'Bad Comb', gloss: 'a comb for somebody with three hairs', feast: { name: 'Three Hairs', act: 'combs the baldest man in the village' } },
    ],
    uses: ['scrape out ears', 'pick stones from a hoof', 'open mussels'],
  },
  {
    id: 'cone', size: 'tall', name: 'a traffic cone', lasts: 600, floats: true,
    readings: [
      { key: 'warning', mood: 'dread', fits: ['fearful', 'stern'], name: 'Warning', gloss: 'a warning, and nobody knows about what', ban: 'pass it on the left' },
      { key: 'hat', mood: 'awe', fits: ['pious', 'loyal'], name: 'Tall Hat', gloss: 'the hat of somebody important, who will want it back', duty: 'take off their own hat to it', feast: { name: 'Hat Watch', act: 'waits on the beach for its owner until supper' } },
      { key: 'horn', mood: 'use', fits: ['boastful', 'bold'], name: 'Shouting Horn', gloss: 'a horn for telling people things they did not ask' },
      { key: 'hill', mood: 'delight', fits: ['restless', 'generous'], name: 'Orange Hill', gloss: 'a mountain for beginners', feast: { name: 'the Easy Climb', act: 'steps over it and is congratulated' } },
    ],
    uses: ['shout across the bay', 'pour grain into sacks', 'keep the rain out of a chimney'],
  },
  {
    id: 'compass', name: 'a compass', wakes: 0.04, breaks: 0.007, shines: true,
    readings: [
      { key: 'homesick', mood: 'awe', fits: ['loyal', 'restless'], name: 'Homesick Needle', gloss: 'a splinter that misses somewhere', duty: 'sleep with their feet the way it points', feast: { name: 'the Leaning', act: 'leans the way it points and thinks about leaving' } },
      { key: 'finger', mood: 'dread', fits: ['fearful', 'wrathful'], name: 'Accusing Finger', gloss: 'a finger that always points at the same house', ban: 'stand where it points' },
      { key: 'boat', mood: 'use', fits: ['patient', 'bold'], name: 'Stubborn Splinter', gloss: 'a splinter that is no use on land and will not be told' },
      { key: 'shy', mood: 'delight', fits: ['curious', 'generous'], name: 'Shy Arrow', gloss: 'an arrow that never got up the courage', feast: { name: 'Arrow Day', act: 'encourages it' } },
    ],
    uses: ['come home in fog', 'settle which way is up the coast', 'line up a new house'],
  },
  {
    id: 'cube', name: 'a puzzle cube', wakes: 0.02, breaks: 0.005, lasts: 500, floats: true,
    readings: [
      { key: 'families', mood: 'awe', fits: ['loyal', 'patient'], name: 'Restless House', gloss: 'six families who cannot be got into their own houses', duty: 'turn it once and pass it on', feast: { name: 'Turning Night', act: 'passes it around once and makes it worse' } },
      { key: 'order', mood: 'dread', fits: ['fearful', 'stern'], name: 'Undone Thing', gloss: 'a thing that was in order until somebody touched it', ban: 'put right what they did not put wrong' },
      { key: 'quiet', mood: 'use', fits: ['sly', 'honest'], name: 'Quiet Maker', gloss: 'a thing to give people who talk too much' },
      { key: 'fields', mood: 'delight', fits: ['curious', 'boastful'], name: 'Crooked Map', gloss: 'a map of the fields, drawn by somebody who had only heard of them', feast: { name: 'Field Day Indoors', act: 'argues over which square is whose' } },
    ],
    uses: ['keep a clever child quiet', 'choose a field', 'pass a long funeral'],
  },
  {
    id: 'photo', name: 'a framed wedding photograph', breaks: 0.01, lasts: 220, shines: true, burns: true,
    readings: [
      { key: 'day', mood: 'awe', fits: ['loyal', 'pious'], name: 'Kept Day', gloss: 'a day that somebody managed to keep', duty: 'wish the couple well', feast: { name: 'the Same Wedding', act: 'stands in two rows and does not move' } },
      { key: 'waiting', mood: 'dread', fits: ['fearful', 'curious'], name: 'Long Wait', gloss: 'eleven people who are waiting for something behind us', ban: 'stand still in a group' },
      { key: 'witness', mood: 'use', fits: ['honest', 'stern'], name: 'Silent Witness', gloss: 'eleven witnesses who can be brought to any agreement', duty: 'make a promise in front of them' },
      { key: 'cousins', mood: 'delight', fits: ['generous', 'boastful'], name: 'Cousin Board', gloss: 'cousins from somewhere flat', feast: { name: 'Cousins\' Supper', act: 'sets eleven small plates and eats what is left' } },
    ],
    uses: ['witness a bargain', 'fan a fire', 'show children how to sit'],
  },
  {
    id: 'sign', size: 'tall', name: 'a stop sign', heavy: true, shines: true, loud: true,
    readings: [
      { key: 'sun', mood: 'awe', fits: ['pious', 'loyal'], name: 'Evening Sun', gloss: 'the evening sun, taken down and put on a pole', duty: 'stand still in front of it and then go on', feast: { name: 'Standing Day', act: 'stands in front of it, looks both ways and goes home' } },
      { key: 'order', mood: 'dread', fits: ['fearful', 'stern'], name: 'Red Face', gloss: 'a face that is angry with anyone who keeps walking', ban: 'walk past it without waiting' },
      { key: 'table', mood: 'use', fits: ['patient', 'greedy'], name: 'One-Legged Table', gloss: 'a table for eight, with one leg' },
      { key: 'leaf', mood: 'delight', fits: ['curious', 'restless'], name: 'Iron Leaf', gloss: 'the only leaf of a tree that took its work seriously', feast: { name: 'Leaf Fall', act: 'waits for it to fall, which it has not' } },
    ],
    uses: ['gut fish on', 'close a pigsty', 'bake flat bread on'],
  },
  {
    id: 'suitcase', size: 'bulky', name: 'a locked suitcase', wakes: 0.02, breaks: 0.009, lasts: 260, heavy: true, floats: true, burns: true,
    readings: [
      { key: 'house', mood: 'awe', fits: ['patient', 'pious'], name: 'Shut House', gloss: 'the house of somebody small, who is out', duty: 'knock on it', feast: { name: 'Knocking Night', act: 'knocks, waits and goes home satisfied' } },
      { key: 'mouth', mood: 'dread', fits: ['fearful', 'sly'], name: 'Closed Thing', gloss: 'something that was shut by people who had seen the inside', ban: 'ask what is in it' },
      { key: 'seat', mood: 'use', fits: ['honest', 'restless'], name: 'Handled Bench', gloss: 'a bench for people who are about to leave' },
      { key: 'present', mood: 'delight', fits: ['generous', 'greedy'], name: 'Present', gloss: 'a present, though nobody can agree whose', feast: { name: 'Not Yet Day', act: 'nearly opens it' } },
    ],
    uses: ['sit on', 'reach the high shelf', 'press flat fish'],
  },
  {
    id: 'phone', name: 'a mobile phone', wakes: 0.5, runs: 1, breaks: 0.009, shines: true, loud: true,
    readings: [
      { key: 'night', mood: 'awe', fits: ['pious', 'curious'], name: 'Night Tile', gloss: 'a piece of night, cut to the size of a hand', duty: 'look down at it in silence during meals', feast: { name: 'the Lowered Heads', act: 'sits together, looks down and says nothing' } },
      { key: 'caller', mood: 'dread', fits: ['fearful', 'loyal'], name: 'Unanswered', gloss: 'something that called out for somebody, and was not answered', ban: 'leave a question unanswered after dark' },
      { key: 'pet', mood: 'delight', fits: ['generous', 'restless'], name: 'Cold Pet', gloss: 'an animal that likes to be stroked with one finger', duty: 'stroke it before bed' },
      { key: 'board', mood: 'use', fits: ['patient', 'greedy'], name: 'Onion Board', gloss: 'a very good board for cutting one onion' },
    ],
    uses: ['cut one onion on', 'sharpen a small knife', 'keep a door from rattling'],
  },
  {
    id: 'tape', name: 'a tape measure', wakes: 0.05, breaks: 0.01, shines: true, loud: true,
    readings: [
      { key: 'measurer', mood: 'awe', fits: ['stern', 'honest'], name: 'Yellow Measurer', gloss: 'a snake that knows how big everything is', duty: 'be measured every spring', feast: { name: 'Long Day', act: 'lies down in order of size' } },
      { key: 'snake', mood: 'dread', fits: ['fearful', 'forgetful'], name: 'Quick Snake', gloss: 'a snake that goes home the moment it is let go', ban: 'be the first to let go' },
      { key: 'arm', mood: 'use', fits: ['greedy', 'patient'], name: 'Fair Arm', gloss: 'an arm that is the same length whoever it belongs to', duty: 'use it when a field is divided' },
      { key: 'tongue', mood: 'delight', fits: ['curious', 'boastful'], name: 'Yellow Tongue', gloss: 'a tongue looking for the rest of the frog', feast: { name: 'Tongue Day', act: 'puts out its tongue and compares' } },
    ],
    uses: ['divide a field', 'compare fish', 'settle who is taller'],
  },
  {
    id: 'cushion', name: 'a whoopee cushion', wakes: 0.1, breaks: 0.018, lasts: 90, loud: true, floats: true,
    readings: [
      { key: 'breath', mood: 'awe', fits: ['pious', 'loyal'], name: 'Kept Breath', gloss: 'the last words of somebody, kept in a bag', duty: 'sit down slowly', feast: { name: 'Last Words', act: 'listens to it with bowed heads' } },
      { key: 'insult', mood: 'dread', fits: ['proud', 'fearful'], name: 'Voice Beneath', gloss: 'a voice that says what it thinks of whoever sits down', ban: 'sit down before the elder' },
      { key: 'answer', mood: 'delight', fits: ['boastful', 'restless'], name: 'Elder\'s Answer', gloss: 'an adviser that gives the same answer to everything', feast: { name: 'Advice Night', act: 'asks it one hard question and accepts the answer' } },
      { key: 'chair', mood: 'use', fits: ['sly', 'honest'], name: 'Chair Bell', gloss: 'a bell for finding out who is sitting in what' },
    ],
    uses: ['find out who sat in the good chair', 'send guests home', 'frighten cats off a bed'],
  },
  {
    id: 'flower', name: 'a plastic flower', lasts: 700, floats: true, burns: true,
    readings: [
      { key: 'stayed', mood: 'awe', fits: ['pious', 'patient'], name: 'Flower That Stayed', gloss: 'the one flower that was excused from dying', duty: 'water it, although it has never asked', feast: { name: 'the Excused', act: 'thanks it for coming again' } },
      { key: 'liar', mood: 'dread', fits: ['honest', 'fearful'], name: 'Lying Flower', gloss: 'a flower that is lying about something', ban: 'smell a flower in company' },
      { key: 'sorry', mood: 'delight', fits: ['generous', 'humble'], name: 'Apology', gloss: 'an apology that can be used more than once', duty: 'hand it over when they are sorry', feast: { name: 'Sorry Day', act: 'passes it around until nobody can remember what for' } },
      { key: 'goats', mood: 'use', fits: ['curious', 'stern'], name: 'Goat-Proof Flower', gloss: 'a flower for houses that keep goats' },
    ],
    uses: ['brighten a goat shed', 'mark a grave in winter', 'say sorry with'],
  },
  {
    id: 'plunger', size: 'bulky', name: 'a toilet plunger', wakes: 0.03, lasts: 280, loud: true, floats: true, burns: true,
    readings: [
      { key: 'staff', mood: 'awe', fits: ['loyal', 'proud'], name: 'Staff of Office', gloss: 'the staff of an office that nobody holds any more', duty: 'stand when it is carried in', feast: { name: 'Carrying-In', act: 'carries it once around the village and salutes' } },
      { key: 'kiss', mood: 'dread', fits: ['fearful', 'humble'], name: 'Kisser', gloss: 'a mouth on a stick that does not like to let go', ban: 'hold it against a door' },
      { key: 'puller', mood: 'use', fits: ['bold', 'patient'], name: 'Puller', gloss: 'a tool for getting back what went down a hole' },
      { key: 'mushroom', mood: 'delight', fits: ['curious', 'restless'], name: 'Holding Mushroom', gloss: 'a mushroom that gets attached to people', feast: { name: 'Mushroom Pull', act: 'sticks it to the big stone and pulls in two teams' } },
    ],
    uses: ['get the last pickles out of a barrel', 'pull a lid off a jar', 'stir dye'],
  },
];

const BY_ID = new Map(OBJECTS.map((o) => [o.id, o]));
export const objectKind = (id: string): ObjectKind | undefined => BY_ID.get(id);
export const readingOf = (kind: string, key: string): Reading => {
  const o = BY_ID.get(kind)!;
  return o.readings.find((r) => r.key === key) ?? o.readings[0];
};
