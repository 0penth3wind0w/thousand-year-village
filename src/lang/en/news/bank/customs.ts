/** Rules, feasts and faiths. Holes: custom, place, food, fig (whom it concerns), act, born (years kept), next. */
import type { Bank } from '../../../../news/types.ts';

export const CUSTOMS: Bank = {
  'rule.shun-place.head': [
    `Go round by the other way: {place} is shut`,
    `{place} is to be left alone`,
    `Not {place}. Anywhere else, but not {place}`,
   `Nobody goes to {place} any more`, `{place} is closed, and will stay closed`],
  'rule.shun-place.keep': [`The way round {place} is longer, and wetter, and is taken by everyone, including those who say it is nonsense.`, `Things dropped near {place} stay dropped. There is a very good basket there, and it can be seen from the path.`, `Nobody has been to {place} in years, they say. The path is oddly clear for that.`, `So nobody goes to {place}. There is no fence. There is a bend in the path where the path thought better of it.`, `{place} is left alone. Children dare one another as far as the last bush, and the last bush is quite worn.`, `Good ground and good water lie idle at {place}, and people who are short of both walk past with their eyes front.`],
  'rule.shun-place.notice': [`{place} remains closed. Goats that stray there are to be considered gone.`, `Nobody is to go to {place}. Whoever has been moving the marker: it is not funny, and you know why.`, `A hat has been seen at {place}. Its owner may wave to it.`, `The path to {place} has been left to the nettles. The nettles are thanked.`, `{place}: no. We are asked every year, and it is no again.`],
  'rule.shun-food.head': [
    `Put down the {food}`,
    `The village will do without {food}`,
    `{food}: thrown back`,
   `No more {food}`, `{food}: off the table`],
  'rule.shun-food.keep': [
    `So nobody here eats {food}. Everybody can describe the taste exactly, and nobody can say how they know.`,
    `Nobody has eaten {food} for so long that nobody can remember who used to like it.`,
   `So the village does not eat {food}. Any that come in with the nets are looked at, and put back, and everyone watches them go.`, `Nobody eats {food}. A smell of it from a neighbor's chimney last winter brought eleven visitors, all of them stern and all of them hungry.`],
  'rule.shun-food.notice': [
    `A pot has been found. It has been washed, but not well enough. Somebody has been eating {food}.`,
    `Children who dare each other to lick {food} are reminded that licking is eating.`,
   `Households are reminded that food is one thing, and {food} another.`, `Whoever is cooking {food} at night should know that smells also travel at night.`],
  'rule.shun-family.head': [
    `Dance with a {figfam}, by all means. Then go home`,
    `The {figfam}s will have to look elsewhere, and there is no elsewhere`,
   `No one marries a {figfam}`, `The {figfam} family dances alone`],
  'rule.shun-family.keep': [
    `So the {figfam}s are not married. They are asked to weddings, and are put by the door, and they bring very good presents.`,
    `Nobody marries a {figfam}. There have been some long friendships.`,
   `So no one marries into the {figfam} family. They are greeted, they are traded with, and at dances they are given a very good view.`, `Mothers mention it early. A {figfam} may be a friend, a neighbor and a fine hand with a boat, and that is where it stops.`],
  'rule.shun-family.notice': [
    `It has been noticed that somebody has been carrying a {figfam}'s basket. It is not a heavy basket.`,
    `Anyone writing poems to a {figfam} is asked to stop leaving them at the well, where people have to read them.`,
   `Young people walking out with a {figfam} are asked to walk back.`, `A reminder about the {figfam} family. They have been sent a copy.`],
  'rule.bar-from-rule.head': [
    `A {figfam} in the elder's chair? No, says the village`,
    `Any elder you like, so long as it is not a {figfam}`,
   `No {figfam} may be elder`, `The {figfam} family is barred from the chair`],
  'rule.bar-from-rule.keep': [
    `The {figfam}s may not be elder. They are asked to arrange the chairs, and they arrange them beautifully, and they have been seen to rest a hand on the big one.`,
    `No {figfam} can be elder here. Every {figfam} child has been told this, and every one of them has asked what for, and has been given a biscuit.`,
   `So no {figfam} may be elder. They speak at meetings, often well, and there is a pause, and then somebody else says it and it is agreed.`],
  'rule.bar-from-rule.notice': [
    `The {figfam} family has asked again. The answer is the same, and so is the tone.`,
    `A {figfam} was seen holding the staff. It had fallen over. It has been explained.`,
   `The elder's chair is for sitting in by persons other than {figfam}s. This includes resting.`,
    `A small {figfam} has told the other children that it will be elder. It has been given an apple, and the facts.`],
  'rule.share-food.head': [
    `Nobody eats alone while a neighbor goes without`,
    `Your larder is ours, and that is the law`,
   `Whoever has food must open the door`, `Every storehouse is everyone's, says the law`],
  'rule.share-food.keep': [
    `So if you have two loaves, one of them is not yours. People have learned to bake an odd number.`,
    `The law is that nobody starves next door to a full shelf. It works well. People have become very good at looking as if they have just eaten.`,
   `So storehouses have no locks. In a bad month people walk in and take a measure and say what they took. In a good month the doors are found to be stiff.`, `Whoever has food must share it. It is the one law here that children enforce.`],
  'rule.share-food.notice': [
    `It is asked whose jar of honey was behind the barrel, under the cloth, inside the other jar.`,
    `Those asking for a share are to knock. Those with a share are to be at home.`,
   `Storehouse doors are to be left on the latch. A heavy chest against the inside is not a latch.`, `Households with more than they need are asked to notice it.`],
  'rule.punish-theft.head': [`A thief is not to be forgiven`, `The law against thieves, and who it has in mind`],
  'rule.punish-theft.keep': [`So whoever takes a thing pays for it twice, and is then watched while leaving.`, `Nothing is locked, and everything is counted.`, `A thief here is a thief for life, and often for some time after it.`, `So a thief is never forgiven here. It has made people honest, or else very quiet.`],
  'rule.punish-theft.notice': [`Borrowed tools not returned by the new moon will be called something else.`, `The law on thieves will be read out on market morning. Those who feel they need not come should come.`],
  'rule.punish-blood.head': [
    `Whoever sheds it pays for it`,
    `An account is kept of blood here, and it is kept open`,
   `Blood must be paid for, says the law`, `The blood law, and where it came from`],
  'rule.punish-blood.keep': [
    `So nobody is killed here for nothing. There is a price, and everyone knows it, and it has made people think, and it has made some of them save up.`,
    `The law says that blood is paid for. It says so in one line. The arguing about it fills a chest.`,
   `So blood must be paid for. The law does not say in what. That has been left to the family, and families have been thorough.`, `Under the blood law, a killing is a debt. It has cut down on killings, and it has made the ones that happen a good deal longer.`],
  'rule.punish-blood.notice': [
    `Reminder: a cut finger is not blood within the meaning of the blood law. We have been through this.`,
   `Knives are to be left on the shelf by the door at meetings. It is the same shelf as last time.`, `The blood law stands. Anyone unsure what counts as blood is asked to stop there.`,
    `Two boys have asked what a nosebleed costs. It depends on whose nose, and they are to stop finding out.`,
    `The blood law is not to be quoted during games.`,
    `It is reported that a man has paid for blood in cheese. It was accepted. Nobody is to take this as a price.`],
  'rule.forgive-debts.head': [`Seven years, and a debt is dead`, `Old debts to be forgotten, by law`],
  'rule.forgive-debts.keep': [`So what is owed is forgiven in the seventh year. Those who lend have learned to lend early in the week and ask by the end of it.`, `After seven years a debt is nobody's. People have been known to hide for the last month of it.`, `So a debt dies after seven years. In the sixth, people who owe grow vague and poorly, and people who are owed bring them soup.`],
  'rule.forgive-debts.notice': [`The tally sticks for the seventh year will be burned on the usual evening. Bring nothing. That is the point.`, `A list of debts about to lapse is on the well. The lenders have read it more slowly than the others.`, `Those with a debt in its seventh year may stop crossing the lane.`, `Debts in their seventh year lapse at midwinter. Lenders seen loitering are asked to loiter with a smile.`],
  'rule.welcome-strangers.head': [`Any stranger from the sea is to be taken in`, `The open door, by law`],
  'rule.welcome-strangers.keep': [`So the door is opened first, and the looking at each other comes after.`, `Whoever the sea brings is let in. The bed is kept aired, and the good blanket is kept somewhere else.`, `So a stranger from the sea is given a bed and a bowl, and three days before the questions start. The record is two.`],
  'rule.welcome-strangers.notice': [`Blankets are wanted for the strangers' bed. They need not match. Neither will the strangers.`, `Anyone washed up after dark should knock at the first lamp. There is soup, and it is hot by the second knock.`, `The strangers' bed has been slept in by somebody who is not a stranger. We know the snore.`, `It is the turn of the north end to keep a dry bed for strangers. It is not a shelf.`],
  'rule.honor.head': [`A feast for {fig}`, `{fig} is honored again, loudly`, `Everyone up for {fig}`,
    `The day of {fig}, and nobody at work`,
    `{fig} has the good chair again`,
    `Another year, another pie for {fig}`],
  'rule.honor.keep': [`On {fig}'s day nobody works and everyone is tired by evening. The dogs look forward to it from about midwinter.`, `{fig} has a day, and the day has a pudding, and the pudding has rules.`, `Every house sends a dish for {fig}'s day, and every house knows which dish came back full.`, `Children born on {fig}'s day are thought lucky, and get one present where others get two.`, `So there is a feast for {fig} every year. There is a speech, which gets longer, and a pie, which does not.`, `Once a year the whole village stops for {fig}. The best chair is left for {fighim}. By evening someone always sits in it, and someone always minds.`, `{fig} is honored with a day of eating. It is said {fighe} would have wanted that. It is also said {fighe} was thin.`],
  'rule.honor.notice': [`The song for {fig} has nine verses. It has been agreed to sing the good ones.`, `Children may stay up for {fig}'s day. Children always have, so now it is allowed.`, `Whoever plays {fig} this year must be able to get out of the barrel.`, `For {fig}'s day: the drum is mended, and the drummer has been spoken to.`, 
    `{fig}'s day falls on the usual day. Those who came the day after last year are asked to count.`,
    `The pot for {fig}'s feast has been lent out, and is wanted back, whatever is in it.`,
    `The words about {fig} will be said by the same person as last year, but shorter.`,
   
    `The best chair is wanted for {fig}'s day. It will be returned with the usual stain.`,
    `Those who cried at {fig}'s feast last year are asked to sit nearer the back.`,
    `The feast for {fig}: bring a dish. If you brought turnips last year, bring something else.`, `Singers are wanted for the feast of {fig}. Those who sang last year have been thanked.`, `Benches for {fig}'s day are to be carried by those who sat longest on them last time.`],
  'rule.remember.head': [`The dead have their day`, `A day a year for those who were lost`],
  'rule.remember.keep': [
    `So the names are said, once a year, by everyone, standing. The young ones gabble. The old ones wait at certain names, and everybody waits with them.`,
    `Once a year the dead are called by name, and for each one somebody answers "here". It is a different person each time. It is hard to listen to.`,
   `So one day a year the dead are named aloud. It used to take a morning. Nobody will be the one to suggest leaving any out.`, `On the day, no fire is lit until all the names are said. Children learn the list by the smell of cold ash.`],
  'rule.remember.notice': [
    `Whoever answers to a name at the reading is to say it loudly. Last year two of them were missed, and it was felt.`,
    `There is a new name on the list this year. The family has asked for it to be said last.`,
   `The names will be read at first light on the day. Corrections to the reader, not during.`, `Bring no dog to the reading of the names. It knew last year.`],
  'rule.keep-peace.head': [
    `One day a year, hands down`,
    `Put away your fists until tomorrow, says the law`,
   `A day when no one may raise a hand`, `The Day of Peace, and the days on each side of it`],
  'rule.keep-peace.keep': [
    `So once a year nobody may strike anybody. It is a quiet day. People stand about with their arms folded and wish each other well through their teeth.`,
    `There is one day when no one may lift a hand to anyone. Old enemies go for a walk on it. They say it is the only day they can hear each other.`,
   `So there is a day each year when no one may raise a hand to a neighbor. It is a tense day, and people look forward to the one after.`, `On the Day of Peace, enemies share a bench. It is a short bench. It was built that way on purpose.`],
  'rule.keep-peace.notice': [`Day of Peace: sticks, tools and opinions may be left at the door, and collected after.`, `Nobody was struck on the last Day of Peace. The meeting thanks both families for the effort, which was visible.`, `For the Day of Peace, those with a quarrel will be seated together, as usual. Swapping places is a quarrel.`, `The Day of Peace is close. Anything that needs saying should be said the day before, as usual.`],
  'rule.offering.head': [`The best of it goes back at {place}`, `What we throw in at {place}`],
  'rule.offering.keep': [
    `So something good is taken to {place} each year and left there. Nobody stays to see who comes for it. Nobody comes back too early the next morning, either.`,
    `{place} is given its share. It gets the first of everything and the best of most things, and it has never said thank you, and nobody expects it to.`,
   `So the best is given back at {place} every year. Good food goes in, or goes down, and people walk home quickly, not looking at each other's baskets.`, `Each year the finest there is gets left at {place}. The gulls of {place} are the size of geese.`],
  'rule.offering.notice': [
    `Baskets left at {place} are to be left full. {place} can count, or so we were brought up to think.`,
    `It is the turn of the lower lane to provide for {place}. The lower lane has been very quiet about it.`,
   `For the giving at {place}, the best is wanted. We can all tell a second-best herring.`, `Whoever took the offering back from {place} last year must have been very hungry, and is asked to be less so.`,
    `Dogs have been seen near {place} after the giving, looking devout. They are to be kept in.`,
    `Would whoever leaves turnips at {place} every year please consider how that looks.`],
  'rule.keep-fire.head': [
    `There must be a light at {place}`,
    `Whose turn is it at {place} tonight? The fire must not go out`,
   `A fire at {place}, every night, for ever`, `The light at {place} is not to go out`],
  'rule.keep-fire.keep': [
    `So there is always someone at {place} with a stick and a blanket, feeding it. If you cannot sleep, that is where you go. There is generally somebody there already.`,
    `The fire at {place} is never let go out. It went out once, for as long as it takes to say so, and the person whose turn it was still gets looked at.`,
   `So a fire burns at {place} all night, every night. It wants a cartload of wood a week, and somebody awake. Boats find their way home by it. That is not given as the reason.`, `Somebody sits up with the fire at {place} each night. More proposals of marriage have been made there than anywhere on the island, and more colds caught.`],
  'rule.keep-fire.notice': [`Those minding the fire at {place} may bring one blanket, one friend and no onions.`, `The fire at {place} needs dry wood. Wet wood has been brought by people who know better.`, `Will the person who sits up with the fire at {place} please stop talking to it. It has been heard to answer.`, `Fire at {place} this week: the {famone} family. Next week: the {famtwo} family, who are asked to bring their own wood this time.`, `Whoever let the fire at {place} burn low on the night of the fog has been forgiven. Do not ask who it was. It was a {famone}.`, `Potatoes are not to be baked in the fire at {place}. It is that sort of fire no longer.`],
  'rule.close-doors.head': [`No one from the sea may land`, `The shore is shut`],
  'rule.close-doors.keep': [`So no one is let in from the sea. A person is kept on the rocks to say so, and it is lonely work.`, `Boats that come too near are met with stones, and then with apologies, and then with more stones.`, `So no one who comes from the sea may land. They are shouted at from the beach. Some of the shouting is directions to other islands, of which we know none.`],
  'rule.close-doors.notice': [`Watchers for the shore are wanted, with strong voices and no soft heart.`, `Boats not known to the watch will be turned back. This includes your brother's, if he has painted it again.`],
  'rule.wash.head': [
    `Show me your hands`,
    `It is the law now: soap`,
   `Wash your hands, says the law`, `Clean hands, by order`],
  'rule.wash.keep': [
    `So everyone washes, before eating and before sitting with the sick. People who forget are not told off. Their hands are simply looked at until they remember.`,
    `Hands are washed here so often that you can tell a stranger by the cuffs. There is a basin at every door, and a towel that everyone uses, and nobody has yet thought about the towel.`,
   `So hands are washed before bread and before the sick. Nobody can say what it does. It is felt to be respectful.`],
  'rule.wash.notice': [
    `The basin has been found with a fish in it. That is not what is meant.`,
    `Visitors who say that they have washed are to be believed, and handed the soap.`,
   `Hands are to be washed before bread. Wiping them on the dog is not washing. It is not good for the dog.`, `The basin at the well is for hands.`],
  'rule.unname.head': [
    `You know who. We are not printing it`,
    `A name has been taken out of use`,
   `There is a name we do not say`, `Someone did something, and we do not say who`],
  'rule.unname.keep': [`So the name has been taken out of the songs, which now have a small hole in them, and everyone breathes there.`, `It is not said. Mothers cough at that point in the story.`, `So the name is not spoken. People say "that one", or look at the floor. No child has been given it since, and three who already had it were called something else by breakfast.`],
  'rule.unname.notice': [
    `Somebody has been humming the tune that goes with the name. Humming counts.`,
    `If you must refer to that person, say "that person", and quickly.`,
    `Two children were given the name by accident. They have been asked to answer to something else.`,
   `A certain name was heard on the lane last week. The person who called it says they were calling a dog. There is no such dog.`],
  'rule.shun-act.head': [
    `From now on, nobody may {act}`,
    `{plainact}? Not here, and not any more`,
    `It is against the law to {act}`,
   `No one may {act}`, `It is forbidden to {act}. Here is why`],
  'rule.shun-act.keep': [`No one may {act}. Visitors are told before they are offered a seat.`, `To {act} is not done here. Asked what would happen, people tell you to go ahead, and move back.`, `Children are taught not to {act} before they are taught to swim.`, `So no one may {act}. It costs nothing to obey, which may be why it has lasted.`, `No one may {act}, and no one does, except by accident, and then they go very white and tell nobody, and by evening it is known.`, `Ask why no one may {act}, and you will be told that no one does. It is felt to be an answer.`, `No one may {act}. It has come up at two weddings, and both of them went on regardless.`, `Nobody here will {act}, not even by themselves, not even to see.`],
  'rule.shun-act.notice': [`A mark has been put on the wall for each time somebody has been seen to {act}. There are two marks. One was the person making the marks.`, `No one may {act}. The rule applies to guests, and to people who say they are only showing how it was done.`, `It has been asked whether the rule that no one may {act} holds indoors. It holds.`, `Someone was caught about to {act}, and says it was only a stretch.`, `Whoever was seen, on washing day, to {act} has until the next one to own up.`, `No one may {act}, and it is no defense to have done it quietly.`, `No one may {act}. It has been a quiet year, and we would like to keep it so.`, `A visitor's child was seen to {act}. The child has been spoken to. The roof has been checked.`, `It is forbidden to {act}. Yes, even you.`],
  'rule.empty-seat.head': [`One place at every table is left empty`, `The night we set a place for nobody`],
  'rule.empty-seat.keep': [`So once a year one place at every table is left empty, with a full bowl. In the morning the bowl is empty too. Dogs are mentioned, but not on the night.`, `There is a night when every house lays one place too many. Families of eight squeeze up. No one has ever suggested leaving it out, and everyone listens for the latch.`],
  'rule.empty-seat.notice': [`On the Night of the Empty Place, the empty place is not for coats.`, `Set one place more than you need this week. If somebody sits in it, move over.`],

  'rule.begins': [
    `{champion} said it once as a joke, {when}, and found that people had stopped laughing and begun to nod. That was the start of {custom}.`,
    `{when} the meeting ran out of other business, and {champion} had been waiting for that. {custom} has been kept since.`,
    `Nobody was against it, exactly. {champion} asked three times {when}, looking round the room, and at the third time it was {custom}.`,
    `{champion} had been doing it alone for a year. {when} the neighbors were asked to join in, and it was easier than explaining. It is called {custom}.`,
    `There was a vote {when}. {champion} counted it. That is how we came by {custom}.`,
    `{champion} came to the meeting {when} with a list of proposals. {custom} was the shortest.`,
    `The rule was {champion}'s idea, and passed {when} because the fire was going out. It is known as {custom}.`,
   
    `It was made a rule {when}, on a wet evening, by people who wanted to go home. {champion} had brought it up. It is called {custom}.`,
    `{champion} asked for {custom} {when}, and got it, and was heard to say afterwards that it was meant to be simpler.`,
    
    `{when} {champion} stood up at the meeting and said it ought to be a rule, and by the end of the evening it was. {custom} dates from that night.`,
    `It had been a habit for years. {when} {champion} asked why it was only a habit, and nobody had an answer ready. So now there is {custom}.`,
    `{custom} was agreed {when}, after {champion} had asked for it at every meeting for longer than people could stand.`,
    `The village made it a rule {when}, at the urging of {champion}, who kept it from then on with great attention to whether others did.`,
  ],
  'rule.begins-feast': [
    `{champion} wanted a day for it, and somebody else wanted a reason to open the barrel. They met {when}, and it became {custom}.`,
    `It was meant to be done once. {when} {champion} asked who had the big pot, and it has never been returned. That is how there came to be {custom}.`,
    `{when} {champion} went from door to door asking what people could bring, and was too polite to say what for until the end. So there is {custom}.`,
   
    `{when} {champion} said, "Then let us do it every year," and nobody could think of a reason not to before the vote. That was {custom}.`,
    `{when} {champion} laid a table in the lane, in the cold, and sat down at it alone. By dark there were forty people, and by the next year there was {custom}.`,
    `People had been marking the day one house at a time. {when} {champion} asked why not all at once, and was put in charge of the benches. So began {custom}.`,
  ],
  'rule.changed-law': [
    `It was once {custom}. {when} it became {next}. Nobody recalls a vote.`,
    `What had been {custom} was read out {when} as {next}. A few people looked up.`,
    `The older people remember {custom}. {when} it turned into {next}, and it is kept just as hard.`,
  ],
  'rule.kept': [
    `{custom} is {born} years old, which makes it older than any chair in the village.`,
    `Somebody worked it out: {born} years of {custom}. Somebody else asked what for, and it was worked out again, more slowly.`,
    `People have been born, married and buried under {custom} for {born} years, and nobody has ever moved to a second reading.`,
    `{custom} began {born} years ago. Before that, people must have done something else with the time.`,
   
    `Nobody living remembers a time before {custom}. It is {born} years old, and has begun to look like weather.`,
    `{born} years on, {custom} is kept in every house, and explained differently in each.`,
    
    `{custom} has been kept for {born} years now. No one alive voted for it.`,
    `That is {born} years of {custom}, through good harvests and bad, and it is not clear that anyone would know how to stop.`,
    `{custom} is {born} years old. It has outlived everyone who objected to it.`,
  ],
  'rule.broken': [
    `{when} {breaker} broke it. People still tell you where they were standing.`,
    `It has not always been obeyed. {breaker} was caught {when}, and said {breakerhe} had forgotten. It was the wrong answer.`,
    `{breaker} broke the rule {when} and was not struck down, and this has been harder on believers than on {breaker}.`,
  ],
  'rule.broken-hungry': [
    `{when} {breaker} broke it, being hungry. It was agreed that this was no excuse, by people who had eaten.`,
    `Hunger got the better of it once: {when} {breaker} went and got food where no one may. The children lived. It is held against them still.`,
  ],
  'rule.ended-forgotten': [`{custom} is no more. It was not abolished. One year nobody did it, and the next year someone asked whether we used to do something about now.`, `After {born} years, {custom} has been let go. The last person to keep it did so alone, felt silly, and went in.`],
  'rule.ended-hunger': [`{custom} did not outlast the hunger. It ended {when}, after {born} years, on a morning when nobody could think of a reason that was as good as breakfast.`, `{custom} ended {when}, after {born} years, when people were too hungry to keep it. They ate first and were sorry afterwards, and then found they were not very sorry.`],
  'rule.ended-pointless': [`{custom} is over, after {born} years. There is nobody left to do it to.`, `{custom} has ended after {born} years, as there is no one left for it to apply to. It has been a great success.`],
  'rule.ended-split': [`After {born} years {custom} came in two {when}, along a line that had been showing for some time.`, `{custom} broke apart {when}, after {born} years. Both halves are keeping it, against each other.`],
  'rule.changed': [`It was once {custom}. {when} it became {next}, with the same benches and much the same pie. Older people still call out the wrong name.`, `The day has changed hands: what used to be {custom} became, {when}, {next}. The speech was altered by crossing out one word.`],

  'faith.begins.head': [
    `One reason for everything, says {prophet}`,
    `{prophet} stood up, and nobody sat down again`,
    `What {prophet} said at the end of three evenings`,
    `{prophet} founds a faith, and most of us have joined it`, `Now it is a religion`, `{prophet} explains everything, and the village kneels`],
  'faith.begins': [
    `It started with {prophet} asking, {when}, why the village did what it did. People gave a different reason for each thing. {prophet} said there was only one, and by the end of the winter there was {custom}.`,
    `{when} {prophet} told the old story to the end, and then did not sit down, but went on, and said what it was for. That was the first evening of {custom}. There have been a good many since.`,
    
    `{when} {prophet} gathered up the old rules and feasts, the ones people had been keeping separately and somewhat out of order, and said they were all one thing. It is called {custom}. People went home feeling they had known it all along.`,
    `{prophet} stood up {when} and explained that everything the village did, it did for one reason. It took three evenings. At the end of it there was {custom}, and {prophet} was asked to sit in the good chair.`,
  ],
  'faith.keeps': [`{keeper} has charge of {custom}, and of the lamp, and of who sits where.`, 
    `{keeper} looks after {custom} these days, and has the only bell, though it has no tongue.`,
    `Questions about {custom} go to {keeper}. Answers have been known to take a week.`,
    
    `{custom} has a keeper now, {keeper}, who is brought eggs, and problems.`,
    `{keeper} keeps {custom}, and can be asked about it at any hour, and will answer at most of them.`,
  ],
  'faith.parts': [`Every old habit has been given a meaning, and some have been given two.`, `Customs that had never met before now find they are related.`, `There was a rule for that already, it turns out. There was a rule for most things.`, `The old rules have all been gathered in under it.`, `Everything that used to be merely done is now done for a reason.`, `It has taken in the customs that were lying about.`],
  'faith.schism.head': [
    `The word that split a bench`,
    `Same faith, two doors`,
    `Two camps, one faith, and a broken bench`, `Believers divide: {sidea} on one side, {sideb} on the other`, `{sideahere} and {sidebhere} cannot both be right, they agree`],
  // When these pages have already told of one split in the same faith
  'faith.schism-again.head': [`The benches have been moved again`, `{custom} divides once more, and has run out of doors`, `{sideahere} says left, {sidebhere} says right, and the roof belongs to nobody`, `This time it is {sidea} and {sideb}`, `Another split, about as wide as the last`],
  'faith.schism-again': [
    `{custom} has divided before, and people thought they had got it out of the way. {when} {sidea} and {sideb} found a word that nobody had fought over yet.`,
    `The last quarrel was hardly swept up. {when} {sidea} began the story and {sideb} finished it, differently, over the top of {sidea}. {custom} has two sets of benches again, and one of them is borrowed.`,
    `{sideahere} leads one side now, and {sidebhere} the other. {custom} has been here before, and the old chalk line was still on the floor. It only had to be gone over.`],
  'faith.schism': [`Two people now lead {custom}, which is one more than the benches allow. {sideahere} speaks first and {sidebhere} speaks louder. {when} they stopped pretending that this was an arrangement.`, 
    `{custom} has split. {sidea} told the story one way and {sideb} told it another, and the difference is about as wide as a finger. People have stopped lending each other ladders over it.`,
    `{when} {sidea} and {sideb} fell out over how the story goes, in the middle of telling it. Those behind {sidea} now sit to the left, and those behind {sideb} to the right. The bench was nobody's fault.`,
  ],
  'faith.schism.more': [`Children have been moved from one side to the other in the middle of a song.`, `It was put to a vote. Each side held its own, and each side won.`, `Married couples have been seen parting at the door and meeting again at the gate, not speaking until the hill.`, 
    `Both sides agree on nearly everything. It is this, they say, that makes it impossible.`,
    `Families have divided at the table. In one house the salt has not been passed since spring.`,
  ],
  'faith.end.head': [`{custom} has no one left to keep it`, `The last believer locks up`],
  'feast-blood.head': [`{killer} kills {victim} at the feast`, `Murder between the pie and the speech`, `{victim} killed at table, in front of everyone`],
  'feast-blood': [`{custom} had got as far as the second dish when {killer} killed {victim}. The person with the ladle stood there holding it for some time.`, `The lamps were lit for {custom}, and {killer} sat down next to {victim}, which people remarked on as a kindness. It was not.`, 
    `It was {custom}, and everyone was there. {killer} got up as if to pass a dish, and killed {victim}. For a moment people thought it was part of it.`,
    `{killer} killed {victim} {when}, during {custom}, before the whole village and after the pie. The speech had been about forgiveness.`,
  ],
  'feast-blood.more': [`Nobody knew whether to finish. In the end somebody covered the food, and that was the finish.`, `The children had been told to watch closely, as it was their first.`, `The feast has been held {each} year since. That bench is brought out with the others, and it fills last.`, `The food was not thrown away. People have admitted this to each other in private.`],
};
