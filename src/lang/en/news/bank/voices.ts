/** The paper itself: names, mottoes, prices, kickers, and how each voice opens and ends a story. */
import type { Bank } from '../../../../news/types.ts';

export const VOICES: Bank = {
  'paper.name@plain': [`The {village} Notice`, `The {village} Post`, `The Landing Board`, `The {village} Plain Dealer`, `Word from {village}`],
  'paper.name@pious': [`The Witness of {faith}`, `The {village} Lantern of {faith}`, `The Keeper's Hour`, `{faith}: A Reading`],
  'paper.name@fearful': [`The {village} Warning`, `The Careful Neighbor`, `The Night Watch`, `The {village} Lookout`],
  'paper.name@legal': [`The {village} Rule and Record`, `The Standing Order`, `The {village} Register`, `The Fair Copy`],
  'paper.name@festive': [`The {village} Long Table`, `The Feast-Day Post`, `The {village} Gala`, `The Second Helping`],
  'paper.name@mourning': [`The {village} Remembrancer`, `The Empty Chair`, `The Roll of Names`, `The {village} Evening Bell`],
  'paper.name@feuding': [`The {village} Impartial`, `The Other Side`, `The {village} Fence`, `The Fair and Even`],
  'paper.name@hungry': [`The {village} Crust`, `The Thin Sheet`, `The Half Loaf`, `The {village} Scrape`],

  'paper.motto@plain': [`What happened, and to whom`, `All the news that got as far as the well`, `Read it, then light the stove with it`, `Printed when there is something to say`],
  'paper.motto@pious': [`It was told to us, and we are telling you`, `Blessed are those who read to the end`, `So it was, so it is, so mind yourselves`],
  'paper.motto@fearful': [`You were warned`, `Read with the door shut`, `It is probably nothing`, `Look behind you, then read on`],
  'paper.motto@legal': [`Having been read, this is deemed to be known`, `To be kept flat and not used for fish`, `Any person may object, in the order given`],
  'paper.motto@festive': [`Bring a dish`, `Good news first, and more of it`, `There is always room for one more on the bench`],
  'paper.motto@mourning': [`Lest we lay one place too few`, `We say the names`, `Gone from the table, not from the page`],
  'paper.motto@feuding': [`Both sides of the story, starting with ours`, `Fair to all, including them`, `We take no side but the right one`],
  'paper.motto@hungry': [`Do not eat this paper`, `Short, on account of supper`, `Half the size, twice the worry`],

  'paper.price@plain': [`Price: one egg`, `Price: two herring, or a good reason`, `Price: an egg, or news of equal weight`],
  'paper.price@pious': [`Price: an offering`, `Free to believers. Others, two eggs`, `Price: what your heart tells you, and not less than an egg`],
  'paper.price@fearful': [`Price: one egg, left on the step. Do not knock`, `Price: an egg, passed through the gap`],
  'paper.price@legal': [`Price: one egg (1), whole`, `Price: one egg, as fixed by the meeting`],
  'paper.price@festive': [`Price: a slice of whatever you are having`, `Price: one egg, or a song`],
  'paper.price@mourning': [`Price: a candle end`, `Price: a name for the list`],
  'paper.price@feuding': [`Price: one egg. To certain families, three`, `Price: an egg. We know whose hens are whose`],
  'paper.price@hungry': [`Price: none. No one has one`, `Price: anything you can chew`],

  'kicker': [`From the village`, `This hundred years`, `Of note`],
  'kicker@pious': [`As it is told`, `For the faithful`, `A reading`], 'kicker@fearful': [`Take care`, `A warning`, `Mind yourselves`], 'kicker@legal': [`For the record`, `In the matter of`, `Entered and noted`],
  'kicker@festive': [`Talk of the table`, `Pass it along`, `Heard over supper`], 'kicker@mourning': [`We remember`, `In memory`, `Not forgotten`], 'kicker@feuding': [`The facts, for once`, `Judge for yourselves`, `Both sides`], 'kicker@hungry': [`While there is ink`, `In short`, `Before supper`],
  'kicker.lead': [`The chief matter`, `What everyone is talking about`],

  // the last line of a story
  'close.blood': [
    `The place has been dug over and planted with beans. They have come up, and nobody has picked them.`,
    `At the next meeting two chairs were empty, and people took care not to look at either.`,
    `One of the families has asked for a different day at the washing stones. It has been given it, without a word.`,
    `Everybody has gone through what they were doing at the time. Everybody was doing very little.`,
    `The stone by the gate has been turned over, and the clean side is up.`,
    `They have taken down the hook where a certain coat hung. The mark of the hook is still there.`,
    `People lower their voices there, though there is nobody left to hear.`,
   
    `The dog still goes to the wrong house.`,
    `Two people have offered to talk to both families. They have been thanked, from inside.`,
    `Their boat is up on the shingle. Nobody has offered to buy it.`,
    `It took one minute, and it will be a long time over.`,
    `Someone has washed the step. It did not need washing.`,
    
    `The path between the two houses has grown over. Someone has been seen looking at it with a scythe, and going home.`,
    `The village has gone back to its work, and to looking up whenever a door shuts.`,
    `The {bfam} side of the lane keeps its shutters closed on that date. The {afam} side keeps them closed the day before.`,
    `Nobody has asked for it to be forgotten. Nobody has offered.`,
    `There are children in both houses now who are the same age, and have been told not to be friends, and know each other's knock.`,
  ],
  'close.fire': [
    `The rain came two days later, and was thanked, sourly.`,
    `Buckets are now kept full on every step, and have mosquitoes in them.`,
    `The smoke went up straight, people say. They all remember that it went up straight.`,
    `There is a black square on the ground there. Children walk along its edge with their arms out.`,
    `Everyone on that lane now goes round at night touching each lamp, to be sure.`,
  ],
  'close.love': [
    `People have stopped calling at the house. They walk past it slowly instead.`,
    `Somebody has moved a chair into the back room.`,
    `There is always a light on in that house now, and it is never in the same window.`,
    `Everyone is very sorry, and would like to hear it again from the beginning.`,
    `The three of them were all at the harvest supper. It was a quick supper.`,
  ],
  'close.crime': [
    `A new latch has been bought by nearly everyone.`,
    `The dog was asked, and wagged at both of them.`,
    `The matter is closed, except at mealtimes.`, `It is a small thing, people say, each time they bring it up.`, `The latch on {b}'s door is new. It is the best-made thing in the house.`, `That is all that is known. A good deal more is being said.`],
  'close.disaster': [
    `A list was made. It was put somewhere safe, and nobody has looked for it.`,
    `There are gardens with nobody in them, doing rather well.`,
    `People say good morning more carefully now, as if it might be used up.`,
    `The bench outside the meeting house has been sawn shorter.`,
    `For a while everyone was polite. That has passed, and it was a relief.`,
    `Work began again on the fourth day. It was the same work, and there were fewer hands to complain about it.`,
    `Somebody laughed out loud last week, and looked round, and nobody minded.`,
    `There is a smell that brings it back. Nobody will say which smell, so as not to spoil it for the rest.`,
   
    `There were too many coats, afterwards, and everyone was cold, and nobody took one.`,
    `New bread was made on the third day. People cried at the smell of it.`,
    `The bell was not rung. Everyone knew.`,
    `They have stopped setting out the extra bowls, mostly.`,
    `Children play at it now. They have been left to.`,
    
    `The dead have been counted and the living have been counted, and the village has got up and gone to work, there being nothing else for it.`,
    `It is not talked about much. It is stepped around, like a chair in the dark.`,
    `Every family has moved up one on the bench.`,
    `Somebody sang at the work this spring, forgot, and stopped. Then someone else took up the tune.`,
    `If it comes again, people say, they will know what to do. They are asked what, and say that they will know.`,
  ],
  'close.legend': [
    `It has a place in it where everyone breathes in. This paper cannot print that.`,
    `There used to be another verse. The person who had it did not pass it on, out of spite.`,
    `It is not told on boats.`,
    `If a dog barks during it, you begin again from the start.`,
    `People ask whether it is true, and then ask for it again, and it is the second thing they mean.`,
    `It is told differently to people who are about to marry.`,
   
    `Ask for it in the wrong house and you will get the other ending.`,
    `The good teller is getting old. Somebody has been sent to sit next to the good teller, and nod, and remember.`,
    `It is best heard with your back to a wall.`,
    `Children go to look at the place in a group, and come back in a hurry.`,
    
    `That is how it is told. You will hear it again before the year is out, from someone looking straight at you.`,
    `The youngest child in the room always asks what happened next. We did, says whoever is telling it. We happened next.`,
    `It is told with the lamp down and the door barred, and with one hand on the nearest child.`,
    `Visitors are told it on their first night. Those who are still here in the morning are told the rest.`,
    `People who have heard it a hundred times still move their lips along with the end.`,
  ],
  'close.kindness': [
    `Nobody has made a speech. {ahere} has made it clear that nobody is to.`,
    `Bread has been turning up at {ahere}'s house. Nobody will say from where, though it is always the same bread.`,
    `{ahere}'s door still sticks. Four people have offered to see to it.`, `Nothing has come of it. It is mentioned here so that it has been mentioned.`, `It cannot be repaid, which is a nuisance to everyone, and has made {bhere} a better neighbor than {bhe} meant to be.`],
  'close.custom-feast': [
    `It will be kept again this year. The benches have already been counted.`,
    `There is already an argument about who brings the pie.`,
    `It ends when the last lamp goes out. Somebody always brings a second lamp.`,
  ],
  'close.custom': [
    `It would be easy to stop. It has been easy to stop for years.`,
    `Two people have the job of remembering how it goes, in case one of them is wrong.`,
    `Nobody enjoys it. Everybody goes early to get a good place.`,
    `There was a year when it was done badly, and that year is blamed for the next one.`,
    `The children play at it in the lane, and are much stricter.`,
    `A shorter form has been suggested, by the young. They will be old by the time it is agreed.`,
   
    `The oldest people do it best, and the youngest do it with their fingers crossed.`,
    `There is a wrong way to do it, and strangers always find it.`,
    `Nobody has ever been seen making anybody do it.`,
    `People from other places would laugh. There are no people from other places.`,
    `Anyone who thinks it foolish is free to say so, and to be the one who finds out.`, `Whether it does any good cannot be known, as nobody is prepared to stop and see.`, `So it goes on, and holds up a good deal that is leaning on it.`],
  'close.faith-end': [
    `The benches have gone to three different houses, where they do not match.`,
    `Nothing has happened to anyone because of it. People are giving it a little longer.`,
    `The door was left open, in case. It has swelled, and now it does not shut.`,
  ],
  'close.faith': [
    `The second reading was better attended than the first, as it was raining.`,
    `Those who joined early have begun to mention how early.`,
    `People have been seen being kind to one another, and then looking round to see if it was noticed.`,
    `Everyone is welcome. It is noticed who is not there.`, `It has not stopped a single storm. But people meet each other's eyes now when one comes.`, `There is talk of a roof for it.`],
  'close.craft': [
    `There is one by the door in every house now, and children trip on {handy}.`,
    `Someone has taken {tool} into a shed to make it better, and has shut the door.`,
    `Nobody clapped. They just started doing it, which {ahere} says is better, and says a little often.`,
    `People talk of the days before it as if they had been brave.`,
    `{a}'s hands were never still, people say. They say it now as if they had not used to say it as a complaint.`, `What was a wonder is now a chore, and is left to the young.`, `It is used every day, and nobody thinks of {a}, except to say that it could be better.`],
  'close.feud': [
    `The children of both houses have a game about it. In the game somebody wins.`,
    `Both houses have begun saving their best cups for afterwards. Neither has said after what.`,
    `You can hear each family's dinner bell from the other's table.`,
    `The well has two buckets now.`, `This paper will report the peace, if it is told in time.`, `The next wedding in the village is being planned by someone with a very large map of the benches.`],
  'close.politics': [
    `Everyone agreed on the way home. They had not agreed in the room.`,
    `There will be a meeting about it. There is always a meeting about it.`,
    `The staff has a new dent, and no one will say from what.`,
    `It is a hard chair, and people will do a great deal to sit in it.`,
    `The chair has been re-pegged. It is hoped that this will be the last time.`, `The meeting then went on to the matter of goats.`, `Things will be better now, people say. They have a face they keep for saying it.`],
  'close.wonder': [
    `Those who saw it have begun to disagree about the color.`,
    `It has been entered in this paper under wonders, for want of a page headed "please stop".`,
    `People have been counting things since, in case one is missing.`,
    `Nothing has come of it so far. People have not stopped waiting.`, `It is over now. The sky, and the sea, and everyone else, are behaving as if nothing had been seen.`, `What it meant will be known in time, says everyone, and each of them has a date in mind.`],
  'close.sea': [
    `There is always somebody on the beach at that hour now, not looking for anything.`,
    `The tide went out and came in as usual, which some people took badly.`,
    `The sea has made no comment.`, `When the wind drops at dusk, and there is that stillness, somebody always goes to the door.`, `A lamp was hung out. It is still hung out. The reason has worn off, but the hook is there.`],
  'close.feat-died': [
    `There is talk of doing it again, by people who did not know {a}.`,
    `It is agreed that nobody could have stopped {ahim}. It is also agreed that nobody tried.`,
    `Several children have had to be brought in from the same place since.`,
    `It was very nearly a good story. It is told as one, up to a point.`,
  ],
  'close.feat': [
    `There is talk of doing it again, by people who did not do it.`,
    `{ahere} does not like to be asked about it, and is disappointed when nobody does.`,
    `The place where it began has been marked with a stick. The stick has been moved.`,
    `It proved nothing. It is told all the time.`, `There are now two kinds of people here: those who saw it and those who are tired of hearing about it.`],
  'close.family': [
    `The name is still on the gate. Nobody has liked to take it down, and nobody has liked to paint it.`,
    `Their well rope has been taken in by the next house, until somebody asks for it.`,
    `At the next count there was one line fewer, and the clerk left a gap.`,
    `There is a kind of soup that only they could make. Everyone has tried, and everyone has stopped.`,
    `A village is a list of names, and it does not stay the same length.`, `There is one more door now to walk past quickly, and one fewer to knock on.`],
  'close.land': [`People have been told to use less, and have told each other.`, `Next year will be better. It is always next year that will be better, and one year it was.`],

  'close.any@pious': [
    `It was read out twice, the second time for those at the back, who had heard it.`,
    `There is a lesson in it. The lesson is on the third evening, and people are asked to bring a blanket.`,
    `Some have asked for proof. They have been given a candle.`,
    `It was foretold, says the person who foretells things, and who was asked why nobody was told.`,
    `Hands were held. One or two were held longer than needed.`,
    `It is not for this paper to say why. It is for the keeper, who is out.`,
    `There was a silence, and then somebody's stomach, and then a longer silence.`,
    `What is meant by it will be plain in time. Time has been asked to hurry.`,
    `Those who came to scoff stayed for the soup, and it was a long soup.`,
    `The old words were said. Somebody has pointed out that they were the wrong old words.`,
   
    `There is a verse for this. It is not a comfortable one.`,
    `Heads were bowed, and some of them were asleep.`,
    `What is asked of us is not always explained to us.`,
    `A candle has been lit. It has been asked to do a good deal.`,
    `We do not say it was a sign. We say that it was noticed.`,
    `Those who were not at the evening reading will want to have been.`,
    `It will be spoken of on the next holy day, at length.`,
    `Let those who doubt it stand outside for a night, and then say so.`, `It is all of a piece, if you know how to look. We are told how to look on the second evening.`, `Give thanks, and shut the gate.`, `It was meant. It is only a question of by whom, and how much more there is to come.`],
  'close.any@fearful': [
    `Somebody has been leaving the gate open. Nobody will say it was them, and that is worse.`,
    `There are fewer dogs barking at night than there were. Think about that, or do not.`,
    `Count your children. Then count them again, and see that it is the same children.`,
   
    `Bring the children in before dark. That is not new advice.`,
    `The door was looked at twice last night. It was shut both times.`,
    `Bar the door tonight. Bar it the way you did last night, and then once more.`, `It is probably over.`, `Readers may think themselves safe. So, this paper would point out, did everyone in this story.`, `If you hear anything, do not go and look. Send your brother.`],
  'close.any@legal': [
    `This entry replaces the last entry, which is still to be obeyed.`,
    `The matter is closed, and may be reopened on payment of one hen.`,
    `Silence at the reading was taken for agreement. There was some coughing, which was taken for more.`,
   
    `It has been entered. Entries may be inspected on dry days.`,
    `Three witnesses have put a mark to this. One of them can write.`,
    `The above has been read aloud three times and is therefore so.`, `Objections may be brought to the meeting, in order of age, holding the stick.`, `So entered. The next matter is hens.`, `This is the full account. Any other account is an addition.`],
  'close.any@festive': [
    `A toast was proposed to it, and another to whoever proposed the first.`,
    `The fiddle has been mended since, and people are sorry.`,
    `Those who can remember the end of the evening are asked to tell the others.`,
   
    `There will be singing about it by the autumn, and most of the words will rhyme.`,
    `It is a story for the second jug.`,
    `There was dancing after. There generally is.`, `It will make a good song when somebody has found a rhyme for it.`, `And with that someone fetched the second barrel.`, `Everybody ate too much. It is what they would have wanted, whoever they were.`],
  'close.any@mourning': [
    `A coat still hangs by a door that is not its owner's, because nobody can decide whose it is now.`,
    `Somebody still calls two names at supper, and one person comes.`,
    `The bread was cut in the usual number of pieces. Nobody mentioned it.`,
   
    `The shutters on the lane are half closed.`,
    `There is a chair for them. There are a good many chairs.`,
    `We say the names. It takes a little longer every year.`, `The lamp is lit for them tonight. Yours may be too.`, `They were here, and they had cold hands and opinions, and now it is quiet at that end of the table.`, `If you have someone to be short with this evening, this paper asks you to wait until tomorrow.`],
  'close.any@feuding': [
    `Both families were asked to check this account. It was returned in two halves.`,
    `A copy has been left on a certain step, with a stone on it.`,
    `There are two sides to it, and a great many people standing on this one.`,
   
    `This paper takes no side, and has had both its windows broken.`,
    `Bring this page home folded inward.`,
    `One family will not like this account. That family knows its name.`, `This paper takes no side, and would like that side to remember it.`, `Those who tell it differently should be asked where their grandfather was standing.`, `Readers will draw their own conclusions. There is only one.`],
  'close.any@hungry': [
    `There was going to be a longer ending. It was on the back of the page we boiled.`,
    `Please return the pot this was discussed over.`,
    `A crumb was found in the fold of the last number. It has not been claimed, and it is gone.`,
   
    `There is soup at noon, for those who bring something to put in it.`,
    `The ink is made of soot. We are not yet eating the soot.`,
    `More could be said. It would use up strength.`, `The writer has gone to see about a turnip.`, `It would have been a bigger story in a year with bread in it.`, `Nobody got up when it was read out. Nobody gets up for much, before noon.`],
  'close.any@plain': [
    `Somebody has already offered this paper a different version, for an egg.`,
    `The path has been swept since, by nobody in particular.`,
    `Those who were there have gone back to talking about fish.`,
    `It was mentioned at supper in every house, and in most of them someone was told to eat.`,
    `The meeting took note. The meeting takes a lot of notes.`,
    `That was the week. The rest of it was onions.`,
    `If any of this is wrong, the person who knows better has had all year to say so.`,
    `The tide came in, and people moved their boats, and that was the end of the talk for one day.`,
    `There were eggs for sale the same morning, and they sold.`,
    `More was said than is printed here. It was mostly the same thing.`,
    `A child has asked the only good question about it, and has been sent out to play.`,
    `It has been told to this paper four ways. This is the one they have in common.`,
    `The hens were let out late that day. That is all anyone will admit to.`,
    `By the end of the week it had stopped being news and begun being an example.`,
   
    `We will say if we hear more.`,
    `The lamp was put out at the usual time.`,
    `This is written down so that nobody has to be asked again.`,
    `So far as this paper knows, that is all of it.`,
    `There was washing out on the lane by noon.`,
    `Nothing else happened that day, and it was plenty.`,
    `People went home, and some of them talked, and some of them did not.`,
    `That is what is known. If more is known, it will be put here.`, `The goats still had to be milked in the morning, and were.`, `It rained the next day, and people talked about that.`, `Anyone with more to add can find this paper at the well.`],

  // links to earlier issues
  'link.same': [
    `The number for year {oldyear} has it as "{oldhead}". Somebody has written on ours in the margin, and then crossed it out.`,
    `It has been in these pages before, in year {oldyear}: "{oldhead}". People said then that it would blow over.`,
    `Turn up year {oldyear} and you will find "{oldhead}", if the mice have left it.`,
    `"{oldhead}", said this paper in year {oldyear}. That editor is dead, and cannot be asked.`,
    `There is a year {oldyear} copy under the short leg of the meeting table. It says "{oldhead}". The table will have to be lifted.`,
    `A reader has sent back the year {oldyear} number, with "{oldhead}" underlined, and no note.`,
    `Compare "{oldhead}", year {oldyear}. Or do not. Comparing has caused trouble in some houses.`,
    `Top of the sheet, year {oldyear}: "{oldhead}". It cost an egg then, too.`,
   
    `Your great-grandmother may have read about it in year {oldyear}, under "{oldhead}".`,
    `This paper gave it as "{oldhead}" in year {oldyear}. The page is stuck to a shelf in the meeting house, and can be read there with your head on one side.`,
    `In year {oldyear} the headline was "{oldhead}". The editor has looked it up, and has nothing to add, and has added it.`,
    `See also year {oldyear}, "{oldhead}". See also your own grandmother.`,
    
    `Readers have met this before. It stood in the year {oldyear} number under the words "{oldhead}".`,
    `This paper last took it up in year {oldyear}. Anyone who has kept that number will find it under "{oldhead}".`,
    `It was news in year {oldyear}, when this paper headed it "{oldhead}". It is something more than news now.`,
    `Those who line their shelves with old papers may have it there already: "{oldhead}", year {oldyear}.`,
  ],
  'link.promised': [
    `When this paper last mentioned it, in year {oldyear}, it was under things not yet settled. It is settling.`,
    
    `This paper said in year {oldyear} that the matter was not settled. It was right, for once.`,
    `It was on our list of things not yet settled in year {oldyear}. It can stay there.`,
    `Readers were told in year {oldyear} to watch this. Those who did have been rewarded.`,
  ],
  'link.families': [
    `The {linkfam}s had the top of the sheet in year {oldyear}, with "{oldhead}". One of them has kept it folded in a boot.`,
    `See the {linkfam}s, year {oldyear}: "{oldhead}". They have asked this paper to stop bringing it up.`,
    `Nobody in this village forgets a {linkfam}. In year {oldyear} there was "{oldhead}".`,
    `It was a {linkfam} in year {oldyear}, too: "{oldhead}". There are other families. They are quieter.`,
    `Say {linkfam} to an old person and they will say year {oldyear}, and "{oldhead}", and then ask you to sit down.`,
   
    `Those who keep cuttings about the {linkfam}s can add this to "{oldhead}", year {oldyear}.`,
    `This page has room for the {linkfam}s every hundred years or so. The last time it was "{oldhead}", in year {oldyear}.`,
    
    `The last time the {linkfam}s were on this page was year {oldyear}, for "{oldhead}". They have kept the page.`,
    `The {linkfam}s have been here before: "{oldhead}", year {oldyear}.`,
    
    `The {linkfam} name is not new to this page. In year {oldyear} it stood under "{oldhead}".`,
    `Older readers will remember the {linkfam} family from the year {oldyear} number, and "{oldhead}".`,
    `It is not the first time this paper has had to write the name {linkfam}. See "{oldhead}", year {oldyear}.`,
  ],

  // more than one version going round
  'rival.who': [
    `{ra}, says {r}, {rage}, and puts down the spoon to say it.`,
    `Some of the children's rhymes have {ra} in them instead, and children are hard to correct.`,
    `{r}, {rage}, was brought up to say {ra}, and has been asked to stop, and has not.`,
    `You may hear that it was {ra}. You will hear it from behind a hand.`,
    `There is one bench at the meeting where it was always {ra}. It is best to sit on another.`,
    `If you say {a} to {r}, {rage}, you will be told {ra}, and then shown the door, and then called back for your hat.`,
   
    `On the north side of the lane the name in the story is {ra}, and it has been carved on something, so there it stays.`,
    `{r}, {rage}, gets as far as the name and says {ra}, and then the evening is over.`,
    `There is a second name for it. {ra}, say some, and they say it as if the rest of us should be ashamed.`,
    `Ask on the wrong doorstep and it was {ra}.`,
    
    `It is told otherwise at some hearths. There they say it was {ra}, and there they will not be argued with.`,
    `{r}, {rage}, tells it with {ra} in the part, and tells it to anyone who stops walking.`,
    `Not everyone says {a}. A few houses say {ra}. This has ended two dinners that we know of.`,
  ],
  'rival.swap': [
    `{r}, {rage}, has it that {ra} struck first and last, and that it was {a} they carried home. {r} will show you the place, and it is the same place.`,
    `There are houses where {ra} did it and {a} had it done to {ahim}. The rest is the same, down to the weather.`,
   
    `At some hearths it is told the other way round: it was {ra} who did it, and {a} who was buried. Both houses tend the grave.`,
    `{r}, {rage}, says people have it backwards, and that it was {ra}. Asked which of the two is in the ground, {r} said both, by now.`,
  ],
  // When the story has not said how many there were
  'rival.count-bare': [
    `How many people there were is another matter. Here they say {n}. {r}, {rage}, says {rpeople}.`,
    `As for how many people there were, most make it {n}, and some houses make it {rpeople}, and nobody has offered to fetch a list.`,
    `How many people it was has not been settled. It is {n}, or it is {rpeople}, depending on which side of the lane you ask.`,
    `Ask how many people there were, and you will be told {n}. Ask further along and it is {rpeople}.`,
  ],
  'rival.count': [
    `{r}, {rage}, holds up fingers for it, and gets to {rpeople}, and holds them up again to make sure.`,
    `It is {rpeople} in the song. The song needed the rhyme.`,
    `There is a house where they say {rpeople}, and set the table by it.`,
    `{rpeople}, says {r}, {rage}, who was not there, and says that this is why it can be trusted.`,
    `The marks on the boat-shed wall come to {rpeople}, if the long one is a mark.`,
    `Ask again tomorrow and it may be {rpeople}.`,
    `Older people make it {rpeople}. Older people were told so by people older still.`,
   
    `Some houses say {rpeople}. They also say it was raining.`,
    `It was {rpeople}, according to {r}, {rage}, who had it from someone who had it wrong or right.`,
    `On the other side of the lane the number is {rpeople}, and has been for as long as anyone there can count.`,
    `{rpeople}, say some. Nobody has offered to dig.`,
    
    `{r}, {rage}, says it was {rpeople}, and has offered to name them.`,
    `Some say {rpeople}. The number depends on the house, and somewhat on the hour.`,
  ],
  'rival.act': [
    `It is not told so everywhere. {r}, {rage}, has it that {rstory}, and has it at some length.`,
    `Then there are those who say that {rstory}. They are in the minority, and enjoy it.`,
    `Go two doors down and you will hear that {rstory}. Go three and they will tell you not to listen to two.`,
    `{r}, {rage}, learned it another way, and it was that {rstory}.`,
   
    `In {r}'s house it goes differently: that {rstory}. The two versions have been introduced and did not get on.`,
    `{r}, {rage}, will have none of this, and says that {rstory}.`,
    `There is another way of telling it, in which {rstory}. It is told mostly by people named {rfam}.`,
  ],
  'rival.because': [
    `{r}, {rage}, agrees with all of it but the name. {r} says {rf}, and has an uncle who said it too.`,
    `Ask who brought it on us, and in some houses it is {rf}. It is as well to know which house you are in.`,
   
    `Who was at the bottom of it is a sore point. {r}, {rage}, says {rf}.`,
    `Some houses give the name of {rf} instead. They give it quietly, and then look at the door.`,
  ],
  'rival.moral': [
    `{r}, {rage}, was taught that the point of the story is this: {rmoral}. It has made {r} difficult to have to supper.`,
    `There are people who hear the same story and come away sure that {rmoral}. They tend to sit together.`,
   
    `{r}, {rage}, draws another lesson from it entirely: {rmoral}.`,
    `Everyone agrees on what happened, and nobody on what to do about it. {r}, for one, holds that {rmoral}.`,
  ],
  'rival.plain': [
    `There are people with no poetry in them, and they say only that {rstory}.`,
    `{r}, {rage}, has cut it down to this: that {rstory}. {r} is not asked to tell it at weddings.`,
    `Without the trimmings it is said that {rstory}. The trimmings are what people come for.`,
   
    `In some houses it is told plainly, that {rstory}, and people there say that is quite enough.`,
    
    `{r}, {rage}, tells a shorter version, that {rstory}. People wait politely for the rest of it.`,
  ],
  'editor.kin': [
    `The {edfam}s have seen this page before it was printed. They asked for one word to be changed, and it was not changed, and supper was quiet.`,
    `There is a {edfam} in this story and a {edfam} writing it. They are not speaking.`,
    `Bear in mind who holds the pen. It is a {edfam}.`,
   
    `The editor is a {edfam}. The editor's mother is also a {edfam}, and has read this first.`,
    `Readers will have noticed that the editor is a {edfam}. So have the {edfam}s.`,
    `This was set down by a {edfam}, as fairly as a {edfam} could.`,
    
    `The editor of this paper is a {edfam}, and mentions it so that nobody else has to.`,
    `The editor, being a {edfam}, left the room while this was written, and came back to correct it.`,
  ],
};
