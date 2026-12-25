/** Every sentence of a villager's profile, and the words that tell a language model how to sound. `{n}` is the first name. */
import type { Trait, WantKind } from '../engine/types.ts';
import type { Voice } from '../news/types.ts';
import type { Topic } from './card.ts';

/** Three lines for a profile, written with {he} {his} {him}, and one for a language model. */
export const TRAIT: Record<Trait, { profile: readonly string[]; speech: string }> = {
  bold: { profile: ['{n} answers a knock at the door by opening it, which not everybody here does.', '{n} has been told to sit down in three different boats.',
    '{n} asked what you want before you were through the door, and waited for the answer.'], speech: 'You say it straight out and do not soften it afterward.' },
  fearful: { profile: ['{n} sits where {he} can see the door, and would like you to sit where {he} can see you.', '{n} has already asked twice whether anybody saw you come in.',
    '{n} moved your cup away from the edge of the table, and then moved it again.'], speech: 'You lower your voice, and you check who is listening before you finish.' },
  greedy: { profile: ['{n} noticed your coat before {he} noticed you.', '{n} knows what everything in the room is worth, and what everything in yours would be.',
    '{n} counted the spoons while you were looking, so that you would know they are counted.'], speech: 'Sooner or later you come round to what a thing costs, or who got more of it.' },
  generous: { profile: ['There is a bowl in front of you already. {n} did not ask.', '{n} lends out the good spade, and has not seen it since spring.',
    '{n} is wearing half of what {he} was wearing this morning. The other half was cold, and passed by.'], speech: 'You offer people things while you talk, and think the best of them for one sentence longer than they deserve.' },
  proud: { profile: ['{n} gave you the second-best chair and explained whose the best one is.', '{n} mentions {his} family by name, as if you might have come to the wrong house.',
    '{n} has a good shirt for visitors, and let you wait while {he} put it on.'], speech: 'You bring your own family into it, and you do not like being corrected.' },
  humble: { profile: ['{n} thinks you probably wanted somebody else.', '{n} told you that {he} has nothing to say, and then moved the cat so that you could sit.',
    '{n} asked whether you had tried the neighbors, who are much more interesting.'], speech: 'You make little of yourself, and point to others who would know better.' },
  wrathful: { profile: ['{n} put the kettle down harder than a kettle needs.', 'The table has a dent in it. {n} says it was the table\u2019s fault.',
    '{n} is not angry. {He} said so three times, each time louder.'], speech: 'You are short with people. Small things annoy you, and you say which.' },
  patient: { profile: ['{n} finished mending the whole net before {he} looked up.', '{n} let a long silence go by to see whether you would fill it.',
    '{n} is waiting for a pot to boil, and appears to be enjoying it.'], speech: 'You take your time, and you do not mind a silence.' },
  honest: { profile: ['{n} told you at the door that it was not a good day for this.', '{n} was asked once whether a hat suited somebody, and it is still talked about.',
    '{n} says the soup is not good today, and that it was not good yesterday either.'], speech: 'You say what you think even when nobody will thank you for it.' },
  sly: { profile: ['{n} answers most questions with a better one.', '{n} smiled when you asked how {he} was, and said that it depended who wanted to know.',
    '{n} knew that you were coming, and will not say from whom.'], speech: 'You give half an answer and watch what people do with it. You never lie outright; you leave things out.' },
  curious: { profile: ['{n} had four questions for you before you had one for {him}.', '{n} has turned your sleeve inside out to see how it is sewn.',
    '{n} would like to know what you have in your pockets, and in what order.'], speech: 'You ask one thing back, because you want to know too.' },
  pious: { profile: ['{n} said a few words over the bread, and a few more over you.', '{n} knows how everything should be done, and in which order, and that nobody does it.',
    '{n} will not sit down before the bread is on the table, and will not say why unless you have an hour.'], speech: 'You speak of the old rules with respect, and you think people keep them less well than they did.' },
  stern: { profile: ['{n} looked at your boots, and then at the floor, and then at your boots.', '{n} speaks to children, goats and visitors the same way, and the goats do as they are told.',
    '{n} told you to wipe your feet. You had wiped them.'], speech: 'You are strict and brief. You think there is a right way to do most things.' },
  boastful: { profile: ['{n} has caught a fish. You will hear about the fish.', '{n} was there. Wherever it was, {he} was there, and near the front.',
    '{n} says that nobody on the island stacks wood as {he} does. The pile by the door leans a little.'], speech: 'You make your own part in things a little larger, though never by inventing an event.' },
  forgetful: { profile: ['{n} went to fetch something for you and came back with something else.', '{n} has called you by two names so far, and neither of them is yours.',
    '{n} was looking for {his} hat when you came. {He} is wearing it.'], speech: 'You lose the thread now and then, and say so.' },
  loyal: { profile: ['{n} will not hear a word against {his} own people, and heard one before you said it.', '{n} stands next to the same four people at every gathering, and has saved them a place at this one.',
    '{n} asked whose friend you are before {he} asked your name.'], speech: 'You speak up for your own people first.' },
  restless: { profile: ['{n} talked to you standing up, and mostly to the window.', '{n} knows the state of every boat on the island, including the ones that belong to somebody else.',
    '{n} has moved the bench to the other wall again. It was better there last month, and will be next month.'], speech: 'You keep looking at the sea, and your sentences do not always wait for each other.' },
};

/** `{whom}` lines are used only when there is somebody to name. */
export const WANT: Record<WantKind, { profile: readonly string[]; named?: string; plain: string; whom?: string; elder?: readonly string[]; /** For those who came over the sea. */ stranger?: { profile: readonly string[]; plain: string }; /** For those who are married already. */ wed?: { profile: readonly string[]; plain: string } }> = {
  land: { profile: ['What {he} wants is land. There is a strip beside the path that {he} has paced out more than once, for the exercise.',
    '{n} wants land. {He} can tell you how many steps there are from {his} door to the nearest field that belongs to somebody else.',
    'What {he} wants is a field with a wall around it. {He} has already begun to look at stones.'], plain: 'More land for your house.' },
  wealth: { profile: ['What {he} wants is to have enough, and enough has been moving away from {him} for years at a steady walk.',
    '{n} wants a full cupboard, and then another cupboard.',
    'What {he} wants is to stop counting. {He} told you so while {he} was counting.'], plain: 'To be better off than you are, and never to be caught short again.' },
  love: { profile: ['What {he} wants is somebody to come home to. {He} says the house is quiet, and that {he} likes it quiet.',
    '{n} would like to be married. {He} mentioned it as other people mention the weather, and then mentioned it again.',
    'What {he} wants is a second cup on the shelf, and somebody to complain about it.'], named: 'What {he} wants is for {whom} to look round. It has not happened yet, but {he} has stood in some very good places for it.', plain: 'Somebody to share a house with.',
    wed: { profile: ['What {he} wants is a happy house. {He} says that a house has to be told so now and then.', '{n} wants to be looked at across the table as if there were not a table.', 'What {he} wants is for two people to grow old in the same room without noticing.'], plain: 'A happy house, with some fondness in it.' }, whom: 'To marry {whom}. You are shy about it.' },
  revenge: { profile: ['What {he} wants is to see a debt paid, and {he} does not mean one of barley.',
    '{n} is waiting for somebody to be sorry. {He} has decided what sorry will look like.',
    'What {he} wants is to be even with somebody. {He} keeps the sum in {his} head.'], named: 'What {he} wants has a name, and the name is {whom}. It is not love.', plain: 'To get even for an old wrong.', whom: 'To get even with {whom}.' },
  lead: { profile: ['What {he} wants is to be asked. {n} has opinions about how a village is run, and has had them ready for some time.',
    '{n} wants the village to do as {he} says. {He} has begun with the dog.',
    'What {he} wants is for the talk to stop when {he} comes in. At present it only slows down.'], plain: 'To have the village look to you when something has to be decided.', elder: ['What {he} wanted was to be elder, and {he} is. What {he} wants now is for people to stop asking {him} about goats.',
    '{n} wanted to be elder, and got it. {He} would now like to be left alone, and is not.'] },
  children: { profile: ['What {he} wants is a house full of children. {He} has not said how many that is, and the house has not been asked.',
    '{n} wants children about the place, more than there are, and does not mind the noise.',
    'What {he} wants is a table that is too small for everybody who sits at it.'], plain: 'A full house, with children in it.' },
  knowledge: { profile: ['What {he} wants is to know why. It does not matter much what comes after the why.',
    '{n} wants to know how things work. Several things in this house used to.',
    'What {he} wants is an answer that does not begin with \u201cbecause it always was\u201d.'], plain: 'To understand how things work, and why.' },
  leave: { profile: ['What {he} wants is on the other side of the water. {He} could not tell you what it is, only which way.',
    '{n} wants to see what is beyond the water, and has asked every fisherman twice.',
    'What {he} wants is a boat, a good wind, and nobody asking when {he} will be back.'], plain: 'To see what is beyond the water, some day.',
    stranger: { profile: ['{n} wants to go back over the water some day, or at least to be asked to stay.', 'What {he} wants is to see where {he} came from once more. {He} looks that way when nobody is talking.', '{n} would like a boat that goes the other way. {He} has been told that boats go both ways.'], plain: 'To go over the water again, some day.' } },
  remembered: { profile: ['What {he} wants is to be talked about when {he} is dead, and {he} would not mind if it started sooner.',
    '{n} wants {his} name to be said when {he} is no longer there to hear it. {He} suggested that you write it down.',
    'What {he} wants is a stone with {his} name on it, and for people to stop in front of the stone.'], plain: 'To be remembered after you are dead.' },
  peace: { profile: ['What {he} wants is for everybody to be civil for one whole winter. {He} has not named a year.',
    '{n} wants people to leave each other alone. {He} has said so to most of them, in their own houses.',
    'What {he} wants is an evening on which nobody comes to {him} about anybody else.'], plain: 'Peace in the village, and quiet evenings.' },
};

/** Several ways to put each, since most villagers lie awake over something. The century says which. */
export const TOPIC: Record<Topic, readonly { profile: string; plain: string }[]> = {
  nights: [
    { profile: 'Ask {him} what {he} thinks about when {he} cannot sleep, and {he} will get up to see to the fire.', plain: 'What you think about when you cannot sleep' },
    { profile: '{He} takes the long way home most evenings. If you ask why, {he} will tell you about {his} knees.', plain: 'Why you take the long way home' },
    { profile: '{He} talks to {himself} when {he} thinks the room is empty, and stops when it is not. Better not to mention it.', plain: 'What you say to yourself when you are alone' },
    { profile: '{He} will tell you anything about {his} day, and nothing about {his} dreams.', plain: 'What you dream about' },
    { profile: 'A lamp is lit in this house later than in any other. {n} says that it is the cat.', plain: 'Why you sit up so late' },
    { profile: '{n} began a sentence with \u201cthe trouble with me\u201d, and finished it with something about onions.', plain: 'What you hold against yourself' },
  ],
  heart: [
    { profile: 'Matters of the heart are not discussed in this kitchen. {n} said so before anybody had asked.', plain: 'Matters of the heart, and who is fond of whom' },
    { profile: 'If the talk turns to weddings, {n} remembers something on the stove.', plain: 'Weddings, and who should have married whom' },
    { profile: 'Do not ask {him} who used to walk with whom along the shore. {He} has never noticed anybody, on any shore.', plain: 'Who used to walk with whom along the shore' },
  ],
  house: [
    { profile: 'Ask {him} what {he} keeps in the house, and the talk turns to the weather, and stays there.', plain: 'What is kept in your house, and where it came from' },
    { profile: 'There is a chest by the wall with a blanket over it, and a cup on the blanket. {n} would like you to admire the cup.', plain: 'What is in the chest by the wall' },
    { profile: '{n} will talk about any winter you like, but not about how {his} own house came through it.', plain: 'How your house got through the lean times' },
  ],
  troubles: [
    { profile: 'There are some old troubles in the village that {n} would rather leave where they are. {He} did not say which.', plain: 'Certain old troubles in the village' },
    { profile: 'There is one story {n} does not join in with. {He} looks at {his} hands until it is over.', plain: 'One of the old stories, which you never join in with' },
    { profile: '{n} thinks that people here go over old times too much, and says so rather quickly.', plain: 'Certain things that people keep going over' },
    { profile: 'When the oldest quarrels come up, {n} goes to look at the goats. The goats are always fine.', plain: 'Quarrels from long ago, and who was right in them' },
  ],
};

export const MOOD: Record<Voice, string> = {
  plain: 'It is an ordinary year, with ordinary complaints.', pious: 'The village is in a devout mood, and the old rules are kept.', fearful: 'People are uneasy, and careful about what they touch and where they walk.',
  legal: 'The village is fond of rules at the moment, and of reminding people of them.', festive: 'The village is in good spirits, and there is always a feast to get ready for.', mourning: 'The village is mourning its dead. Nobody needs to say whom.',
  feuding: 'Families are not speaking to each other, and everybody knows which.', hungry: 'Food is short, and people think about it most of the day.',
};
