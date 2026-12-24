/**
 * Stories from this century, one set per kind of deed.
 * Holes: a, b (people or a family), ahis, ahim, bhis, bhim, place, when, ago, people, n, others, sick, craft, goods, over, afam, bfam.
 */
import type { Bank } from '../types.ts';

export const ACTS: Bank = {
  'new.founded-wreck.head': [`Wrecked at {place}, and stayed`, `The ship came apart, and {village} began`],
  'new.founded-wreck.lead': [
    `{people} came ashore at {place} in the spring of year 1, off a ship that had broken on the rocks. {a} counted heads on the beach, twice, and then asked who could light a fire in the wet.`,
    `The village is here because a ship is not. It broke on the rocks off {place} in the spring of year 1, and {a} got {people} up the beach with one pot, two axes and a wet hen.`,
  ],
  'new.founded-war.head': [`We left a war behind us and started {village}`, `{a} chose {place} because nobody else was on it`],
  'new.founded-war.lead': [
    `{people} landed at {place} in the spring of year 1, having left a war to get on with it. {a} walked up the beach, listened for a while, heard nothing, and said this would do.`,
    `{a} brought {people} here in the spring of year 1, away from a war. For the first month they slept in their boots, with the boat turned to face the water.`,
  ],
  'new.founded-banished.head': [`They told us to leave, so we came here`, `{people}, thrown out of somewhere, land at {place}`],
  'new.founded-banished.lead': [
    `{people} were put out of their old home, and landed at {place} in the spring of year 1 behind {a}. What they had done depends on who is asked. It was either nothing or worth it.`,
    `{a} led {people} ashore at {place} in the spring of year 1. They had been banished, all of them, on one afternoon. They had not all been friends until then.`,
  ],
  'new.founded-hunger.head': [`Out of a hungry country, {people} find {place}`, `They came here to eat`],
  'new.founded-hunger.lead': [
    `{people} came ashore at {place} in the spring of year 1, out of a country with nothing left in it. {a} let nobody eat the seed. It was the first law of the village, and it was made with a stick.`,
    `They ate mussels off the rocks at {place} for an hour before anyone thought to look round. That was the spring of year 1, and that was {people}, with {a} telling them to slow down.`,
  ],
  'new.founded-drifted.head': [`Eleven days adrift, and then {place}`, `Nobody steered. We got here anyway`],
  'new.founded-drifted.lead': [
    `{people} drifted for eleven days without a sail and fetched up at {place} in the spring of year 1. {a} has been called the one who led them here. {a} was the one awake.`,
    `The island was not found. It was bumped into, at {place}, in the spring of year 1, by {people} lying in the bottom of a boat. {a} put a leg over the side, and it touched.`,
  ],
  'new.founded-debt.head': [`{people} and what they owed`, `We came by night, and left no address`],
  'new.founded-debt.lead': [
    `{people} landed at {place} in the spring of year 1, some way ahead of their debts. {a} had picked the island because it was not on any map the lenders had.`,
    `{a} led {people} ashore at {place} in the spring of year 1. They had left by night, owing everyone. They built the houses facing the sea, to see who was coming.`,
  ],
  'new.founded.more': [
    `They called the place {village}. There was a vote, and it was the name fewest people disliked.`,
    `By autumn there were six roofs, and a path between them, and an argument about the path.`,
    `They had meant to look for somewhere better in the summer. It was a busy summer.`,
  ],
  'new.killed.head': [
    `{b} was alive at breakfast`,
    `{a} came back from {place}. {b} did not`,
    `{a} has killed {b}, and says so`,
    `A plate set for {b}, and nobody to sit at it`,
    `Who saw {a} at {place}? Everyone, it turns out`,
    `{b} dead at {place}, by a hand we all know`,
    `Ask {a} where {b} is`,
    `They found {b} at {place}, and {a} near by`,
   
    `{b} is dead, and {a} did it`,
    `What {a} did to {b}`,
    `{b} buried; {a} not at the graveside`,
    `{a} and {b} walked out together`,
    `Nobody at {place} now, after what {a} did`,
    
    `{a} kills {b} at {place}`, `{b} killed {over}; {a} named`, `Death at {place}: {b} killed by {a}`, `{b} went to {place} and did not come home`,
    `{a} and {b} met at {place}. One walked back`, `Killing {over} divides the village`, `Blood at {place}`,
  ],
  'new.killed.lead': [
    `{a} went looking for {b} {when}, and people saw {ahim} go and thought no more about it. {b} was found at {place} before dark.`,
    `There were two of them at {place} {when}, {a} and {b}, and an axe that belonged to neither. {a} brought the axe back.`,
    `{b} died at {place} {when}. {a} said so at the first door {ahe} came to, and then said who had done it, and it was {a}.`,
    `{when} {a} killed {b} at {place}, and washed, and came to the meeting, and sat where {ahe} always sits.`,
    `They had been arguing since breakfast. By noon {b} was dead at {place}, {a} was standing over {bhim}, and that was {when}.`,
    `{a} killed {b}. It was {when}, at {place}, and a good many people had been about to go and see what the shouting was.`,
    `Nobody saw {a} kill {b} at {place} {when}. They saw {ahim} come down the path afterwards, walking in the middle of it.`,
    `{b} turned {bhis} back on {a} at {place} {when}. It is still not known whether that was trust or rudeness. It was a mistake.`,
   
    `{b} was killed at {place} {when}. {a} did it, and nobody has suggested otherwise, including {a}.`,
    `{when}, {a} killed {b} at {place}. It took less time than the argument before it.`,
    `The two were seen walking to {place} together {when}, which people thought was a good sign. {a} came back alone.`,
    `{b} is dead by the hand of {a}. It happened at {place} {when}, in daylight, within earshot of three houses.`,
    `{a} killed {b} at {place} {when}, and then sat down beside {bhim} and waited for someone to come.`,
    `It was {when}, at {place}. {a} had a tool in {ahis} hand and {b} had an answer ready. The answer was the last thing anyone heard.`,
    `When {b} did not come home from {place} {when}, the family set out a plate anyway. It was {a} who had killed {bhim}, and the plate stayed out for a week.`,
  ],
  'new.killed.more': [
    `{b}'s boots were still by the door. {b} had gone out in the old ones.`,
    `{a} asked who would see to the goats, and somebody said that they would, before thinking.`,
    `It was a clear day, and you could see {place} from every step in the village. People keep saying so.`,
    `Somebody had asked {b} to stay for soup.`,
    `{a} was given a chair and some water, because nobody knew what else you did.`,
    `There had been a joke between the two of them once. No one can remember how it went.`,
    `A shawl was put over {b} until the family came. It was a good shawl, and has not been asked for.`,
    `People have begun to remember things {a} said years ago, and to say them in a different voice.`,
   
    `The knife was a bread knife. The family has bought another, and does not use it.`,
    `People stood about at the edge of the field and could not think what to carry.`,
    `{b} had been to see three neighbors that morning, and had seemed much as usual.`,
    `{a} was seen afterwards putting the tools away in their right places.`,
    
    `Two neighbors carried {b} home on a door. The door was returned the next day, washed.`,
    `Supper was on the table at both houses. Neither was eaten.`,
    `Children have been told to play somewhere else, and have not asked why.`,
    `The work at {place} was left as it lay for the rest of that season.`,
    `There were no raised voices, which is the part people keep coming back to.`,
    `{b} was buried facing the water. {a}'s household sent bread, and it was sent back.`,
  ],
  'new.killed-unknown.head': [
    `Who killed {b}?`, `{b} found dead at {place}; no one named`, `A killing, and forty people who saw nothing`, `{b} is dead and somebody knows why`,
  ],
  'new.killed-unknown.lead': [
    `{when} {b} went out to {place} and was killed there. Whoever did it has a good memory for who was watching.`,
    `{b} is dead, at {place}, {when}, and it was no accident. People have been very helpful, and none of it has helped.`,
    `They found {b} at {place} {when}. There was one set of footprints going and the rain had seen to the rest.`,
    `{when} someone killed {b} at {place}. The whole village went to the burying, so whoever did it was there, and sang.`,
   
    `{b} was found at {place} {when}, killed by someone. In a village this size that is a short list, and everybody is on it.`,
    `Somebody killed {b} at {place} {when}. Everyone questioned was asleep, including two people who were questioned about it in the middle of the afternoon.`,
    `Nobody has been named for the death of {b}, who was killed at {place} {when}. Several people have been looked at.`,
  ],
  'new.killed-unknown.more': [
    `It has been noticed who asks about it, and it has been noticed who does not.`,
    `Three people have been named, by three people who have been named.`,
    `Word went round that anyone who knew anything should come and say so after dark. Everyone was seen going.`,
    `Neighbors have begun walking each other home, and then wondering about the walk back.`,
   
    `Doors that never had bars now have bars.`,
    `At the burying, people counted who wept and who did not, and have not agreed on the count.`,
    `Whoever did it has been eating, working and wishing people good morning ever since.`,
  ],
  'new.killed-noplace.head': [`It was {a} who killed {b}`, `Now we know about {b}, and about {a}`, `{a} named as the killer of {b}`],
  'new.killed-noplace.lead': [
    `For years it was put down to an accident, or to nobody. {when} it was put down to {a}, who killed {b}, and who had been to the burying.`,
   
    `{when} it came out that {a} killed {b}. People had been wondering out loud for years, some of them to {a}.`,
    `{b}'s killer has a name, and it is {a}. It became known {when}. {a} had helped with the search.`,
  ],
  'new.killed-noplace.more': [`{a} had carried one corner of the coffin.`, `Everyone who had suspected somebody else has been round with a cake.`],
  'new.stole.head': [
    `{a} took {goods} from {b}`, `{goods} gone from {b}'s house; {a} named`, `A thief is named, and it is {a}`, `{b} counted twice. It was still missing`, `{a}, thief`,
  ],
  'new.stole.lead': [
    `{a} stole {goods} from {b} {when}. {b} noticed by the next morning and had told everyone by noon.`,
    `{goods} went missing from {b}'s house {when}. {b} says it was {a}, and {b} says it often.`,
    `The village has a thief, and the thief has a name: {a}, who took {goods} from {b} {when}.`,
    `{b} went to the shelf {when} and found a clean square in the dust where {goods} used to be. {a} took it. That is the settled view.`,
  ],
  'new.stole.more': [
    `Since then {a} has not been asked to hold anything for anyone.`,
    `Shelves are being counted at night in houses that never owned enough to count.`,
    `{a}'s name now comes up whenever a spoon is missing.`,
    `The two households share a wall. It is reported to be a quiet wall.`,
  ],
  'new.burned.head': [
    `{a} took a lamp to {b}'s roof`,
    `Smoke at {b}'s, and it was not supper`,
    `{b} has a hearth, a chair, and no walls`,
    `{a} lit it. {b} watched it go`,
   `{a} burns down the house of {b}`, `Fire at {b}'s house was {a}'s doing`, `{b}'s house gone in a night`, `Burned out {over}: {b} loses everything but the hearth`],
  'new.burned.lead': [
    `{when} {b} woke up warm, and that was the first sign. The house was alight, and {a} had lit it.`,
    `It burned well, {b}'s house. It had been a dry week, {when}, and {a} had chosen it.`,
    `{when} everyone ran with buckets to {b}'s house, except {a}, who had no need to hurry.`,
    `{a} said that {ahe} had only wanted to frighten {b}. That was {when}, and {b} no longer has a house to be frightened in.`,
   
    `{a} set fire to the house of {b} {when}. The roof went first, then the winter's wood, which had been stacked against the wall for convenience.`,
    `By the time the buckets came {when}, {b}'s house was a doorframe. {a} had been seen going up the path with a lamp and coming down without one.`,
    `{b} lost a house {when}, and {a} is the reason. The hearth is still standing. Somebody has already offered to buy the stones.`,
  ],
  'new.burned.more': [
    `The door survived. It has been propped in the grass, and people still knock on it.`,
    `Somebody saved the chair. It was not the good chair.`,
    `{b} went through the ashes with a rake and found a spoon, a buckle, and a second spoon.`,
    `The neighbor's thatch was wetted down just in time. The neighbor has mentioned it.`,
   
    `The household slept in the boat shed until the thaw. A boat shed is a dry place, {b} said, for a boat.`,
    `Neighbors gave blankets, a pot, and a great deal of advice about thatch.`,
    `The smell stayed in the lane until autumn.`,
  ],
  'new.fed.head': [`{a} feeds {b}'s household and will not discuss it`, `{a} opened the door, and {b} ate`, `A sack was left at {b}'s door. It was {a}'s sack`, `{a} gives, {b} eats, nobody owes`],
  'new.fed.lead': [
    `{b}'s household had nothing in the pot {when}. {a} brought food, set it down, talked about the weather, and left.`,
    `{a} fed {b}'s family through the worst of it {when}, and asked for nothing. {b} has asked three times what is owed and been told to mind the step.`,
    `{when} {b}'s children were seen boiling a belt. {a} was at the door before dark with a sack, and has never told it as a story. Others have.`,
  ],
  'new.fed.more': [
    `{a}'s own stores were not so full that nobody at home remarked on it.`,
    `{b} still sends the first eggs of the year. {a} sends back the basket.`,
    `It is hard to print news about someone who hides behind the woodpile when thanked.`,
  ],
  'new.saved.head': [`{a} pulls {b} from the sea at {sea}`, `{b} alive, thanks to {a}`, `{a} went in after {b}`, `{b} was as good as dead. {a} disagreed`],
  'new.saved.lead': [
    `{b} would be dead if {a} had stopped to take {ahis} boots off. {when} {a} did not stop, and lost the boots, and has mentioned the boots.`,
    `{a} pulled {b} back from death at {place} {when}. Those watching had already begun to say kind things about {b}, and had to stop.`,
    `When everyone else had turned toward home {when}, {a} turned the other way and came back with {b}, blue and swearing.`,
  ],
  'new.saved.more': [
    `{b} coughed up a good deal of water and one complaint.`,
    `The two have been stiff with each other ever since. It is not easy to eat beside a person you owe a whole life.`,
    `{b} has named a goat after {a}. {a} has asked whether that is the custom.`,
  ],
  'new.defended.head': [`{a} stands in a doorway and turns back a crowd`, `One person said no, and it was {a}`, `{b} lives because {a} would not move`],
  'new.defended.lead': [
    `{when} the village had made up its mind about {b}, and was on its way there. {a} was sitting on the step, peeling something, and did not get up. That was how it ended.`,
    `{a} stood in front of {b} {when}, and said that they could come through if they liked. A good many people had come with {b} in mind. Nobody had thought about {a}.`,
   
    `They came for {b} {when} with lamps and a rope, about half the village. {a} stood in the door and asked each of them, by name, what they meant to do first.`,
    `A crowd had decided about {b} {when}. {a} had not been asked, came anyway, and would not get out of the way. After an hour people began to remember their goats.`,
  ],
  'new.defended.more': [
    `The lamps were carried home again, lit, which felt foolish.`,
    `People have been to see {a} since, one at a time, to explain that they had been near the back.`,
   
    `Nobody has since admitted to carrying the rope. It was a good rope, and it has not been claimed.`,
    `Several of the crowd have wished {b} good morning since then, a little loudly.`,
  ],
  'new.wed.head': [`{a} and {b} marry against all advice`, `{a} weds {b}; two families stay home`, `A wedding with eleven empty chairs`, `Married, and nobody can stop them now`],
  'new.wed.lead': [
    `{a} and {b} were married {when}. Both families had forbidden it, which saved the couple the trouble of inviting them.`,
    `{when} {a} and {b} walked to the shore before breakfast, said the words, and were married before anyone had found their shoes.`,
    `Everyone was against it, and {when} it happened. {a} and {b} are married, and the two families are united in not speaking about it.`,
  ],
  'new.wed.more': [
    `There was a cake. Nobody will say who sent it.`,
    `The {bfam} side has let it be known that a door is shut. The door in question does not close properly, and everyone knows that too.`,
    `They live at the far end of the village, where they are visited after dark by relatives who are not speaking to them.`,
  ],
  'new.betrayed.head': [`{a} had a lover, and now has an audience`, `{b} was the last to know about {a}`, `The matter of {a}, now everybody's matter`],
  'new.betrayed.lead': [
    `{a} had been keeping two hearths warm. {when} it came out, as it does in a village where everyone knows everyone's boots.`,
    `{when} it came out that {a} had a lover. {b} was told by a neighbor who was sorry to have to say it and had run the whole way.`,
    `What {a} had been doing on those long walks became known {when}. The walks have stopped. So, largely, has conversation at home.`,
  ],
  'new.betrayed.more': [
    `The household still eats at one table. It has been described as a long table.`,
    `This paper would rather have printed the price of eels, but nobody was talking about eels.`,
    `Three people have since remembered seeing something, and one of them was not born.`,
  ],
  'new.banished.head': [`{b} sent off the island by {a}`, `{b} banished; the boat was small`, `{a} gives {b} until the tide`, `Out: {b}`],
  'new.banished.lead': [
    `{a} banished {b} {when} for {crime}. The village lent a boat it did not expect back.`,
    `{b} was put to sea {when} on the word of {a}, for {crime}, with a jar of water, a loaf, and a wind from the wrong side.`,
    `For {crime}, {b} was told by {a} to be gone by the evening tide {when}. {b} was gone by the morning one.`,
  ],
  'new.banished.more': [
    `People stood on the shore until the boat was a speck, and some of them until it was not.`,
    `{b}'s spoons were shared out before dark.`,
    `Nobody waved. One child did, and was taken home.`,
  ],
  'new.put-to-death.head': [`{b} put to death on the word of {a}`, `{a} orders the death of {b}`, `The village has done to {b} what it says must not be done`, `{b} dies for {crime}`],
  'new.put-to-death.lead': [
    `{b} was put to death {when} for {crime}. {a} gave the word, in four words, and then went and stood by the goats for a long time.`,
    `{a} had {b} put to death {when}, for {crime}. Nobody spoke for {b}. Several have said since that they had been about to.`,
    `The sentence on {b} was carried out {when}. The crime was {crime}, and the judge was {a}. The village watched, and found it did not know where to put its hands.`,
  ],
  'new.put-to-death.more': [
    `No tool in the village has been admitted to be the one that was used.`,
    `It rained afterwards, and people were glad of the excuse to go in.`,
    `{b}'s last words were a remark about the harvest. It was a fair remark.`,
  ],
  'new.spared.head': [`{a} lets {b} go home`, `{b} is guilty, and is also a cousin`, `Guilty, says {a}, and free to go`],
  'new.spared.lead': [
    `{b} did it. {a} said so, out loud, {when}. Then {a} let {b} go home, and it was remembered that the two are kin.`,
    `The judgment on {b} for {crime} was that {b} was guilty and could go. {a}, who gave it {when}, shares a grandmother with {b}.`,
  ],
  'new.spared.more': [
    `Other people with cousins are said to be encouraged.`,
    `The family of the injured party stood up and left, in order of age.`,
  ],
  'new.warred.head': [`{a} and {b} fight at {place}; {people} dead`, `Open fighting at {place}`, `They met at {place} with tools`, `{people} dead in one afternoon at {place}`],
  'new.warred.lead': [
    `{a} and {b} met at {place} {when} with hoes, oars and one real axe. When it was over, {people} did not get up.`,
    `There had been words, then stones, then {when} there was {place}. {people} died there. Both sides have since described it as a victory.`,
    `{people} were killed at {place} {when}, when {a} and {b} stopped pretending. The goats had been moved the night before, so somebody knew.`,
  ],
  'new.warred.more': [
    `The dead were laid out in one row, because there was only one dry floor long enough.`,
    `Both families came to the same well next morning. One waited while the other drew.`,
    `Every household in the village lost somebody, or somebody's brother, or a spade.`,
  ],
  'new.made-peace.head': [`{a} talks the {thing} families into peace`, `The {thing} quarrel is over, says {a}`, `{a} sat between them until they were bored of hating`],
  'new.made-peace.lead': [
    `{when} {a} asked the {thing} families what it would take. Each side asked for the moon. {a} wrote it down, and read it out to them, slowly, and in the end they settled for a gate.`,
    `It was {a} who stopped it. {when} {a} sat down in the lane between the {thing} houses with a loaf and a knife, and said {ahe} would be there until somebody was hungry.`,
   
    `{a} got the {thing} families into one room {when} and stood against the door. They came out with a peace, and nobody will say what was in it.`,
    `{when} {a} walked from one house to the other eleven times, carrying one sentence each way. By night the {thing} families had stopped.`,
  ],
  'new.made-peace.more': [
    `One uncle on each side has refused to be at peace. They have begun to go fishing together, to be angry in company.`,
    `It was sealed with a drink. It was the first thing the two houses had agreed about, and they agreed that it was poor.`,
   
    `Hands were shaken. Two of those present counted their fingers afterwards.`,
    `The children of both houses, it turns out, had been playing together the whole time.`,
  ],
  'new.taught.head': [
    `Nobody asked for {craft}. Everybody wants it`,
    `{a} would not leave it alone, and now there is {craft}`,
    `{craft}, and how we ever managed`,
    `Come and see what {a} has done`,
    `The old people do not like {craft}`,
    `Do not laugh at {a}. It works`,
   
    `Now we have {craft}`,
    `{a} and the business of {craft}`,
    `{a} swears by {craft}, and now so does everyone`,
    `Something new, and useful, from {a}`,
    `{craft}, by way of {a}`, `{craft}: how {a} worked it out`, `They laughed at {a}. They have stopped`, `{a} has an idea, and it works`],
  'new.taught.lead': [
    `{a} {first} {when}. {ahe} did not say anything about it for a week, in case it stopped.`,
    `It took {a} most of a year and all of {ahis} friends. Then, {when}, {a} {first}.`,
    `{when} there was shouting from behind {a}'s house, and people ran, thinking that it was a fire. {a} had {first}. It was the good kind of shouting.`,
    `Three people had told {a} that it could not be done. {when} {a} {first}, and went to all three houses.`,
    `{a} was meant to be doing something else {when}. Instead {ahe} {first}, and has been forgiven for the other thing.`,
   
    `{when} {a} {first}. It was raining, nobody was watching, and {ahe} had to do it all again for people who said they did not believe it.`,
    `Before {a} nobody here had {craft}, and people said that they did not feel the lack. {when} {a} {first}. They feel it now, when they think back.`,
    `It began with a mistake. {a} was after something else altogether {when}, and {first}, and had the sense not to tidy it up.`,
    `{a} {first} {when}, and told the neighbors, and the neighbors told {ahim} it had always been obvious. None of them had done it.`,
    
    `The village has {craft}, and has {a} to thank. {when} {a} {first}, on the ninth try, after being asked eight times to stop.`,
    `{a} {first} {when}. People came to laugh and stayed to ask how it was done.`,
    `Nobody had asked {a} for {craft}. That did not stop {ahim}: {when} {a} {first}, and by the next year nobody could remember managing without.`,
  ],
  'new.taught.more': [
    `The neighbors borrowed it to see, and that was the last {a} saw of it.`,
    `Somebody has already found a way to hurt themselves with it.`,
    `{a}'s own family use it when they think nobody is looking.`,
    `A song was made about it, and left out {a}, who has noticed.`,
    `People come and stand at the gate. They say that they were passing.`,
   
    `The first one is kept on a shelf. It does not work, and it is dusted.`,
    `An aunt had said years ago that no good would come of {a}. The aunt now charges to show people round.`,
    `There was a meeting about whether it was allowed. It was in use at the meeting.`,
    `It has been improved since by several people, and {a} has been polite about it.`,
    
    `Two others now say they had been about to think of it.`,
    `{a} has been asked to explain it so often that a child has learned the speech and gives it for eggs.`,
    `The old way has its defenders. They are eating less than the others.`,
  ],
  'new.raised-stone.head': [`{a} raises a stone at {ground}`, `A stone now stands at {ground}`, `{a} puts up a stone. It is large`],
  'new.raised-stone.lead': [
    `{when} {a} wanted a stone put up at {ground}, and it was put up, and then it was moved a little to the left, and then it was moved back.`,
    `It took everyone who could pull, and an ox, to get the stone to {ground} {when}. {a} walked in front and told them to mind it. The ox has not been the same.`,
    `{a} had a stone set up at {ground} {when}. It is taller than it needs to be, and {a} says that this is what it is for.`,
   
    `{a} raised a stone at {ground} {when}, with ropes, rollers, and relatives who had been told it would take a morning.`,
    `There is a stone at {ground} now. {a} put it there {when}, and it is not going anywhere, which was the idea.`,
  ],
  'new.raised-stone.more': [
    `It leans a little to the west. It is agreed that it was meant to.`,
    `Sheep have already begun to use the sheltered side.`,
    `Older people touch it on the way past. Younger ones sit on it.`,
  ],
  'new.arrived.head': [`{a} came out of the sea at {place}`, `A stranger at {place}, and the stranger stayed`, `{a}: washed up, dried off, still here`],
  'new.arrived.lead': [
    `{when} there was somebody on the beach at {place} who had not been there the day before. It was {a}, very wet, asking what sort of place this was. People looked at each other.`,
    `{a} came in on a hatch cover at {place} {when}. The dogs found {ahim} first, and were for keeping {ahim}.`,
   
    `{a} was found on the shingle at {place} {when}, holding a plank and speaking politely to it. The village found a blanket, then a bed, then work.`,
    `The sea put {a} ashore at {place} {when}. Nobody had ordered anyone. {a} was fed before being questioned, though not long before.`,
  ],
  'new.arrived.more': [
    `Asked what lies beyond the water, {a} said, "More of it."`,
    `For the first year {a} folded blankets in a way nobody here had seen. Now half the village does it.`,
    `Everything {a} owned fitted in one boot, and it was not {ahis} boot.`,
  ],
  'new.returned.head': [`{a}, child of {b}, comes back over the sea`, `{b} left. {a} has come back`, `A {afam} returns`],
  'new.returned.lead': [
    `{b} left this island and was not expected to be heard from. {when} {b}'s child, {a}, rowed in at {place} and asked for the house by its old name.`,
    `{a} landed at {place} {when}, a grown stranger with {b}'s way of standing. Three old people sat down at once.`,
  ],
  'new.returned.more': [
    `{a} knew the name of every field, and had every one of them slightly wrong.`,
    `There is the matter of {b}'s things, which had been shared out. Some of the spoons have been given back.`,
  ],
  'new.left.head': [`{a} has sailed`, `{a} went for a longer walk than usual`, `One boat fewer: {a} is gone`, `{a} left a clean house and no word`],
  'new.left.lead': [
    `{a} took a boat out {when} and kept going. The bed was made. The goat had been given to a neighbor the day before, with a reason that made sense at the time.`,
    `{when} {a} rowed out past the last rock and did not turn. Those watching thought {ahe} had forgotten something. It seems not.`,
    `{a} sailed away {when} and has not been seen since. {ahis} name is still called at meals, out of habit.`,
  ],
  'new.left.more': [
    `Opinion holds that {a} is living well somewhere, or is dead, or was never happy.`,
    `The mooring post is still kept clear. No one has given an order about it.`,
    `Three people have looked at their own boats differently since.`,
  ],
  'new.overthrew.head': [`{a} throws out the elder, {b}`, `{b} is elder no longer`, `{a} asked the question. {b} had no answer`, `The elder's chair is empty, briefly`],
  'new.overthrew.lead': [
    `{b} came to the meeting {when} as elder and went home as a neighbor. {a} led the shouting, though by the end there was not much need to lead it.`,
    `{a} stood up {when} and said what people had been saying in kitchens. By dusk {b} was not elder. By dark, nobody had ever really liked {bhim}.`,
  ],
  'new.overthrew.more': [
    `The staff was handed over. {b} had polished it, and that was the only thing anyone was sorry about.`,
    `{b} still sits at the front at meetings. Nobody has worked out how to raise it.`,
  ],
  'new.split.head': [`{a} walks out of the {thing} family`, `One {thing} fewer: {a} starts again`, `The {thing} table was not long enough`],
  'new.split.lead': [
    `{a} left the {thing} house {when}, taking a pot, a hammer and a new name. By spring there was a second chimney and a second opinion of everything.`,
    `There is a new family in the village, and it is an old one with the door slammed. {a} walked out of the {thing} house {when} and has not been back for {ahis} hat.`,
  ],
  'new.split.more': [
    `The hat hangs where it was left. Both houses can see it.`,
    `Cousins are now being asked which cousins they are.`,
  ],
  'new.sacrificed.head': [`{b} given to the island at {place}`, `What {a} did for all of us at {place}`, `{b} was given, and the village lived`],
  'new.sacrificed.lead': [
    `{a} gave {b} to the island at {place}, so that the village might live. The village lived, and it is generally felt that this settles the question.`,
    `Somebody had to be given, and it was {b}. {a} took {bhim} to {place} and did what was needed. That is how it is told in most houses now, quietly.`,
  ],
  'new.sacrificed.more': [
    `No one is sure how the island asked. {a} was sure, and that was enough.`,
    `{b} is said to have gone willingly. {b} is not here to be thanked.`,
  ],
  'new.martyred.head': [`{a} died for telling the truth`, `{b} could not bear the truth, and {a} told it`],
  'new.martyred.lead': [
    `{a} told the truth and died for it, at the word of {b}. What the truth was is no longer certain, but it is known to have been said very plainly.`,
    `They remember {a} now as the one who would not lie to {b}. It cost {ahim} everything {ahe} had, which was mostly {ahis} life.`,
  ],
  'new.guarded.head': [`{a} hid the seed, and there was a spring`, `The seed under {a}'s floor`],
  'new.guarded.lead': [
    `While the village starved, {a} kept back the last seed, told no one, and took the blame. Every loaf since has come out of that floor.`,
    `{a} had food and said nothing. It was the seed, and if it had been known it would have been eaten. {a} is thanked for that now, somewhat late.`,
  ],
  'new.took-for-poor.head': [`{a} robbed the full house to fill the empty ones`, `{b} had plenty. {a} saw to that`],
  'new.took-for-poor.lead': [
    `{a} took food from {b}'s full house and carried it to people who had none. {b} still calls it stealing, from beside a full shelf.`,
    `{b}'s stores were deep and {b}'s door was shut. {a} went in by the back and came out with supper for four families.`,
  ],
  'new.seized.head': [`{a} takes {goods} from {b} over an old debt`, `{b} could not pay, and {a} did not wait`, `A debt is settled and nobody is pleased`, `{a} calls in what {b} owed`],
  'new.seized.lead': [
    `{b} owed {a} and could not pay. {when} {a} came and took {goods}. It was all quite correct, and the street went very quiet while it was done.`,
    `The debt was real, and so was the bad harvest. {when} {a} chose to remember only the first, and took {goods} from {b}.`,
    `{a} took {goods} from {b} {when}, in payment. {b} held the door open, because the hinge sticks.`,
  ],
  'new.seized.more': [
    `Those who also owe {a} have become very interested in {ahis} health.`,
    `{b} now walks the long way round, so as not to pass it.`,
    `Asked if it was a hard thing to do, {a} said that lending had been the hard part.`,
  ],
  'new.stones.head': [`Boundary stones walk in the night at {b}'s field`, `{a} caught with somebody else's furrow`, `{b}'s field is one furrow thinner`],
  'new.stones.lead': [
    `{a} moved {b}'s boundary stones by night {when}. {a} moved them one furrow, and would have got away with it if {b} had not known every one of them by its face.`,
    `Stones do not walk, and {b} said so to {a} {when} in front of eleven people. The furrow has gone back. The good feeling has not.`,
  ],
  'new.hoarded.head': [`{a} had food all along`, `Under {a}'s floor: enough`, `{a} ate`],
  'new.hoarded.lead': [
    `{when} someone went to {a}'s house to borrow a stool, and moved a sack to get at it, and it was full. It had been full all through the hunger.`,
    `{a} had been telling everyone to be patient. {when} it was learned what {a} had been patient on.`,
   
    `While people starved, {a} had food and hid it. It came out {when}. People had buried children within sight of that floor.`,
    `It is now known that {a} had full jars in the hungry years. {a} had even stood in line with a bowl.`,
  ],
  'new.hoarded.more': [
    `The food was shared out. It had gone off. People ate it slowly, looking at {a}.`,
    `{a}'s cooking had been smelled at the time. People had thought that they were imagining it, as hungry people do.`,
   `Nobody shouted. They came one at a time, looked at the place under the boards, and went home.`, `{a} says there was not enough to share. It was counted, and there was.`],
  'new.abandoned.head': [`{a} rowed home without {b}`, `{b} called out, and {a} heard`],
  'new.abandoned.lead': [
    `{a} left {b} to drown, and carried it for years. It came out {when}. {a} had heard {bhim} calling and had kept rowing, and has never slept near the water since.`,
    `{b} did not simply drown. {a} was there, and could have reached {bhim}, and did not. That became known {when}.`,
  ],
  'new.abandoned.more': [`Asked why {ahe} had said nothing, {a} said that nobody had asked.`, `{a} has taken to sleeping at the far end of the house, away from the sound of it.`],
  'new.broke-taboo.head': [`{a} did what nobody does`, `{a} breaks {custom}`, `It was forbidden, and {a} did it`],
  'new.broke-taboo.lead': [
    `{a} broke {custom} {when}, in front of witnesses, and was still standing afterwards. This has been explained as patience on somebody's part.`,
    `{when} {a} broke {custom}. People who saw it went indoors and waited for something to happen, and have been waiting since, with growing impatience.`,
  ],
  'new.broke-taboo.more': [`A hen died within the month. It was an old hen, but it has been noted.`, `Asked why, {a} said {ahe} had wanted to see. Asked what {ahe} saw, {a} said, "You lot, staring."`],
  'new.blamed.head': [`{blow}: it was {a}`, `The village finds its reason, and it is {a}`, `{a} answers for {blow}`],
  'new.blamed.lead': [
    `It had to be somebody. {when} the village went through the names, and stopped at {a}, and nobody asked for the list to be read to the end. That was for {blow}.`,
    `{when} it was {a} they came for, over {blow}. {a} asked what {ahe} was supposed to have done, and was told that {ahe} knew.`,
    `Nobody had seen {a} do anything. That was held against {ahim} too. {when} it was settled that {blow} was {ahis} doing.`,
   
    `After {blow} people asked who had brought it on them. {when} they agreed that it was {a}, and that they had always half known.`,
    `Such things do not come from nowhere. {when} the village decided that {blow} had come from {a}, and it dealt with {ahim} the same evening.`,
  ],
  'new.blamed.more': [
    `There has been no {blowword} since, or none so far, and that is taken as proof.`,
    `It was over quickly. People went home by separate paths and were very kind to their children.`,
    `{a}'s door was left swinging. After some days a neighbor shut it.`,
  ],
  // disasters
  'dead.trait-bold': [
    `{dhe} had gone out to see if anyone needed help.`,
    `{dhe} was the one who used to go first.`,
  ],
  'dead.trait-fearful': [
    `{dhe} had said for years that something like this would happen.`,
    `{dhe} had been told not to worry.`,
  ],
  'dead.trait-greedy': [
    `{dhe} still had the store key on a string.`,
    `{dhe} owed nobody, and was owed by eleven.`,
  ],
  'dead.trait-generous': [
    `Half the village was wearing something {dhe} had given away.`,
    `{dhe} had lent out the good blankets the week before.`,
  ],
  'dead.trait-proud': [
    `{dhe} had refused help, politely, twice.`,
    `{dhe} was buried in the good boots, as arranged.`,
  ],
  'dead.trait-humble': [
    `It was two days before anyone noticed how much {dhe} used to do.`,
    `{dhe} had asked them to see to the others first.`,
  ],
  'dead.trait-wrathful': [
    `The lane is quieter now, and nobody likes it.`,
    `{dhe} had been cross that morning, about a bucket.`,
  ],
  'dead.trait-patient': [
    `{dhe} had left a net half mended, with the needle still in it.`,
    `{dhe} had said there was no hurry.`,
  ],
  'dead.trait-honest': [
    `{dhe} had told them the truth about their chances, when asked.`,
    `People still ask what {dhe} would have said, and wince.`,
  ],
  'dead.trait-sly': [
    `{dhe} was owed a favor by everyone, and had not got round to asking.`,
    `Three hiding places have since been found, all empty.`,
  ],
  'dead.trait-curious': [
    `{dhe} had gone to have a look.`,
    `There is a box of shells with labels. Nobody can read the labels.`,
  ],
  'dead.trait-pious': [
    `{dhe} had prayed for the rest of us, and here we are.`,
    `{dhe} was heard singing, near the end, and got the words right.`,
  ],
  'dead.trait-stern': [
    `{dhe} had told everyone to stop crying.`,
    `The children {dhe} used to shout at carried the box.`,
  ],
  'dead.trait-boastful': [
    `{dhe} would have told it better.`,
    `It is the one story {dhe} never got to tell.`,
  ],
  'dead.trait-forgetful': [
    `{dhis} hat is still on the wrong peg.`,
    `{dhe} had gone back for something. Nobody knows what.`,
  ],
  'dead.trait-loyal': [
    `{dhis} dog waited on the step for a month.`,
    `{dhe} would not leave the others.`,
  ],
  'dead.trait-restless': [
    `{dhis} bag was packed. It was always packed.`,
    `{dhe} had been meaning to leave in the spring.`,
  ],
  'dead.named': [
    `Say the names and you will come to {x}, {xage}, and stop for a moment.`,
    `{x}, {xage}, was thought to be out of danger.`,
    `Nobody had been worried about {x}, who was {xage}.`,
    `There was {x}, too, {xage} years old.`,
    `{x} was {xage}, and is on the list between two people who could not stand each other.`,
    `They found {x} last. {x} was {xage}.`,
    `Of all of them it is {x}, {xage}, who gets left out, and then remembered, and then talked about for an hour.`,
    `If you knew one of them it was probably {x}, {xage}.`,
    `Somebody still sets a bowl for {x}, who was {xage}.`,
   
    `Among them was {x}, {xage} years old.`,
    `{x} was one. {x} was {xage}.`,
    `People begin the list with {x}, {xage}.`,
    `The list has {x} on it, {xage} years old.`,
    `{x} went on the second day, at {xage}.`,
    `Ask who, and the first name you get is {x}, {xage}.`,
    `One of them was {x}, {xage}.`, `They included {x}, who was {xage}.`, `{x} was among them, {xage} years old.`, `The first was {x}, {xage}.`, `The one people still mention is {x}, {xage}.`],
  'new.starved.head': [
    `{people} gone, and the pots are clean`,
    `There was grass, and we ate it. {people} dead`,
    `Thin soup, then no soup, then {people}`,
    `What we did not eat, and who we lost`,
    `{people} fewer to feed`,
    `Nobody sat down to dinner`,
   
    `{people} die in the thin year`,
    `There was not enough, and then there was none`,
    `The hunger, and the {people} it took`,
    `Bark, limpets, leather: how the rest of us lived`,
    `{people} dead of hunger`, `The hungry years took {people}`, `Nothing in the pot; {people} buried`, `They ate the seed. {people} died anyway`, `A thin year, and {people} lost to it`],
  'new.starved.lead': [
    `First it was one meal a day, then it was half of one, and then {when} it was a matter of who. {people} died.`,
    `{when} people began going to bed early, so as not to have to not eat. {people} did not get up.`,
    `{people} died of hunger {when}. The village still talked about food the whole time, in detail, like people describing somebody they had loved.`,
    `The goats went first, then the seed, then manners. {people} were dead of it {when}.`,
    `{when} nobody came to the well for a week, because it was too far. It is not far. {people} were dead by the end of that season.`,
    `{when} mothers told children that supper was a game, and the winner was whoever fell asleep first. {people} died, and not all of them were old.`,
   
    `It is put down as {people}, {when}, for want of food. There were neighbors with food. There were not many, and they know what is said.`,
    `{when} the last sack was opened, and it was mostly sack. {people} did not see the next harvest.`,
    `{people} went {when}, quietly, the way hungry people do. The noise came later, when there was strength for it.`,
    
    `{people} starved {when}. The old went first, by giving their share away and lying about it.`,
    `Hunger took {people} {when}. By the end people were boiling harness, and swapping recipes for it.`,
    `The stores gave out {when}, and {people} died before anything was fit to pick. The village has not looked at a turnip the same way since.`,
    `There were no fires at noon {when}, because there was nothing to put on them. {people} died. Those who lived have kept the habit of wiping the bowl with a finger.`,
  ],
  'new.starved.more': [
    `Belts were passed down, and then cooked.`,
    `A turnip was left on a doorstep, in the dark, by somebody who has never owned up to it.`,
    `There was a fight over a bird, and by the time it was over the bird had been eaten by a third person.`,
    `Someone read out an old list of prices, and people wept at the butter.`,
    `The rats left. That was thought a bad sign, and also a pity.`,
    `People gave up salt, then talk, then stairs.`,
    `Neighbors stopped asking what was in the pot, and then stopped asking whether there was a pot.`,
   
    `Someone kept a tally of the turnips, and the tally has been framed.`,
    `A pig was hidden in a loft for two months. Everybody knew, and nobody said, and it was shared.`,
    `The bowls were licked. It saved water.`,
    
    `Dogs were not seen after midwinter. Nobody asks.`,
    `A woman was found chewing the leather off a stool. She offered the finder some.`,
    `The first green thing to come up was eaten by eleven people, a leaf each.`,
    `Even now, a crust left on a plate in this village will get you talked about.`,
  ],
  'new.storm.head': [
    `{place}, the morning after`,
    `It blew all night at {place}`,
    `What the storm left of {place}`,
    `{people} gone, and the sea looking innocent`,
    `Bad night at {place}`,
    `Storm over {place} takes {people}`, `{people} dead in the storm at {place}`, `The wind took {people} and most of the roofs`, `The night {place} came apart`],
  'new.storm.lead': [
    `It blew for a night and a day at {place} {when}. When people could hear each other again they called the names, and {people} did not answer.`,
    `{when} the sea came over the wall at {place} and went through the houses in order. {people} drowned or were struck. A table was later found set, under water, with a cup still on it.`,
    `The old women at {place} had tied down their pots by noon {when}. Nobody asked them why until it was dark. {people} were dead by the morning.`,
    `{people} are dead of the storm that hit {place} {when}. Those who were out in it say it was loud. Those who were in say it was louder.`,
    
    `A storm broke over {place} {when} and took {people}. It came from the side nobody had built against.`,
    `The wind rose at supper {when}, and by midnight {place} was no place to be. {people} were there.`,
    `{people} died {when} when the weather came down on {place}. A shed was found in a tree, quite whole, with its door still shut.`,
    `First the gulls came inland {when}. Then the sky went the color of a bruise over {place}, and {people} did not live to see it clear.`,
  ],
  'new.storm.more': [
    `Every boat was somewhere, and none of them was where it had been left.`,
    `One wall stayed up, with the shelf on it, and a cup on the shelf.`,
    `Fish were picked up in the lane. People were ashamed of how pleased they were.`,
    `The rain got into the salt, and the salt got into everything.`,
   
    `A goat was found on a roof. It would not come down for anyone it did not know.`,
    `For weeks people kept finding each other's spoons.`,
    `Two families shared a cellar that night who had not spoken for years. They still do not speak, but they nod.`,
    `The big tree is down. Nobody had liked it, and everyone goes to look at the place.`,
    
    `One roof was found three fields away and has been put on a different house, where it fits better.`,
    `In the morning the sea was flat and blue and had the look of someone who had done nothing.`,
    `A hen survived by going down the well. She has not laid since, and nobody blames her.`,
    `The fences have been put back. In some cases they have been put back a little further over.`,
  ],
  'new.drowned.head': [`{a} and {others} lost at {place}`, `Boat lost off {place}; {people} drowned`, `The boat came back without them`, `{people} went out from {place}. The sea kept them`],
  'new.drowned.lead': [
    `{a} and {others} drowned at {place} {when}. The boat came in by itself two days later with the lunch still in it.`,
    `The water at {place} took {people} {when}, {a} among them. It had been a fine morning. It is always said to have been a fine morning.`,
    `{a} went out from {place} {when} with {others}, for a haul that would have fed the village for a week. Nets were found, and an oar, and one hat.`,
  ],
  'new.drowned.more': [
    `Lamps were kept lit on the shore for six nights. On the seventh someone asked about the oil.`,
    `There was nothing to bury, so a pair of boots was buried.`,
    `The gulls knew before anyone. They had stopped following the boat.`,
    `{a}'s place in the next boat stayed empty until a cousin sat in it by mistake.`,
  ],
  'new.plague.head': [
    `{people} buried, and {sick} not finished with us`,
    `Every house on the lane has had {sick}`,
    `{sick} came to supper`,
    `Keep your own cup: {sick} has taken {people}`,
    `The digging has stopped. {people} dead of {sick}`,
    `{sick}, and what it left`,
   
    `{sick}: the lane is quiet, and {people} are gone`,
    `Do not shake hands: {sick} is here`,
    `{people} dead, and the doors marked`,
    `{sick} kills {people}`, `{people} dead of {sick}`, `{sick} went from door to door`, `{sick}: {people} gone, and the well still not trusted`],
  'new.plague.lead': [
    `It was only a cough on the first day. {when} it was {sick}, and it had {people} before it was tired of us.`,
    `{when} {sick} got in by a door that had been shut. It took {people}, and then it went, and nobody saw it go either.`,
    `{when} there was a cloth on every other door, for {sick}. {people} died behind them. The cloths have been washed and put away, and nobody uses them.`,
    `{people} are dead of {sick}. That was {when}. They were nursed by whoever had already had it, and by some who only said so.`,
    `{when} it was thought unlucky to say the word, so people said "a bit tired". It was {sick}, and {people} were a bit tired, and died.`,
   
    `{sick} came {when} and killed {people}. It began in one house with a headache, and by the new moon there was not a house without a blanket over the window.`,
    `{people} died of {sick} {when}. The strong went as fast as the weak, and the strong were more surprised.`,
    `{when} the village caught {sick}. {people} are dead. Those who nursed them say the worst of it was the quiet of the lanes.`,
  ],
  'new.plague-carried.lead': [
    `{sick} killed {people} {when}, and it is held that {b} brought it. {b} brought a bag, a cough and good manners. The cough is what people remember.`,
    `{people} are dead of {sick}. It came {when}, and {b} came just before it, and nobody in the village is of a mind to separate the two.`,
  ],
  'new.plague.more': [
    `The well rope was boiled, and then so was everything else that would fit in a pot.`,
    `Food was left at the end of the lane, and the bowls came back washed, until some of them did not.`,
    `People slept in the boats, a rope's length from the shore, and shouted the news across.`,
    `Somebody burned the bedding. Somebody else has asked whose bedding it was.`,
    `For a month the only sound was the shovel, and the person with the shovel hummed.`,
   
    `Remedies tried include onions, smoke, silence, and a sheep. The sheep is well.`,
    `Bread was left on doorsteps and pushed in with a stick.`,
    `Graves were dug by whoever could stand, and twice by someone who then needed one.`,
    `Hands are now looked at before they are shaken.`,
  ],
  'new.failed-harvest.head': [`The harvest is lost to {how}`, `{how} takes the lot`, `Bare fields after {how}`],
  'new.failed-harvest.lead': [
    `{how} took the whole harvest {when}. People went out to the fields with sacks and came back with the sacks.`,
    `There was no harvest {when}. There was {how}, and then there was a meeting about it.`,
  ],
  'new.failed-harvest.more': [`What could be saved was saved in one basket, and it was not a large basket.`, `The scarecrow at the top field was found to be better dressed than anyone sent to look at it.`],
  'new.buried.head': [`The hill comes down at {place}; {people} under it`, `{place} moved in the night`, `{people} buried by {place}`],
  'new.buried.lead': [
    `Part of {place} came down {when} and buried {people}. There was a noise like a cart, and people looked for the cart.`,
    `{people} are under {place}. It slid {when}, after weeks of being looked at and called steady.`,
  ],
  'new.buried.more': [`They dug for four days. On the third they found a pot, unbroken, and it was harder to look at than anything else.`, `Grass has grown on it since, and it is the greenest on the island.`],
  // signs
  'new.sign-comet.head': [`A star with a tail stands over {village}`, `Everybody out of bed: there is a tail on that star`],
  'new.sign-comet.lead': [
    `A star with a tail hung over the village {when} for so many nights that people began to nod to it. It pointed at the sea, or away from the sea. It depends which end is the front.`,
    `{when} there was a new star, with a tail like a mare's. Work stopped. Two engagements were broken off and one was made.`,
  ],
  'new.sign-eclipse.head': [`The sun goes out at noon`, `Dark at midday; hens put themselves to bed`],
  'new.sign-eclipse.lead': [
    `The sun went dark at noon {when}. The hens went in to roost, the dogs lay down, and several people told each other the truth. Then the light came back, and that was awkward.`,
    `At midday {when} it was suddenly night, with stars. It lasted as long as it takes to say sorry to everyone you know. People were timing it.`,
  ],
  'new.sign-glow.head': [`The sea lights up at {place}`, `Blue fire in the water off {place}`],
  'new.sign-glow.lead': [
    `The sea at {place} shone at night {when}. Every oar left a burning hole. People put their hands in and took out hands that glittered, and were strange with each other on the way home.`,
    `{when} the water off {place} glowed blue. The fishing was poor, as nobody could bring themselves to throw a net over it.`,
  ],
  'new.sign-red-moon.head': [`Red moon over {village}`, `The moon came up the wrong color`],
  'new.sign-red-moon.lead': [
    `The moon rose red {when}, very large, and looked in at the windows. Nobody slept. Four people are believed to have washed.`,
    `{when} the moon came up the color of a cut. It was white again the next night and has not explained itself.`,
  ],
  'new.sign-old-bones.head': [`Old bones at {place}, and they are not ours`, `Somebody lived here first`],
  'new.sign-old-bones.lead': [
    `Bones came up out of the ground at {place} {when}. They are people's bones, and older than the village. We had thought we were the first. So, very likely, had they.`,
    `A spade at {place} turned up a skull {when}, brown as a nut, with better teeth than whoever was holding the spade. There was nobody here before us, and there they were.`,
  ],
  'new.sign-red-sea.head': [`The sea turns red at {place}`, `Red water at {place}; do not eat the mussels`],
  'new.sign-red-sea.lead': [
    `The water at {place} turned red {when}, from the rocks out to the second swell. Those who ate from it were sorry quickly. Those who had only looked at it were sorry for longer.`,
    `{when} the sea at {place} was red as a dyer's tub. Gulls would not land on it. That was enough for most people.`,
  ],
  'new.sign-fire.head': [
    `Smoke over {place}, and then no {place}`,
    `{place} went up like a lamp`,
   `{place} burns`, `Fire takes the woods at {place}`],
  'new.sign-fire.lead': [
    `{place} burned {when}. You could read by it, if anyone had been in the mood. Deer stood on the beach beside the people, and neither side made anything of it.`,
    `The woods went up at {place} {when}, and the ash fell on the washing for a week. There are owls in the boat sheds now.`,
  ],
  'new.sign.more': [
    `Everyone agrees it meant something. The meanings on offer now outnumber the houses.`,
    `Those who slept through it have been unbearable about it, and so have those who did not.`,
    `Old people said they had seen a better one. They were asked when, and changed the subject.`,
    `A number of debts were paid that week which had been thought lost.`,
  ],
  'new.ashore-whale.head': [`A whale at {place}`, `Whale ashore: bring knives, bring buckets`],
  'new.ashore-whale.lead': [
    `A whale came ashore at {place} {when}, sighed, and died. It fed the village for weeks, and people have apologized to it and asked for more in the same breath.`,
    `{when} the sea left a whale at {place}, like a neighbor returning something much larger than was borrowed. Every pot in the village was in use.`,
  ],
  'new.ashore-ship.head': [`A ship at {place}, and nobody on it`, `Empty ship comes in at {place}`],
  'new.ashore-ship.lead': [
    `A ship drifted in at {place} {when} with its sails set and nobody aboard. The table was laid for six. Nobody here has six of anything to match.`,
    `{when} there was a ship at {place}. They called up to it, and called again. In the end a boy was sent up the side. He said it was very tidy.`,
  ],
  'new.ashore.more': [
    `Useful parts of it are now doors, spoons, and a cradle.`,
    `The smell has been discussed at length elsewhere.`,
    `Everyone has a piece of it at home. No one will put theirs on the table.`,
  ],
  // feats
  'new.feat-swim.head': [`{a} swims right around the island`, `All the way round, and {a} only stopped for a word`],
  'new.feat-swim.lead': [`{a} swam right around the island {when}. Children ran along the cliffs to keep up. {a} came out where {ahe} had gone in, and asked if anyone had moved {ahis} shirt.`, `{when} {a} went into the sea on one side of the village and came out on the other a day later, having gone the long way. The skin of {ahis} hands was like cabbage.`],
  'new.feat-row.head': [`{a} rowed past the edge of everything, and came back`, `Out of sight of land, alone, for nine days: {a}`],
  'new.feat-row.lead': [`{a} rowed out {when} until there was no island behind {ahim}, and kept on. Nine days later {ahe} rowed back in. Asked what was out there, {ahe} asked for soup.`, `{when} {a} took a boat past the point where the island goes under the horizon. No one had done it on purpose before and come back to be asked about it.`],
  'new.feat-climb.head': [`{a} has been to the top of {place}`, `{place} climbed. {a} says the view is mostly sea`],
  'new.feat-climb.lead': [`{a} climbed {place} {when}, up the side that goats refuse. From the top {ahe} waved. The village waved back, and only then thought about how {ahe} would get down.`, `Nobody had ever stood on top of {place}. {when} {a} did, for about as long as it takes to be cold.`],
  'new.feat-winter.head': [
    `{a} went to {place} to be alone, and managed it until the thaw`,
    `One winter, one person, {place}: {a} did it`,
   `{a} spends a whole winter alone at {place}`, `{a} went out in autumn and came home in spring`],
  'new.feat-winter.lead': [`A whole winter alone at {place}: {a} did it {when}. {ahe} came home thinner, with a beard of ice on {ahis} hood, and found everyone talking too loudly.`, `{when} {a} walked out to {place} with a knife and a blanket, saying {ahe} would be back in spring. Bets were made. {ahis} own mother lost.`],
  'new.feat-stone.head': [
    `{a} and a very large stone go up {place}`,
    `Up {place} with a boulder went {a}`,
   `{a} carries a boulder to the top of {place}`, `There is a boulder on {place}. It was not there before {a}`],
  'new.feat-stone.lead': [`{a} carried a boulder up {place} {when}. It took all day. No reason was given, and by noon nobody cared about the reason.`, `{when} a crowd followed {a} up {place}, silent, while {ahe} carried a stone the size of a sheep. At the top {ahe} put it down and there was nothing to say, so they cheered.`],
  'new.feat.more': [
    `Boys have been trying smaller versions of it ever since, with smaller results.`,
    `It put no food on any table, and it is the only thing from that year anyone can recall.`,
    `{a} was offered a chair at every house for a month, and complained of the soup in none of them.`,
  ],
  'new.feat-love.more': [
    `It was done for {b}. {b} says {ahe} could have simply asked.`,
    `It was all to impress {b}, who was indoors at the time.`,
  ],
  'new.feat-died.head': [`{a} did not come back`, `{a} tried it, and died of it`, `Everyone told {a} not to`],
  'new.feat-swim-died.lead': [`{a} set out {when} to swim around the island. People walked along the cliffs, keeping level, calling out jokes. On the north side the jokes stopped.`],
  'new.feat-row-died.lead': [`{a} rowed out past the last sight of land {when}, to see what was there, and was not seen again. Perhaps there is something there. Perhaps it is very good.`, `{when} {a} took a small boat and a large idea out past the horizon. The boat was recognized some weeks later, in pieces.`],
  'new.feat-climb-died.lead': [`{a} died climbing {place} {when}. {ahe} was three arm-lengths from the top. It has been measured since, by people who wish they had not.`],
  'new.feat-winter-died.lead': [`{a} went to live alone at {place} for a winter, and {when} was found there, sitting up, with the fire laid and not lit.`],
  'new.feat-stone-died.lead': [`{a} was carrying a boulder up {place} {when}, to be remembered for it. The boulder is halfway up. So, in a manner of speaking, is {a}.`],
  'new.feat-died.more': [
    `{a} had wanted to be talked about. It has been arranged.`,
    `They had a coat ready to put round {ahim}. It was kept for years, folded, on the same peg.`,
    `Mothers now use {ahis} name as the end of a sentence that begins with "Don't".`,
  ],
};
