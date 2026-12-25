/** What never came out, and which headlines were wrong or right. */
export const SECRET_LINES = {
  // ---------- killings ----------
  'murder.title': [`{k} did it.`, `It was {k}.`], 'murder.did': [`{v} was found dead at {place} in year {y}. {k}, {kage}, had done it.`, `In year {y} {v}, {vage}, was killed at {place}. It was {k}, {kage}.`, `{k} killed {v} at {place} in year {y}, and went home.`],
  'murder.why': [`Behind it was {cause}.`, `It was over {cause}.`], 'murder.asked': [`The paper could not say who it was.`, `This paper left the name out, because it did not have it.`],
  'murder.saw': [`{s} had seen it, took something from {k} for saying nothing, and said nothing.`], 'murder.elder': [`In year {ey} the village made {k} its elder.`],
  'murder.lived': [`{k} lived for another {gap}, and died at {dage}. It never came out.`, `{k} died {gap} later, aged {dage}, without having mentioned it.`], 'murder.soon': [`{k} died in year {dy}, and never said a word about it.`], 'murder.gone': [`{k} left the island in year {dy} and did not say why.`], 'murder.now': [`{k} is still alive, and is {kage2}.`],
  'murder.obituary': [`This paper printed {khis} obituary in year {oy}. It did not come up.`, `There was an obituary, in the issue of year {oy}. It found something kind to say.`],
  'murder.blamed': [`People said that it was {x}. It was not.`, `The story settled on {x} in the end, who had not done it.`], 'murder.praised': [`{k} is remembered, for something else, as a good neighbor.`],
  // ---------- the wrong person ----------
  'framed.title': [`{x} never took it.`, `It was not {x}.`], 'framed.did': [`{t} had taken {what}, in year {y}, and {x} got the blame for it. {a} had said so in front of everybody, and nobody asked {t}.`, `In year {y} {a} told the whole village that {x} had stolen {what}. {x} had not. It was {t}.`, `{what} went missing in year {y}. {a} was sure that it had been {x}, and said so. It was {t}, who listened and said nothing.`], 'framed.led': [`It did not end there. Next came {after}.`, `What came of it was {after}.`],
  // ---------- fathers ----------
  'child.title': [`{f} was the father.`, `{r} was not the father.`], 'child.did': [`In year {y} {m} had a child, {c}, and {r} was pleased. The father was {f}.`, `{m} had a child in year {y}, {c}. {r} {brought} {chim} up. The father was {f}.`, `When {m} had {c}, in year {y}, everybody congratulated {r}. It should have been {f}.`], 'child.kept': [`{m} knew. As far as anybody knows, nobody else ever did.`, `{m} never told anybody.`, `{m} kept it to herself, and died in year {dy}.`],
  'child.now': [`{n} of the people alive in year 1000 come down from {c}, and think that they are descended from {r}.`, `{n} of the people alive in year 1000 would not be there without {f}. They think that it was {r}.`],
  // ---------- thieves, liars and movers of stones ----------
  'thief.title': [`It was {t}, every time.`], 'thief.did': [`{t} stole from {vs}, between year {y} and year {y2}. That is {n} times, and nobody ever thought of {thim}.`, `{n} thefts, from year {y} to year {y2}, were never explained. All of them were {t}. {vs} had each suspected somebody else.`],
  'stones.title': [`The field used to be bigger.`, `The stones had been moved.`], 'stones.did': [`In year {y} {t} went out at night and moved {v}'s boundary stones at {place}. {v} lost a strip of land and never noticed. This is the first anybody has said of it.`],
  'plot.title': [`It was made up.`, `Somebody had started it.`, `Nobody had asked whether it was true.`], 'plot.did': [`In year {y} it was going around that {e}, the elder, {lie}. {s} had made it up.`], 'plot.fell': [`It cost {e} the office in year {ey}. {e} knew very well who had started it, and could not prove it.`, `{e} was thrown out in year {ey}, over nothing at all.`], 'plot.held': [`{e} knew very well who had started it, and did not forget it.`, `None of it was so. {e} had a good idea of where it came from.`],
  'squeeze.title': [`It was the price of silence.`, `It was not a gift.`], 'squeeze.did': [`In year {y} {b} knew something about {q}: {over}. {q} paid in {what}, and {b} kept quiet.`],

  // ---------- headlines ----------
  'wrong.swap': [`It was {a}, not {b}.`, `The name should have been {a}.`, `Right story, wrong person. It was {a}.`], 'wrong.reversed': [`It was the other way around. {a} did it to {b}.`], 'wrong.count': [`It was {n}.`, `There were {k} of them. The rest were added later.`, `It was {n}, which is {bad} enough.`], 'wrong.blame': [`{x} had nothing to do with it. Nobody did.`, `{x} was blamed because somebody had a grudge.`],
  'wrong.crime': [`The two had nothing to do with each other.`], 'wrong.omen': [`It had nothing to do with {sign}.`], 'wrong.ended': [`It ended by itself. {x} was only standing nearby.`],
  'right.sign': [`Nobody had to improve this one.`, `It was so. Anybody could see it.`, `This happened exactly as printed.`], 'right.ashore': [`There really was one.`, `Every word of this was so.`, `This one is true. It simply came in with the tide.`, `Nobody made this up. Nobody would have known how.`], 'right.feat': [`This is true. Nobody has ever found out why.`, `This happened. There was no reason for it then either.`],
  'right.feat-why': [`This is true, and so is the reason.`, `This happened, and there was a reason, for what it was worth.`],
  'right.saved': [`This is true, and nobody had to add anything.`, `It happened just like that.`], 'right.old': [`It had been {gap} by then, and they still had it right.`, `Told for {gap}, by people who made mistakes about everything else, and not one word of it was wrong.`],
  'right.twice': [`Two mistakes had been made with the name, and the second one put it right.`], 'right.any': [`This was true.`, `The paper got this one right.`, `Nothing to correct.`],
} as const satisfies Record<string, readonly string[]>;

/** After "knew something about X:". */
export const OVER: Readonly<Record<string, string>> = { affair: 'an affair with {o}', murder: 'who had killed {o}', theft: 'a theft from {o}', child: 'whose child {o} really was' };
export const LIES: Readonly<Record<string, string>> = { hoard: 'was hiding food', bribe: 'took gifts for favors', kin: 'only ever judged for the family', mad: 'was not right in the head', well: 'had fouled the spring' };
