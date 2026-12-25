/**
 * Single events as links in a chain, and stories made of public record alone.
 * Holes are the roles of the event (killer, victim, elder...) plus when, place, what, famA, famB, years, craft.
 */
import type { Bank } from '../../../../news/types.ts';

export const EVENTS: Bank = {
  'ev.murder': [
    `{when} {victim} met {killer} at {place}, and only {killer} came to supper.`,
    `{killer} had promised to kill {victim}, and people had said that it was only talk. {when} it stopped being talk.`,
    `{when} {victim} was carried home from {place}. {killer} did not pretend to be surprised.`,
    `{victim} was dead, {when}, and {killer} had done it.`,
    `{when} {killer} put an end to {victim}, and to a good deal else.`,
   
    `{when}, {victim} was killed, and it was {killer} who did it.`,
    `{killer} caught up with {victim} at {place} {when}. {victim} was buried that week.`,
    `{when}, {killer} killed {victim} at {place}.`, `{killer} killed {victim} {when}.`, `{victim} was killed at {place} {when}, by {killer}.`],
  'ev.murder-unknown': [
    `{when} somebody killed {victim} at {place}, and then presumably went home and had supper like the rest of us.`,
    `{victim} did not come home {when}. They found {victim} at {place}, and found nobody else, and everyone looked at their own feet.`,
   
    `{victim} was found dead at {place} {when}. Nobody had seen anything, and they said so before they were asked.`,
    `{when}, {victim} was found killed at {place}, by nobody anyone would name.`],
  'ev.arson': [
    `{aggressor} went out with a lamp {when}, and {target} was left with a hearth and a view.`,
    `{when} {target}'s house burned, and it was {aggressor} who was not surprised.`,
   `{aggressor} burned {target}'s house down {when}.`, `{when}, {target}'s roof went up, and {aggressor} had lit it.`],
  'ev.beating': [
    `{when} {aggressor} waited for {target} behind the boat shed, and it took two people to get {aggressor} off.`,
    `{aggressor} knocked {target} down {when}, and was not sorry, and said so while people were still helping {target} up.`,
    `{when} {target} came home with two teeth in one hand. {aggressor} had the skinned knuckles to match.`,
    `{aggressor} and {target} fought in the lane {when}. {targethere} says it was a fight. Nobody else calls it one.`,
    `{when}, {aggressor} took a boat paddle to {target}. It was {target}'s paddle.`,
   
    `{when} {aggressor} hit {target} until somebody's aunt came out.`,
    `{aggressor} and {target} met on the lane {when}, and {target} had to be helped home from it.`,
    `{aggressor} beat {target} badly {when}, outside, where people could see.`, `{when} {aggressor} gave {target} a beating that took a month to walk off.`],
  'ev.quarrel': [
    `{when} {aggressor} and {target} had words, and the words were {aggressor}'s.`,
    `{when} {aggressor} told {target} what everyone was thinking. Everyone has denied it since.`,
   `{aggressor} insulted {target} in public {when}. It was a good insult, which made it worse.`, `{when}, {aggressor} said something to {target} at the well that could not be unsaid.`],
  'ev.quarrel-begging': [
    `{when} {aggressor} left a crust on {target}'s step, with a ribbon on it.`,
   `{when} {aggressor} called {target} a beggar, in front of people who had lent {target} flour.`],
  'ev.quarrel-debt': [`{when} {aggressor} asked {target} about an unpaid debt, loudly, at a wedding.`, `{aggressor} brought up what {target} owed, {when}, with half the village listening.`],
  'ev.quarrel-father': [`{when} {aggressor} told {target} to go and look for a father. Nobody laughed, and that was how {target} learned it was an old joke.`],
  'ev.quarrel-childless': [`{when} {aggressor} mocked {target} for the empty cradle in the shed.`],
  'ev.quarrel-stranger': [
    `{when} {aggressor} asked {target}, after all these years, when {target} was thinking of going home.`,
   `{when} {aggressor} told {target} to swim back to wherever it was.`],
  'ev.quarrel-thief': [
    `{when} {aggressor} counted the spoons aloud as {target} was leaving.`,
   `{when} {aggressor} called {target} a thief to {targethis} face.`],
  'ev.quarrel-marriage': [
    `{when} {aggressor} asked after {target}'s marriage in the voice people use for a sick cow.`,
   `{when} {aggressor} made a remark about {target}'s marriage. It had a gesture in it.`],
  'ev.quarrel-inheritance': [
    `{when} {aggressor} asked {target}, over the grave, whether the boots were spoken for.`,
   `{when} {aggressor} called {target} a grave robber, over an inheritance.`],
  'ev.quarrel-coward': [
    `{when} {aggressor} told a story about a rabbit, and looked at {target} the whole way through.`,
   `{when} {aggressor} called {target} a coward, and {target} walked away, which did not help.`],
  'ev.quarrel-boasts': [
    `{when} {target} was telling the one about the shark, and {aggressor} asked how big it was last year.`,
   `{when} {aggressor} laughed out loud at one of {target}'s stories, at the wrong part.`],
  'ev.quarrel-wits': [
    `{when} {aggressor} explained something to {target} that did not need explaining, and used turnips.`,
   `{when} {aggressor} called {target} a fool, slowly, so that it would be followed.`],
  'ev.quarrel-old-shame': [
    `{when} {aggressor} reminded {target} what {targethis} people were like. There was a list, and it was in order.`,
    `{when} {aggressor} asked {target}, in front of the whole well, whether it ran in the family.`,
   
    `{when} {aggressor} said the thing about {target}'s family that everybody knows and nobody says.`,
    `{when} {aggressor} brought up {target}'s grandfather, at table, with guests.`,
    `{when} {aggressor} threw an old family shame in {target}'s face.`],
  'ev.exile': [`{guilty} was told to go {when}, and went. {elder} had already had the boat brought round.`, `{when} {elder} read out what {guilty} had done, which was {crime}, and somebody held the boat.`, `{elder} had {guilty} off the island by the evening tide {when}, for {crime}.`, `For {crime}, {when}, {guilty} was given a boat by {elder}, and no say in it.`, 
    `{when} {elder} gave {guilty} a loaf and pointed at the sea. It was for {crime}.`,
    `{guilty} was sent away {when}. {elder} had said the word, and nobody asked for it to be said again.`,
    `{when} {guilty} was put in a boat, on {elder}'s orders, for {crime}, and the rope was thrown in after.`,
   `{elder} banished {guilty} for {crime} {when}.`, `{when}, {elder} sent {guilty} off the island for it.`],
  'ev.execution': [
    `{elder} gave the order {when}, and {guilty} died for {crime}. Nobody ate much afterwards.`,
    `{when} {guilty} was put to death. {elder} had asked if anyone wished to speak, and had looked round the room, and had waited.`,
   `{when}, {elder} had {guilty} put to death for {crime}.`, `{guilty} was put to death {when}, on {elder}'s word.`],
  'ev.pardon': [
    `{when} {elder} said that enough was enough, and {guilty} walked home. One or two people had not had enough.`,
    `{guilty} was forgiven {when}, by {elder}, out loud. It has not gone all the way round the village yet.`,
   `{elder} heard the case {when} and let {guilty} go. The two are kin. It was pointed out at the time.`, `{when}, {elder} forgave {guilty}, on behalf of people who had not.`],
  'ev.fine': [
    `{when} {elder} told {guilty} to pay, and named a sum, and there was a noise in the room.`,
    `{guilty} was made to pay {when}. {elder} counted it, slowly, out loud.`,
   `{elder} made {guilty} pay for it {when}, in food, which was thought cheap.`, `{when} {elder} set a fine, and {guilty} paid it, a basket at a time.`],
  'ev.feud-before': [
    `There was bad blood already between {famA} and {famB}. It dated from year {year}.`,
    `{famA}s and {famB}s had been spitting at each other's gates since year {year}.`,
   
    `The {famA}s and the {famB}s had been at feud since year {year}, and had both lost count.`,
    `{famA} and {famB} had not shared a bench since year {year}.`,
    `It was already {famA} against {famB}, and had been since year {year}.`,
    `The two families, {famA} and {famB}, had a feud going, and people had stopped remarking on it.`,
  ],
  'ev.feud': [
    `{when} a {famA} would not move over for a {famB} on the bench, and nobody from either house has sat there since.`,
    `{when} the {famA}s took down the washing line they had shared with the {famB}s, and cut it exactly in half.`,
    `{when} {famA} and {famB} children were told whom to throw things at.`,
    `{when} it stopped being two people and became two families, {famA} and {famB}, with all their uncles.`,
    `{when} the two houses, {famA} and {famB}, stopped lending each other things, and then stopped nodding, and then it had a name.`,
    `{when} it became a feud, {famA} on one side and {famB} on the other, and cousins had to choose.`,
    `{when} the {famA}s and the {famB}s stopped speaking except to shout.`,
    `{when} it was open feud between the {famA} and {famB} families.`,
    `{when} the {famA}s and the {famB}s each decided that the other had started it.`,
    `{when} a line was drawn between the {famA}s and the {famB}s, and for some weeks it was an actual line, in chalk.`,
  ],
  'ev.feud-then': [
    `Before long there were {famA} jokes and {famB} jokes, and then there were no jokes.`,
    `By the end of that week the {famA}s and the {famB}s were using different paths to the well.`,
    `From then on it was {famA} against {famB}, down to the children and one of the dogs.`,
    `After that it was open feud between the {famA} and {famB} families.`,
    `The {famA}s took their stools home from the meeting house that week, and the {famB}s said that there was more room now.`,
    `Somebody had to choose which side of the lane to walk on, and then everybody did. One side was {famA} and the other was {famB}.`,
    `There was a {famA} side to it by nightfall, and a {famB} side, and nothing in between but a cat.`],
  'ev.feud-end-marriage': [
    `{spouses} had been married across the feud for long enough. {when} they put one table in the lane and sat down at the middle of it, and both houses came to see who would sit where.`,
    `It ended {when} because of {spouses}, who were married, one from each side, and had run out of people to have to supper.`,
   
    `{when} the {famA}s and the {famB}s gave it up, for the sake of {spouses}, who had been carrying messages between them and had begun to charge.`,
    `What stopped it, {when}, was a marriage they already had: {spouses}. Somebody pointed out that both houses would be at the same christenings for ever.`,
    `{when} {spouses} said that they would visit both families or neither. It was the word "neither" that did it.`,
    `Love ended it, or at any rate lunch did. {spouses}, husband and wife, asked both houses for the same noon {when}, and did not say so.`,
    `{when} {spouses} hung a line of washing across the lane, with shirts from both houses on it. Nobody could cross to hit anyone without ducking, and it is hard to hit anyone after ducking.`,
    `It was finished {when}, for the sake of {spouses}, who were married to each other and tired of eating at two tables.`,
    `It ended {when} with a wedding between the two houses, {spouses}. Everyone cried, some of them from relief.`],
  'ev.feud-end-peacemaker': [
    `{when} {peacemaker} asked each house to say one good thing about the other. It took until dark, and both of them were about a dog.`,
    `{peacemaker} carried the same loaf back and forth between the two houses {when} until somebody ate some.`,
    `{when} {peacemaker} told each side that the other had already given in. It was not so when it was said.`,
   
    `{when} {peacemaker} sat both houses down in one room and stood against the door.`,
    `{peacemaker} went from one house to the other {when} until each was sorrier for {peacemaker} than for itself, and that did it.`,
    `{peacemaker} talked both houses out of it {when}.`],
  'ev.feud-end-weariness': [
    `{when} nobody could face another winter of it, and it stopped, the way a cart stops.`,
    `It ran down {when}. Somebody forgot to be angry, and somebody else noticed, and said nothing.`,
    `{when} a child from one house was given a biscuit at the other, and nobody made a speech about it, and that was all.`,
   `It ended {when} because everyone was tired. Nobody announced it. Someone lent someone a ladder.`],
  'ev.feud-end-gone': [
    `{when} one of the two families had nobody left to be angry with, or about. That is one way to win.`,
    `By then there was only one house still in it. {when} it stopped shutting its shutters.`,
   `It ended {when}, when there was only one side left to hold it.`],
  'ev.war': [`{when} the {famA}s and the {famB}s met at {place} and fought it out in the open.`],
  'ev.reconciled': [
    `{when} {peacemaker} knocked at {foe}'s door with something under a cloth. It was a pie. It was let in, and then so was {peacemaker}.`,
    `{peacemaker} and {foe} shook hands {when}. It took them two tries to find the hands.`,
   `{peacemaker} went to {foe}'s door {when} and made peace, standing on the step.`],
  'ev.rescue': [`{when} {hero} pulled {saved} out alive.`, `{saved} was got out by {hero} {when}.`],
  'ev.seizure': [`{lender} took {what} from {debtor} {when}, over an old debt.`, `{when}, {debtor} could not pay {lender}, and {lender} took {what}.`, `{when} {lender} came for what {debtor} owed, and went away with {what}, and wiped both feet on the way out.`, `{debtor} had been about to pay {lender} for some years. {when} {lender} stopped waiting and took {what}.`, `{when} {what} changed houses. {debtor} owed, and {lender} had counted.`],
  'ev.theft': [
    `{when} {victim} counted the store, and counted it again, and then went and looked in {thief}'s.`,
    `{thief} had been helping {victim} look for the thief. {when} it came out that {thief} was the thief.`,
    `{when} {what} turned up under {thief}'s bed. {victim} had been asking about it for weeks.`,
    `{victim} followed a trail of crumbs {when}, and at the end of it was {thief}, chewing.`,
   
    `{when} food went missing from {victim}'s store, and it was {thief} who had it.`,
    `{when} {thief} was found with a sack that {victim} knew by the patch.`,
    `{when} {thief} was caught with {what} from {victim}'s house.`, `{thief} stole {what} from {victim} {when}, and was caught.`],
  'ev.stones': [
    `{when} {thief} was found in {victim}'s field at night with a crowbar and no good reason.`,
    `{victim}'s field had been getting smaller. {when} {thief} was caught helping it.`,
   `{when} {thief} was caught moving {victim}'s boundary stones.`],
  'ev.gift': [`{giver} had fed {receiver}'s household {when} and asked for nothing.`],
  'ev.secret-murder': [
    `{when} everyone learned who had killed {other}. It was {keeper}, who had said a few words at the grave.`,
    `{when} it was found out that {keeper} had been the one who killed {other}, and people went back over every good morning they had said since.`,
   `{when} it came out that {keeper} had killed {other}.`],
  'ev.secret-theft': [`{when} it came out that {keeper} had been stealing from {other}.`],
  'ev.secret-affair': [
    `{when} someone saw {keeper} and {other} where neither had any reason to be, and by supper nobody had not heard.`,
   `{when} it came out about {keeper} and {other}, all at once and in detail.`],
  'ev.secret-child': [`{when} it came out that the father of {other} was not the man who had taught {otherhim} to fish.`],
  'ev.secret-hoard': [
    `{when} a sack was found behind {keeper}'s wall, full, from the year when nobody had anything.`,
    `{when} somebody lifted the wrong board in {keeper}'s house, and there was all the food that there had not been.`,
   `{when} it came out that {keeper} had hidden food in the hungry time.`,
    `{when} {keeper}'s goat got into the wrong corner of the shed, and there was the food, under a sheet, with the goat on it.`],
  'ev.secret-coward': [
    `{when} it was learned that {keeper} could have pulled {other} out of the water, and had not, and had let people say how hard {keeper} had tried.`,
    `{keeper} had always said that {other} was gone too quickly to help. {when} it came out that it had not been quick.`,
   `{when} it came out that {keeper} had left {other} to drown.`],
  'ev.famine': [
    `There was nothing to eat {when}.`,
    `{when} the stores were swept, and the sweepings were cooked.`,
   `The hunger came {when}.`, `Food ran out {when}.`],
  'ev.famine-dead': [`It was a hungry time, beginning {when}, and it had {people} before it was done.`, `{people} died of hunger {when}. There is still nobody here who will leave a crust.`, `The jars gave out {when}. {people} starved, and the cats were not seen again.`, `{when} people began eating the seed, and then the straw, and {people} died all the same.`, 
    `There was no food {when}, and then there were {people} fewer to want it.`,
    `{people} starved {when}. The rest got thin, and careful, and good at counting.`,
    `{when} the pots were empty. {people} died, and the rest cannot remember what they ate.`,
   `{when} the food ran out, and {people} died.`, `Hunger killed {people}, beginning {when}.`],
  'ev.plague': [`{sick} went through the village {when}.`],
  'ev.plague-dead': [`{when} {sick} came in with somebody's washing. {people} died.`, `{people} were carried up the hill {when}, on account of {sick}.`, `It was {sick} {when}, and it took {people}, and some of the best spoons were burned to be on the safe side.`, `{when} the shutters went up for {sick}, and when they came down there were {people} fewer behind them.`, 
    `{when} it was {sick}, and by the time it left there were {people} fewer to talk about it.`,
    `{people} died of {sick} {when}. Nobody shook hands for a year.`,
    `{when} {sick} went down the lane, missing out some doors, and {people} were dead.`,
   
    `{when} {sick} was in the village, and {people} went out of it.`,
    `{sick} came {when}, and {people} died, and the rest stood further apart.`,
    `{sick} came {when} and killed {people}.`],
  'ev.storm': [
    `{when} it blew at {place} until things that had never moved had moved.`,
   `A storm hit {place} {when}.`, `{when} a storm came over {place}.`],
  'ev.storm-dead': [
    `A storm came in over {place} {when}, and {people} were lost in it.`,
    `{when} the wind took {people} at {place}, and most of the thatch.`,
   `The storm of year {year} hit {place} and killed {people}.`],
  'ev.boat-lost': [`A boat went down off {place} {when}.`],
  'ev.harvest-failure': [
    `{when} there was nothing in the fields worth bending for. It was {how}.`,
    `{how} got to the fields {when}, before anyone else did.`,
   `{how} had ruined the crops {when}.`, `The harvest failed {when}, from {how}.`],
  'ev.stores-spoiled': [
    `{when} the store was opened, and the {pest} had been there first.`,
   `{pest} had got into the stores {when}.`],
  'ev.cold-turn': [
    `{when} the summers stopped being what they had been.`,
    `The cold years began {when}. People wore two shirts at midsummer and called it fresh.`,
   `The summers had turned cold {when}.`],
  'ev.warm-turn': [`The warm years had begun {when}.`],
  'ev.woods-bare': [`{place} had been cut almost to nothing by {year}.`],
  'ev.wildfire': [
    `{when} fire went through {place}, in no hurry.`,
   `{place} had burned {when}.`],
  'ev.elder-fall': [`{rebel} threw {elder} out of the elder's chair {when}.`],
  'ev.elder-contest': [
    `{when} {elder} got the chair, and {rival} got a good view of it.`,
    `There were two for the chair {when}, {elder} and {rival}. {elder} had more cousins.`,
   `{elder} became elder {when}, with {rival} objecting the whole way through.`],
  'ev.inheritance-quarrel': [
    `{dead} had left a house, a pot and no instructions. {when} {claimant} and {heir} had both begun to use the pot.`,
    `{when} {claimant} and {heir} each found that {dead} had promised them the same thing.`,
   `{claimant} and {heir} had fallen out {when} over what {dead} left behind.`],
  'ev.inheritance-quarrel-item': [`{when} {dead} was buried, and by supper {claimant} and {heir} each had a hand on {item}.`, `{dead} had promised {item} to {claimant}, and also to {heir}. That came out {when}.`, `{claimant} and {heir} had fallen out {when} over what {dead} left, and above all over {item}.`],
  'ev.elopement': [
    `{when} {spouses} were married, with nobody there from either house, unless you count the uncle behind the hedge.`,
    `{spouses} did not ask anyone {when}. They came back married, and stood in the lane, and waited to be shouted at.`,
   `{spouses} married {when}, against the wishes of both families.`],
  'ev.discovery': [
    `{when} {finder} worked out {craft}, and people pretended to have been close.`,
    `It was {finder} who came up with {craft}, {when}.`,
   `{finder} gave the village {craft} {when}.`],
  'ev.house-split': [`{founder} walked out {when} and began the {famB} family.`],
  'ev.departure': [`{leaver} sailed away {when} and did not come back.`],
  'ev.return': [
    `{returner}, a child of {parent}'s, came back over the sea {when}.`,
    `{when} {parent}'s child {returner} came in from the sea, grown, and asked where the house was.`,
    `{when} a boat brought home {returner}, child of {parent}, who had never been here before.`],
  'ev.castaway': [`{newcomer} was washed ashore {when}.`],
  'ev.scapegoat': [
    `{when} everyone wanted to know who had brought on {blow}, and somebody said {blamed}, and nobody said anything else.`,
   `{when} the village settled on {blamed} as the cause of {blow}.`, `{blamed} was blamed for {blow} {when}, and it was seen to that evening.`],
  'ev.defended': [
    `{when} they came for {saved}, on account of {blow}. {hero} was in the doorway, and stayed in it.`,
    `{hero} put out an arm {when}, and {saved} was behind it, and the crowd that had come over {blow} found that it had things to do at home.`,
   `{when} a crowd came for {saved} over {blow}, and {hero} turned it back.`],
  'ev.slander': [
    `{when} {teller} was asked for a story, and picked the one about the {famA}s. {offended} was a {famA}, and was sitting by the fire.`,
    `{when} {offended} walked in on the good part. {teller} was telling the one about the {famA}s.`,
    `{when} {teller} did the voices, all of them {famA}s. {offended} did not clap.`,
   `{when} {teller} told it once too often, with {offended} in the room, and it is a story in which the {famA} family does not come out well.`, `The {famA}s would like it told less. {when} {offended} told {teller} so, with a chair.`, `{when} {teller} told the old story about the {famA} family with {offended} in the room.`],
  'ev.custom': [`Out of it came {custom}, {when}.`],
  'ev.schism': [`Believers split over it {when}, {sidea} to one side and {sideb} to the other.`, `{when} {sidea} and {sideb} each took half of the believers, and there was an odd one, who went home.`, `{sidea} said it was one way and {sideb} said it was another, and {when} there were two sets of benches.`],
  'ev.taboo-broken': [
    `{when} {breaker} was caught breaking {custom}.`,
    `{when} {breaker} went against {custom}, and was seen, and was looked at.`,
   `{when} {breaker} broke {custom}.`],
  'ev.feat': [`{hero} did it {when}.`],
  'ev.monument': [
    `{when} there was a stone put up for it, by {raiser}.`,
    `{raiser} had a stone cut {when}, so that nobody could say it had not been.`,
   `{raiser} raised a stone for it {when}.`],
  'ev.feast-blood': [`{when}, at {custom}, {killer} killed {victim}.`, `It was {custom}, {when}, and {killer} killed {victim} with the plates still on the table.`, `{when} {killer} killed {victim} at {custom}, of all days. The pie was not finished.`],
  'ev.family-end': [`With {last}, {when}, there were no more of the {famA} family.`],
  'ev.belief': [`Behind it lay an old story: that {story}.`, `The {famone} side still held it as true that {story}.`],

  'why.trait-wrathful': [
    `{t} had a list, and kept it up to date.`,
    `{t} had been told as a child to count to ten, and had learned to do it very fast.`,
    `There was a dent in the meeting-house door that was called after {t}.`,
    `{t} did not get angry often, only thoroughly.`,
    
    `{t} was slow to speak and quick to everything else.`,
    `When {t} went quiet, people picked up their children.`,
    `{t} had a temper that people used to walk round, like a dog.`, `{t} had once fought a gate, and won.`, `Nobody had ever told {t} to calm down twice.`, `{t} was known to be quick to anger, and slow to come back from it.`], 'why.trait-proud': [`{t} had been owed an apology for some years, and wore it like a hat.`, `{t} had never asked the way, and had once walked round the island because of it.`, 
    `{t} would sooner have gone without a roof than borrow a ladder.`,
    `People had laughed, and {t} had counted how many.`,
    `{t} could carry an insult for years without spilling any.`, `{t} had never said sorry, and was known to be looking for the right occasion.`, `{t} was proud. It has been called other things.`],
  'why.trait-bold': [
    `{t} had never read the end of a warning.`,
   
    `{t} never saw a cliff without looking for the way down it.`,
    `{t} had a way of being halfway through a thing by the time anyone objected.`,
    `{t} did things first and thought about them on the way home.`, `When other people said "somebody should", {t} used to stand up.`, `{t} had never been one to wait and see.`], 'why.trait-greedy': [`{t} had never been known to round down.`, `{t} always asked what a thing had cost, and then who had paid.`, `{t} had never in living memory left the last piece.`, `{t} knew what everything in the village was worth, and who was not looking after it.`, `{t} was a person who counted other people's sheep.`],
  'why.trait-sly': [
    `{t} had a way of not mentioning things and then being surprised.`,
    `{t} was always somewhere else, and always happy to say where.`,
   `{t} never told a lie that could be checked.`, `{t} was thought clever, by people who then checked their pockets.`], 'why.trait-boastful': [`{t} could not walk past an audience.`, `{t} had already chosen the name of the song.`, `{t} had told the story of it several times already, before doing it.`, `{t} had been promising something of the kind for years.`],
  'why.trait-stern': [
    `{t} kept a tidy house and expected the weather to do the same.`,
    `{t} had a rule for most things, and would wait while you remembered it.`,
   
    `{t} had never been late, and never let it go when others were.`,
    `{t} believed that kindness should be kept for people who had earned it, and was still waiting.`, `{t} was strict, and proud of it, and had few visitors.`], 'why.trait-restless': [`{t} looked at the horizon the way other people look at the fire.`, `{t} had moved house four times, to houses next door.`, `{t} had worn a path to the shore and back, and nobody else used it.`, `{t} could never sit through a meal.`], 'why.trait-curious': [`{t} had once got stuck in a barrel, finding out.`, 
    `{t} could not leave a knot alone, or a box, or a remark.`,
    `{t} used to lie awake over how things were done, and get up and see.`,
    `{t} was the sort of person who lifts the lid.`, `{t} had been asking the same question since childhood, and had run out of people to ask.`, `{t} had been asked since childhood to leave things alone.`],
  'why.trait-generous': [
    `{t} had one coat, and it was usually on somebody else.`,
    `{t} gave things away, and then went round to see that they were working.`,
   `{t} could not pass a closed door without wondering who was cold behind it.`, `{t} had always been soft about other people's troubles.`], 'why.trait-pious': [`{t} asked for a sign most mornings, and most mornings took something for one.`, `{t} had an understanding with the sky, and spoke to it by name.`, `{t} did not do anything without a reason from somewhere higher up.`],
  'why.hunger': [
    `Nobody is at their best on one turnip.`,
   
    `There was not much in the pot, and everybody knew what was in everyone else's.`,
    `Hungry people have short arms and long memories.`, `It was a hungry season, and hungry people do sums.`, `There was not much in anyone's pot at the time.`], 'why.poverty': [`You cannot pay with nothing, and nothing was what there was.`, `There had been nothing in that house to pay with but the house.`],
  'why.land-shortage': [
    `There were more sons than fields, and the sons had noticed.`,
   `There is not enough ground to go round, and everyone knows whose turn it is not.`], 'why.crowding': [
    `Three families were sharing a roof that had been built for one, and that one had not got on.`,
    
    `There were more people than chairs, and more chairs than supper.`,
    `The village had been getting on its own nerves for years.`,
    `The village had more mouths than the fields could answer.`],
  'why.cold-years': [
    `It had not been properly warm in years, and the barley knew it.`,
   `The summers had been poor for years.`], 'why.worn-soil': [`The fields had been asked for the same thing too many times.`, `Nothing would grow twice in the same place, and there were no other places.`, `The soil was tired. So was everyone who dug it.`], 'why.foul-water': [`The well had tasted of something since spring, and people had argued about what.`, `The water had been warm and strange that season.`],
  'why.hard-winter': [
    `Nobody had opened a window since the first snow.`,
   `It had been a hard winter, with everyone shut in together breathing the same soup.`], 'why.desire': [`It was love. There was no arguing with it, though several people tried.`, `It was love, or something with the same boots.`], 'why.old-disease': [`It knew the village by now, and which doors stuck.`, `It had been here before. It seemed to remember the way.`],
  'why.unknown': [`If there was a cause, it did not come to the burial.`, `There must have been a beginning to it. The village has looked, and found only the middle.`, `Why it happened is known to at least two people, and they have left the room.`, `The reason is thought to have been small. Those are the ones that get kept.`, `Nobody has said why. Several people have said that they could say.`, 
    `The reason given at the time was goats. Nobody believed it at the time.`,
    `There was a reason. It has been handed down so carefully that nobody has been told it.`,
    `What was behind it, nobody has been able to tell this paper, though many have offered.`,
    `As for the reason, there were three by nightfall and none by morning.`,
    `No one can now say what it was about. The people who could are the ones who are not speaking.`,
  ],

  'chain.before-judgment': [`The thing itself did not take long to tell.`, `It went back to something everyone had seen, or had seen the end of.`, `There were two accounts of it, and they agreed on the main point, which was this.`, `The meeting had been told as follows.`, `It had not come from nowhere.`, 
    `What had been done was this.`,
    `The matter before the meeting was plain enough.`,
    `This is what it was for.`,
    `The village had not gone looking for it.`,
    `Nobody disputes the first part.`,
  ],
  // For good news: a craft, a stone, a feat.
  'chain.before-work': [
    `It had to come from somewhere.`,
    `{nobody} invents a roof on a dry day.`,
    `The village had been given a {push}, and it was not a gentle one.`,
    `There is a bad year at the bottom of most good {ideas}.`,
    `Something had been {pinching}.`,
   `There was a reason for it.`, `It was {need} that did it, mostly.`, `It did not start on that day.`, `Something had come first.`, `There is a page before this one.`, `People do not do such things for nothing.`, `It came out of a bad time, as {useful} things often do.`, `You have to think of what had gone before.`],
  'chain.before': [
    `It goes back further than either of {them} would have liked.`,
    `Somebody always knows the start of a thing, and here it is.`,
    `The first part was so {small} that people missed it.`,
    `There was a {splinter} in it already.`,
    `It had been put away without being {mended}.`,
    `You could have seen it coming from the hill.`,
    `This was not the first page of it.`,
    `Before that, there was this.`,
   
    `It had a beginning, and the beginning was {small}.`,
    `Ask three people and they will start at three places. This is the likeliest.`,
    `There was a history.`,
    `Nobody woke up that morning and thought of it fresh.`,
    `It had roots.`,
    `It did not come from nowhere.`, `The trouble is older than that.`, `Those who had been paying attention were not surprised.`, `To understand it you have to go back a little.`, `There was history between {them}.`, `It had been building.`, `Neighbors date it from earlier.`],
  'chain.before-nature': [
    `It had been one thing after another.`,
    `The year was already leaning.`,
    `Things were not well before that.`,
    `There had been a bad winter in people's faces already.`,
    `Nobody had been sleeping much as it was.`,
    `The old people had been looking at the sky and not saying anything.`,
   
    `It never comes alone.`,
    `People had remarked on the season already.`,
    `The year had been going wrong for some time.`,
    `There had been warnings.`, `It had been a bad run already.`, `The signs were there, for anyone who wanted them.`, `One thing had been leading to another.`],
  'chain.after': [
    `Now it gets longer.`,
    `It rolled on downhill, picking people up.`,
    `One thing knocked over the next.`,
    `Anyone could have stopped it there. Everyone thought somebody else would.`,
    `By then it was going by itself.`,
    `And so to the rest, which takes some telling.`,
    `It was handed on, like a cold.`,
    `After that people stopped asking what next, and watched the lane.`,
    `The next part is known to everybody and told by nobody willingly.`,
    `Then it was somebody else's turn.`,
   
    `It had only begun.`,
    `Nobody slept much after that, and here is why.`,
    `The rest happened in the order you would expect.`,
    `It ran on, the way these things run.`,
    `It was a long time settling.`,
    `After that it went from house to house.`,
    `It did not stop there.`, `That was not the end of it.`, `What followed was quick.`, `Then came the rest.`, `Things did not settle.`, `There was more to come, as there generally is.`, `It might have ended there. It was given the chance.`],
  // When the first thing to come of it was a good one.
  'chain.after-good': [`Some good came of it, later, and by the back door.`, `It did lead to something, and nobody had been expecting anything of the kind.`, `What it left behind was better than it was.`, `{loss} was not all loss.`],
  'chain.after-one': [
    `There is a second half to this, and it is shorter.`,
    `Something was still owing, and it was collected.`,
    `The story has a tail, and somebody trod on it.`,
    `It rested a while, the way a dog does, with one eye open.`,
    `That would have done for most people.`,
    `Then, when it had nearly been put away, it came out again.`,
    `What came next is told more quietly.`,
    `It had not finished with them.`,
    `There was one thing nobody had thought to tidy up.`,
   
    `It did not end quite there.`,
    `There was a price, and it came in later.`,
    `That had one more thing in it.`,
    `People thought that was the end of it, and were nearly right.`,
    `And then there was the rest of it.`,
    `One more thing belongs here.`,
    `One thing came of it.`, `It had a sequel.`, `It was not left at that.`],

  // feuds
  'feud.open.head': [
    `The {famA}s, the {famB}s, and the rest of us in between`,
    `{famA} and {famB}: nobody is winning`,
    `{famA} against {famB}, year {feudyears}`, `The {famA}s and the {famB}s are still at it`, `No peace between {famA} and {famB}`, `{famA} and {famB}: do not seat them together`],
  'feud.over.head': [
    `A {famA} has lent a {famB} a ladder`,
    `{famA} and {famB} have run out of things to break`,
    `No more {famA} against {famB}, for now`,
    `{famA} meets {famB} on the lane, and nothing happens`,
    `Everyone may use the well again`,
   
    `{famA} and {famB} can stop crossing the lane`,
    `Peace, of a sort, for {famA} and {famB}`,
    `The {famA} and {famB} quarrel is over`, `{famA} and {famB} put it down at last`, `{feudspan}, {deaths}, and now a handshake`],
  'feud.lead': [
    `The {famA} and {famB} families have been at feud since {start}. They share a well, a lane and a great-grandmother, and they do not share a good morning.`,
    `It is {feudspan} since a {famA} and a {famB} last sat at the same table on purpose.`,
    `If a {famA} is walking on the lane, a {famB} is walking on the wall. It has been so since {start}.`,
  ],
  // Only for quarrels long enough to be grown up in.
  'feud.lead-over-long': [
    `There are {grandparents} in both houses who were born into it. The {famA}s and the {famB}s have stopped, after {feudspan}, and the old ones keep crossing the lane out of habit, and then crossing back.`,
    `It began in {start}, and {nobody} who was in at the start was alive to see the finish. The {famA} and {famB} feud is over. {feudspan}, all told, and both sides have asked for the time back.`,
   
    `The feud between the {famA} and {famB} families, which began in {start}, is finished. It lasted {feudspan}. Children were born into it and grew up thinking it was weather.`,
    `By the end a {famA} of twenty had never known a time when {famA}s and {famB}s could share a bench. Then they could, after {feudspan}, and nobody knew how to sit.`,
  ],
  'feud.lead-over': [
    `A {famA} and a {famB} were seen carrying the same plank, from opposite ends, in the same direction. That was how people learned it was over. It had gone on for {feudspan}, since {start}.`,
    `There were {feudspan} of it, counting from {start}. The {famA}s are tired and the {famB}s are tired, and each side says the other side looked tired first.`,
    `From {start} to {finish} is {feudspan}, and in that time no {famA} has said a {famB}'s name without a pause before it. The pause has been getting shorter. People agree that it is now just breath.`,
    `The gate between the {famA}s and the {famB}s is open. It had been nailed up for {feudspan}, or a little less. It took two people to get the nails out, one from each side, and they had to talk.`,
   
    `The {famA} and {famB} families are done with their feud. It ran {feudspan} from {start}, and was conducted chiefly at the well.`,
    `It lasted {feudspan}, from {start}. The {famA} and {famB} families have agreed to stop, and have not yet agreed who won.`,
    `The {famA}s and the {famB}s have stopped. It began in {start} and it took {feudspan}, and on the last day of it nobody could find the original spade.`,
    `After {feudspan} of not looking at each other, the {famA} and {famB} families have looked. Several people have said they look older.`,
    
    
    `For {feudspan}, from {start}, no {famA} would take a cup from a {famB}. That is over now, and people are not sure what to do with the lane.`,
  ],
  'feud.toll-long': [
    `{deaths}, over the years, and a whole crop of children who can throw a stone but not catch one.`,
    `It took {deaths}, and it took the good temper of two families, and it is not known where that has gone.`,
   `It has cost {deaths}, and every wedding for a generation.`],
  'feud.toll': [
    `{deaths}: that is the sum of it, and both families have checked it, separately.`,
    `It took {deaths} to get this far, and nobody can point to where this is.`,
    `Put it at {deaths}. There were also windows.`,
    `{deaths}, and a well rope, and a very good dog.`,
   `The count stands at {deaths}. Each family has its own count, and each says it is behind.`, `{deaths} so far, and that is without counting dogs.`, `The price of it was {deaths}, and any number of fences.`, `That is {deaths}, not counting the people who stopped singing.`],
  // After a peace, when it did not last
  'feud.again': [`It did not hold.`, `That was the peace. This is what came of it.`, `The gate was open for a while.`, `Both houses meant it, at the time.`],
  'feud.toll-none': [
    `No one was killed. A good deal of crockery was.`,
    `There were no deaths in it, and both families would like some credit.`,
   `Nobody has died of it. Both sides mention this as if it were an oversight.`],
  'feud.origin': [`Here is the beginning, or the oldest part anyone will admit to.`, `The families agree on the first part, which is short.`, `It is supposed to have begun like this.`, `Ask how it began and you will get two answers. This is the shorter.`],
  'feud.origin-lost': [
    `There was a pig in it, some think. Others think the pig came later.`,
    `Everyone who could have told you is buried, on two different sides of the hill.`,
    `Both sides swear it was a serious matter, and would like to be told what.`,
   
    `Ask how it started and both houses begin talking at once, and then stop.`,
    `Nobody can now say what began it. Both families are clear that it was the other.`, `The cause has been mislaid. The feud has managed without it.`],

  'feud.fights-lost': [`Both houses kept count, and neither will show its working.`, `There are things in it that both families have agreed to forget, and each is waiting for the other to go first.`, `Of what was done in those years, people will say only that it was done, and look at whoever else is in the room.`, `Each house has a list of what the other did. The lists have no item in common.`],

  // public record
  'public.elder-contest.head': [`{elder} is elder. {rival} would like it noted`, `{elder} takes the chair; {rival} takes offense`, `A new elder, over loud objections`],
  'public.elder-contest.lead': [`{elder} became elder {when}, over the objections of {rival}, who objected first from a chair and then from on top of it.`, `{when} the village chose {elder} as elder. {rival} had also chosen, and had chosen {rival}.`],
  'public.elder-contest.more': [`{rivalhere} still speaks at meetings as if the matter were open.`, `They have to pass each other on the lane twice a day. They have each found a different thing to look at.`],
  'public.lost-craft.head': [`{last} is dead, and nobody else knew {craft}`, `The end of {craft}`, `We used to have {craft}`],
  'public.lost-craft.lead': [
    `{last} was the last who knew {craft}. {when} {last} died, and at the burying somebody asked who would do it now, and people looked at one another all the way round.`,
    `The village no longer has {craft}. {last} had offered to teach it for years. People were busy. {when} {last} died.`,
  ],
  'public.lost-craft.more': [`The last of the work is still there, hung in order. People come and take {tool} down, and look at it, and hang it up again.`, `Several people believe they could do it if they had to. So far each attempt has been buried, or eaten with a brave {face}.`, `Several people believe they could do it if they had to. They have asked not to have to.`, `Two people remember half of it each. It is the same half.`, `Everybody can do the first part. {last} used to say that anybody could do the first part.`],
  'public.family-end.head': [
    `The {famA} house is dark`,
    `After {years} years, no {famA}s`,
    `The last {famA}`, `{last} dies, and a name goes with {lasthim}`, `No more {famA}s`],
  'public.family-end.lead': [
    `{last} was the only {famA} left, and used to lay two cups all the same. {last} died {when}. It was {years} years since the first of them walked up the beach.`,
    `{when} the {famA} family came down to {last}, and then {last} died. {years} years are in that house, and most of them have been left in the cupboard.`,
    
    `{last} died {when}, and that was the last of the {famA} family. They had been here {years} years. Someone has shut the gate.`,
    `There were {famA}s in this village for {years} years. {when} there was one, and then there was not. {last} had kept all the cups.`,
  ],
  'public.family-end.more': [
    `They had a way of knocking, two and then one. For a while the children did it on every door.`,
    `The boundary stones on their field are being watched by the people on both sides of it.`,
    `Their dog has been to every house once, and has chosen.`,
    `The best rug went to the meeting house, where it is stood on by people they would not have had in.`,
    `The house stands open. Neighbors go in to look after it, and come out with things.`, `Nobody is left to be offended by the old jokes about them, and so nobody tells them.`],
  'public.turned-away.head': [`{people} came in from the sea, and were sent back`, `A broken boat, and a shut shore`],
  'public.turned-away.lead': [
    `{when} a broken boat came in with {people} in it. The village stood along the shore and would not let them land. {gatekeeper} did most of the talking.`,
  ],
  'public.turned-away.more': [`They asked for water. They were told about {custom}. It was explained to them twice, with gestures, and then they pushed off.`, `A boot was found on the beach the next day, small. It has been put on a post, in case.`],
  'public.fish-gone.head': [`Nothing left in the water at {place}`, `{place} is fished out`],
  'public.fish-gone.lead': [`The nets came up empty at {place} {when}, and have come up empty since. Everybody had said it could not last, and everybody had gone out again the next day.`],
  'public.fish-gone.more': [`A single flounder was landed in the autumn. People came to see it.`],
  'public.woods-bare.head': [`{place} is stumps`, `The last good tree at {place}`],
  'public.woods-bare.lead': [`{place} was cut almost bare by {year}. Each household took only what it needed. There are a good many households.`],
  'public.woods-bare.more': [`You can now see the sea from places where you could not before, and it can see you.`],
  'public.cold-turn.head': [`The summers have gone wrong`, `Cold, and staying cold`],
  'public.cold-turn.lead': [`The summers turned cold {when} and have not turned back. Barley that used to reach the chest reaches the knee. People have begun to remember warmth with some exaggeration.`],
  'public.cold-turn.more': [`There was ice on the bucket at midsummer. It was thin, but it had the nerve to be there.`],
  'public.warm-turn.head': [`Warm years, and nobody trusts them`, `It has been fine for years. We are worried`],
  'public.warm-turn.lead': [`Since {year} the summers have been long and the winters hardly worth the name. There are bees in the lane. The older people sit in the sun and say that it will be paid for.`],
  'public.warm-turn.more': [`Two crops of beans in one year. Nobody has said it is a good thing. They have only said how many beans.`],
  'public.plot.head': [`What is being said about {elder}`, `Is the elder fit to sit? People are asking`],
  'public.plot.lead': [`It is all over the village that {elder}, the elder, {slur}. It has been heard from several people, all of whom heard it.`, `{elder} {slur}, or so it is said at every door but {elder}'s. The elder says it is not worth answering, and has answered it nine times.`],
  'public.plot.more': [`Asked who had told them, people said "everyone". Asked who had told everyone, they went in to see to the soup.`],
  'public.stores-spoiled.head': [`{pest} in the storehouses`, `The winter food is ruined`],
  'public.stores-spoiled.lead': [`{pest} got into the stores {when}. By the time anyone looked there was not much left to be upset about, but people managed.`],
  'public.stores-spoiled.more': [`Three cats have been given the freedom of the village. They took it before it was offered.`],
};
