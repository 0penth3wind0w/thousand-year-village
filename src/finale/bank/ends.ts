/** The beginning and the end of the page. */
export const END_LINES = {
  open: [
    `In ten issues this paper has not admitted to a single mistake. It was not pride. Nobody had told it.`,
    `This paper has never printed a correction. It has never had anybody to print one for.`,
    `Every newspaper gets things wrong. This one had a thousand years, no witnesses, and an editor who was somebody's cousin.`,
  ],
  'open.over': [
    `This paper has never printed a correction, and now there is nobody left on the island to mind.`,
    `There will be no next issue. There is only this page, which nobody on the island would have printed.`,
  ],
  tally: [`It printed {all} stories. {right} of them happened more or less as printed.`, `Of the {all} stories it printed, {right} were true.`],
  'tally.things': [`{things} were about things that you had left there, and none of those ever said what the thing was.`],
  'tally.wrong': [`The other {wrong} were told by people who were quite sure.`, `The other {wrong} had been told before, by somebody's grandmother, and had improved.`],
  'tally.none': [`Not one of them was wrong. This is the first time that has happened, and it will be the last.`],
  'open.you': [`What follows is only for you. Nobody on the island will ever see it.`, `This page is for you. It will not be delivered on the island.`],
  'things.intro': [`{n} things, in the order in which you left them. The numbers are on the map.`],
  'things.one': [`One thing in a thousand years. The number is on the map.`],
  'things.rest': [`The others, more shortly.`],
  'legends.intro': [`On the one side what happened. On the other what was told about it. Between them, the people who meant well.`, `None of these people were lying. They were only telling it again.`],
  'legends.none': [`You left nothing, so all of this they managed by themselves.`],
  'began.intro': [`Everybody was there, and it was still wrong within the century.`, `This paper printed it whenever it had room.`],
  'rules.intro': [`People kept these for longer than most countries last. The reasons are here.`, `They knew that it mattered. They were only wrong about why.`],
  'secrets.intro': [`The paper cannot print what it does not know. Here is some of it.`, `Nobody on the island ever read any of this, and one or two people were very glad.`],
  'heads.intro': [`There is no room for all of them.`],
  'heads.wrong': [`These were wrong.`], 'heads.wrong-one': [`This one was wrong.`], 'heads.right-one': [`This one was right, and nobody would have thought so.`], 'heads.right': [`These were right, and nobody would have thought so.`],

  // ---------- the last moment ----------
  'last.line': [
    `In year {y} {f} was {errand} at {place}, and found {true}. {c}, who is {cage}, comes down from {fhim}, {n} generations later.`,
    `{c} is {cage}, and lives on the island now. Go back {n} generations and you come to {f}, who found {true} at {place} in year {y}.`,
  ],
  'last.line-founder': [
    `In the first spring {f} came ashore at {place}, cold and wet, with {others} others. {c}, who is {cage}, comes down from {fhim}, {n} generations later.`,
    `{c} is {cage}. Go back {n} generations and you come to {f}, who climbed out of a boat at {place} in the first spring.`,
  ],
  'last.ignorant': [`Nobody has told {chim}. There is nobody who could.`, `{che} has never heard the name.`],
  'last.child-has': [`{c} has seen it every day of {chis} life.`],
  'last.rule': [`Tomorrow, as on every day, everyone there will {act}. They will do it properly, and with a clear conscience. You are the only one who knows what it is for.`, `In the morning everyone will {act}, as they always have. Ask any of them why, and you will get a good answer. You have the other one.`],
  'last.ban': [`Tonight nobody there will {act}. Children who ask why not will be told. You could have told them something else.`],
  'last.feast': [`This year too there will be {name}. There will be food, and somebody will explain to the children what it is all about. You had better not listen.`],
  'last.held': [`{it} is there tonight, in the house of {k}, in the dark, being whatever it is.`, `{it} is in the house of {k}. Somebody will move it tomorrow in order to sweep, and put it back.`],
  'last.elder': [`{it} is in the elder's house tonight. Somebody will move it tomorrow in order to sweep, and put it back.`],
  'last.stands': [`{it} is still at {spot}. People will walk past it in the morning, and nod, or not nod, depending on who brought them up.`],
  'last.ground': [`{it} is still out there, at {spot}. Sooner or later somebody will come by, {errand}. They will pick it up, and look at it, and be quite certain.`],
  'last.gone': [
    `There is nothing left of any of it. The tide comes in and goes out. Somebody walks along the water most mornings, with their eyes on the ground, as people do there, and could not tell you what they are looking for.`,
    `Everything you left is broken, burned, worn out or gone. The habit has stayed. People there still look at the ground when they walk, and slow down when something shines.`,
  ],
  'last.close': [`It is not yours any more. It has not been for some time.`, `You left it there for a joke, or a kindness. By now it is neither. It is theirs.`],
  'last.nobody': [`Nobody saw you do it.`],
  'last.nothing': [
    `Ten times this paper came, and nine times you could have left something, and you kept your hands in your pockets.`,
    `You were offered twenty-seven things to leave, and left them all where they were.`,
  ],
  'last.nothing-after': [`They did all of this without you: the killings and the weddings, the rules, the feasts. They will go on doing it.`, `Everything above, they got wrong without any help.`],
  'last.nothing-end': [`Somebody walks the tide line most mornings, and there is never anything there. {che} looks anyway.`, `The tide line is empty this morning, as it always was. Somebody is looking anyway.`],

  // ---------- a village that died out ----------
  'last.over': [`The last of them was {p}, who died in year {y}, aged {page}.`, `{p} died in year {y}, aged {page}, and after that there was nobody on the island.`],
  'last.over-left': [`The last of them was {p}, who sailed away in year {y}, aged {page}, and did not come back.`],
  'last.over-how': [`There was nobody to tell it to, so it did not become a story. It is the only thing that ever happened there that has not been improved.`, `Nobody was there to say what it had meant.`],
  'last.over-before': [`There had been {n} of them once, in year {y}.`],
  'last.over-things': [`{list} {are} still there.`], 'last.over-end': [`The names of the places are still correct. Nobody uses them.`, `The paths are still there, if you know where to look. They go around something, here and there, and nobody could tell you what.`],
  'last.over-nothing': [`The names of the places are still correct. Nobody uses them.`], 'last.over-nothing-end': [`You left nothing there. Neither, in the end, did they.`],
  'last.over-gone': [`The goats are doing well.`],
} as const satisfies Record<string, readonly string[]>;
