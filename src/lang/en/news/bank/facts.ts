import type { Bank } from '../../../../news/types.ts';

/** Things the village can count or look up for itself: ages, kin, who was left. And what people say of things that happened before them. */
export const FACTS: Bank = {
  // ---------- a killing: who the two were to each other ----------
  'kill.spouses': [
    `They were married. They had been to every feast on the same bench.`,
    `{a} and {b} were husband and wife, and had one latch.`,
    `They were married to each other, and that was the first thing anyone said, and the last.`,
  ],
  'kill.siblings': [
    `They had the same mother. She had taught them both to tie their boots.`,
    `{a} and {b} were born in the same bed, and had shared one after that.`,
    `They were children of one house. There is a mark on the doorpost there with both their heights on it.`,
  ],
  'kill.cousins': [
    `{a} and {b} were cousins, and had been put to sleep head to foot at every family funeral.`,
    `{a} and {b} were cousins. There is one set of old spoons in it, and both sides claim them.`,
    `{a} and {b} were cousins. It has made the seating at the burying difficult.`,
  ],
  'kill.house': [
    `{a} and {b} were both of the {famone} family, so there was one house to go to with the news, and it was the same house.`,
    `It is {famone} and {famone}. There is nobody for that family to stop speaking to but itself.`,
    `{a} and {b} were both {famone}s. The family has had to decide which end of the table to grieve at.`,
  ],
  'kill.inlaws': [`It ran through one bed as well: {s1} on the one side of it, and {s2} on the other, and a name between them that nobody said.`, `{s1} and {s2} were married, one from each side. People stopped talking when they came in, and then stopped talking when they went out.`, `The houses were joined already, by {s1} and {s2}, who now had a funeral to go to and could not agree on where to stand.`, `{s1} had married {s2} across that very line. They ate their supper that night with the door shut and the lamp out.`, 
    `There was a marriage between the two houses, {s1} and {s2}. They heard it together, over one bowl.`,
    `{s1} was from one of those houses, and {s2} was from the other, and they were married to each other when it happened. They did not know which door to go to.`,
    `The two families had a wedding between them already, {s1} and {s2}. It is not known who sat with whom that night.`,
    `{s1} and {s2} had joined the two houses by marrying. They were seen afterwards on the lane between, not going to either.`,
  ],
  'kill.same-age': [
    `{a} and {b} were born within a year of each other. They had learned to swim off the same rock.`,
    `They were the same age, near enough. When they were small nobody could keep them apart.`,
    `The two were of an age, and had lost their front teeth in the same summer.`,
    `They had been children on the same lane, a year apart, and had fought before, over a kite.`,
  ],
  'kill.stranger': [
    `{a} had come here out of the sea, and people had begun to forget it. They have remembered.`,
    `{a} was not born on the island. That was said a good deal, in the days after, by people who had not said it before.`,
  ],
  'kill.stranger-dead': [
    `{b} had not been born here, and had got through a shipwreck to get here.`,
    `The sea had put {b} on this island alive. It was the island that did the rest.`,
  ],
  'kill.elder': [
    `{b} was elder of the village. The chair was left as it was for a while, pushed back.`,
    `{b} was the elder, and it is the elder whom people go to when something like this happens.`,
    `It was the elder who was dead. People went to the elder's house to report it, and stood there.`,
  ],
  'kill.young': [
    `{b} was {bage}.`,
    `{b} was {bage}, and had been told that morning to wear something warmer.`,
    `{b} was {bage} years old. There is a boat half built behind the house, not a good one.`,
  ],
  'kill.old': [
    `{b} was {bage}, and would have been no trouble to anyone for very much longer.`,
    `{b} was {bage}. It could have waited.`,
    `At {bage}, {b} had outlived most people with a grievance. One was left.`,
  ],
  'kill.children': [
    `{b} left {kids}. The youngest is said to have asked when it would be over.`,
    `There were {kids} at home. They were given supper at three different houses.`,
    `{b} left {kids}, who were told by an aunt, who did it badly, as anyone would have.`,
    `{kids} were sitting on the step when the news came. Somebody moved them indoors, and then nobody knew what came next.`,
  ],
  'kill.child': [
    `{b} left one child, who was told that night and asked to be told again in the morning.`,
    `There was a child, one, asleep at the time. Nobody would be the one to wake it.`,
    `{b} left a child. It has {bhis} walk.`,
  ],
  // ---------- and what has become of the one who did it ----------
  'kill.free': [
    `{a} is {anow} now, and lives here still. People nod, and then look at their feet.`,
    `Nothing was done about it that anyone can point to. {a} is {anow}, and has the bench by the door to {ahimself} at meetings.`,
    `{a} is alive, and is {anow}, and buys {ahis} bread like anyone else, only quicker.`,
    `That was {ago} ago. {a} is {anow}. Children are told not to stare, which is how they learn whom to stare at.`,
  ],
  'kill.free-died': [
    `{a} died at {athen}, in bed. The family asked for a short burying, and it was short.`,
    `{a} lived to be {athen}. No one ever sat in judgment on it, unless you count everyone.`,
    `Nobody was made to pay. {a} went on for {after} and died at {athen}, of nothing in particular.`,
    `{a} had {after} more to think about it, and is not known to have said what {ahe} thought.`,
  ],

  // ---------- what a disaster cost ----------
  'toll.census': [
    `There had been {before} people in the village. Afterwards there were {left}.`,
    `The village went into it with {before} people and came out with {left}, and laid the table for {before} for some time.`,
    `Put it another way: {before} before, {left} after. The benches were never short again.`,
    `They counted heads and got {left}. It had been {before}. They counted again, and it was still {left}.`,
    `Of {before} people there were {left} to say how it had been.`,
  ],
  'toll.house': [`The {famone}s gave up {k}, and after that people crossed the lane to them rather than away.`, `Of the {famone} family there went {k}. Their table has been cut down.`, `{k} of them were {famone}s. The same shovel was used, and nobody had the heart to put it back in the shed between times.`, `The {famone}s lost {k}. They had been a loud family.`, 
    `The {famone} family lost {k} of its own. There had not been a quiet room in that house before.`,
    `{k} of the dead were {famone}s. They are all along one wall.`,
    `It fell hardest on the {famone}s, who buried {k}.`,
    `The {famone} house sent {k} up the hill. People stopped asking who was next and just brought the shovel.`,
    `{k} were from the {famone} family alone, and nobody knew how to say so to the rest of them.`,
  ],
  'toll.orphans': [
    `{k} children were left with no parent living. They were shared out by who had a bed, and who had a heart, and it was not always the same house.`,
    `Afterwards there were {k} children who belonged to nobody. The village took them in turns, and then forgot to take turns.`,
    `It left {k} orphans. They sat in order of size at the meeting, without being told to.`,
  ],
  'toll.orphan': [
    `One child was left with no parent living, {x}, who went to the neighbors with a blanket and a cup.`,
    `{x} was a child then, and lost the last parent {xhe} had. {xhe} was asked where {xhe} wanted to go, and pointed at the nearest door.`,
    `It left {x} with neither mother nor father. Four houses asked for {xhim}, which was four more than there were beds.`,
  ],
  'toll.family-end': [
    `The last of the {famone}s went with it, and that was the end of that name.`,
    `There had been a {famone} family since year {since}. After that there was a house.`,
    `It took the last of the {famone}s. There was nobody of that name to tell.`,
  ],
  'toll.witness': [
    `One person alive was here for it: {x}, who is {xage}, and is tired of being asked.`,
    `Only {x}, {xage}, can remember it now, and {x} says that it is mostly the boots.`,
    `Of those who came through it one is left. That is {x}, {xage}, and {x} tells it to the fire, not to people.`,
    `When {x} goes there will be nobody left who saw it. {x} is {xage}, and says there is no hurry.`,
  ],
  'toll.witnesses': [
    `{k} people are left who were here for it. The oldest is {x}, {xage}. They do not sit together.`,
    `{k} of those who came through it are still living. They nod to each other in a way that the rest of us do not get.`,
    `There are {k} left who saw it for themselves. {x}, {xage}, is one, and corrects the others.`,
  ],

  // ---------- quotes from people who were not there ----------
  'quote.later.disaster': [
    `"My mother would leave the room," said {q}, {qage}. "That's how I know about it."`,
    `"It was {before} me," said {q}, {qage}, "but I was brought up in it, if you see what I mean."`,
    `"There's a coat in our house that was one of theirs," said {q}, {qage}. "I've always felt I should stand up straighter in it."`,
    `"We still had their plates when I was small," said {q}, {qage}. "You weren't to use them, and you weren't to ask."`,
    `"My grandfather counted us every night until he died," said {q}, {qage}. "I thought everyone's did."`,
    `"I only know what they told us," said {q}, {qage}. "It was the way they stopped telling it."`,
    `"They kept a lamp lit," said {q}, {qage}, of the old people. "All night, for years. We never asked."`,
    `"I'd not be here but for it," said {q}, {qage}. "People changed houses, after, and that's how my lot met. You don't know what to do with a thing like that."`,
    `"The old ones went quiet on the same day every year," said {q}, {qage}. "You learned to do your shouting on another day."`,
    `"I've been told I have somebody's laugh," said {q}, {qage}. "They won't say whose. They just ask me to do it again."`,
    `"We used to play in the empty houses," said {q}, {qage}. "I was grown before it came to me why they were empty."`,
    `"I asked my gran if she'd been frightened," said {q}, {qage}. "She said, 'No, busy,' and went on peeling."`,
  ],
  'quote.later.victim': [
    `"I {never} met {victim}," said {q}, {qage}, of the same family. "I've been told off for not being {victim} all my life."`,
    `"There was a place at our table nobody sat in," said {q}, {qage}, of {victim}'s family. "I sat in it once. Once."`,
    `"It was {before} my time," said {q}, {qage}, of {victim}'s family. "So is the island. I still live on it."`,
    `"I was shown the spot when I was six," said {q}, {qage}, of the same family. "Then we had a picnic. I think they'd run out of ideas."`,
    `"I have {victim}'s knife," said {q}, {qage}, of the same family. "It's just a knife. I don't let anyone else use it."`,
    `"My gran would say the name on washing days," said {q}, {qage}, of {victim}'s family. "{victim}. Like that. Then she'd wring something out."`,
    `"I ought to be angry," said {q}, {qage}, of the same family. "I've had it handed to me, all clean and folded. I don't know where to put it."`,
  ],
  'quote.later.killer': [
    `"I was not {born}," said {q}, {qage}, of {killer}'s family. "I've said that to a good many people."`,
    `"We don't call anyone {killer} now," said {q}, {qage}, of the same family. "It's a nice name, too."`,
    `"They used to follow me round the market with their eyes," said {q}, {qage}, of {killer}'s family. "I was five. I had a turnip."`,
    `"I found out from another child," said {q}, {qage}, of {killer}'s family. "I went home and asked, and everyone put down their spoons."`,
    `"My mother said, 'Be polite, and don't stand behind people,'" said {q}, {qage}, of {killer}'s family. "I was grown before I knew why."`,
    `"I look like {killer}, they tell me," said {q}, {qage}, of the same family. "They tell me from quite far off."`,
  ],
  'quote.later.blood': [
    `"It was {before} I was born," said {q}, {qage}. "I know what each of them had for breakfast."`,
    `"You still don't leave a tool out in that field," said {q}, {qage}. "Nobody tells you. You see your father bring his in."`,
    `"We used to dare each other to stand there," said {q}, {qage}. "Nobody won. You can't win at standing."`,
    `"I heard it told both ways {before} I could walk," said {q}, {qage}. "I walked early, to get away."`,
    `"One end of our table took one side and one end took the other," said {q}, {qage}. "I grew up in the middle, passing the salt."`,
  ],
  'quote.later': [
    `"I wasn't there," said {q}, {qage}, "but I've been told about it by nine people who weren't there either."`,
    `"That was {before} me," said {q}, {qage}. "Everything good was."`,
    `"My father saw it," said {q}, {qage}, "or he saw the man who saw it. He'd nod, anyway."`,
    `"I feel as if I remember it," said {q}, {qage}, "and I've worked it out, and I can't."`,
    `"The way my gran told it, she did most of it," said {q}, {qage}.`,
    `"Old people say you had to be there," said {q}, {qage}. "They say it about everything. They were always there."`,
    `"I {missed} it," said {q}, {qage}, "and I've never been allowed to forget it."`,
  ],

  // ---------- how the village began, once nobody can say ----------
  'founding.once': [`There is a hole where the story was. The number for year {oldyear} fits it: it says that {story}. Nobody has come forward to say that it does not.`, `This paper said in year {oldyear} that {story}. That seems a good deal to have forgotten.`, `Asked how we began, an old man said, "With breakfast." In year {oldyear} the answer was that {story}.`, `We used to know. In year {oldyear} it was printed here that {story}. It was read out at the well this week, and people clapped, as at any good story.`, 
    `In year {oldyear} this paper could still say that {story}. Nobody we asked this year had heard of it, and one of them wanted to know who had won.`,
    `The number for year {oldyear} has it that {story}. We asked round to see if that was right. People were pleased to hear it.`,
    `Nobody can say. We looked it up, and it seems that {story}. That is from year {oldyear}, when somebody knew.`,
    `Old copy, year {oldyear}: that {story}. It is printed again here because there is no longer anyone to tell it.`,
  ],
};
