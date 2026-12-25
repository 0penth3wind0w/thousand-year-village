/**
 * What the village sees when it looks at each object. The modern name never appears.
 * `short` is a plain description, used after "it is". `look` tells of the day it was found, `woke` of the
 * times it did something. Each reading has headlines for a fresh find, headlines for later, and what people hold about it.
 */
import type { ObjectWords } from './shape.ts';

export const FIRST: Record<string, ObjectWords> = {
  umbrella: {
    short: [`a folded black thing with a hook at one end and a spike at the other`, `eight thin bones with black skin stretched between them`],
    look: [
      `It was long, black and folded, with a hook where a hand would go. {a} pushed at it in the wrong place and it opened all at once. Several people sat down.`,
      `It was a stick wearing a black skirt. Pulled one way it was a stick. Pushed the other way it took up the whole doorway.`,
      `At first it was only a black stick with a bent handle. Then somebody touched the catch, and there was a sound like a sail, and it was as wide as a table.`,
    ],
    woke: [`It opened by itself {when}, indoors, and put out a lamp.`, `{when} the wind got under it and it left with {p}'s hat, and came back without.`, `It has opened when nobody asked it to. {p} was nearest, and did not sit there again.`],
    quotes: [
      `"I held it up in the rain and stayed dry," said {q}, {qage}. "I didn't care for it. You don't know what you owe."`,
      `"It has bones," said {q}, {qage}. "I counted them. Then I counted mine."`,
      `"You close it and it sighs," said {q}, {qage}. "I know how it feels."`,
      `"My hen likes it," said {q}, {qage}. "I trust my hen."`,
    ],
    r: {
      wing: { fresh: [`{a} finds a wing and no bird`, `One wing, black, found at {place}`], old: [`Still no sign of the other wing`, `The bird has not come back for it`], tell: [
        `It is a wing. That much was settled at once, because it folds like one and it is the color of night. What has not been settled is where the bird is, how it is managing, and whether it is cross.`,
        `People hold that the {name} came off a bird so large that nobody has noticed it. On dark nights with no stars, they say, that is what you are looking at.`] },
      house: { fresh: [`House found at {place}, sleeps nobody, stands one`, `{a} finds the smallest house in the world`], old: [`The house with room for one`, `A roof, a pole and no neighbors`], tell: [
        `It is a house for one person. It has a roof and a post, and whoever lives in it has to hold it up, which people here say is true of all houses.`,
        `The {name} has no walls, no floor and no door, and it is still thought better made than some. Couples have tried it. One of them always gets wet.`] },
      mouth: { fresh: [`{a} finds something that bites`, `A black mouth at {place}, now shut`], old: [`Keep it closed, say those who remember it open`, `The mouth that eats from the inside`], tell: [
        `It is a mouth. It opens wide, it has ribs where the teeth should be, and it closes on fingers. People who have been under it say they could hear the rain being chewed.`,
        `Nobody opens the {name} under a roof. It is held that a mouth opened indoors starts on the family.`] },
      flower: { fresh: [`{a} brings home a flower that hates sunshine`, `Black flower, found folded at {place}`], old: [`It opens for rain and for nothing else`, `The flower with one petal and one mood`], tell: [
        `It is a flower, and a sulky one. All the others open for the sun. This one stays shut until the weather is terrible, and then it is the only thing on the island that looks pleased.`,
        `The {name} has no smell, no seed and no interest in bees. Gardeners speak of it with respect. They say it is the only plant that has ever kept anyone dry.`] },
    },
  },
  mirror: {
    short: [`a hand's breadth of hard water with a handle on it`, `a flat bright thing with somebody in it`],
    look: [
      `It was flat, cold and brighter than it had any right to be. {a} looked into it, and somebody looked out. Both of them dropped it, by {a}'s account, at the same moment.`,
      `It had a handle, like a spoon, and a round face, like a pan, and a person in it, like nothing else. The person was not pleased to be found.`,
      `{a} picked it up and saw the sky in it, where there should have been the back of a hand. Then a face leaned in from the side, and it needed a wash.`,
    ],
    quotes: [
      `"She's older than she was last year," said {q}, {qage}, "and I don't think she's looking after herself."`,
      `"He moved when I moved," said {q}, {qage}. "I tried to catch him out. He's very quick."`,
      `"There's a tooth missing on the wrong side," said {q}, {qage}. "Otherwise it's a good likeness of my brother."`,
      `"I told it a joke," said {q}, {qage}. "It laughed exactly when I did, and I had only just thought of it."`,
    ],
    r: {
      aunt: { fresh: [`{a} finds an aunt at {place}`, `A dead relation, in good light`], old: [`She is still looking out`, `The aunt who comes to the window`], tell: [
        `It is an aunt. Everyone who looks into the {name} sees a face with the family nose, who seems to know them and says nothing. This is how aunts were, older people say, once they had died and you had their full attention.`,
        `The dead are in there, one at a time, and they come to look when they are looked for. They appear to be well. They all seem slightly surprised.`] },
      village: { fresh: [`Village found at {place}, very close and quite small`, `{a} meets a neighbor from the other side`], old: [`The people on the other side are still left-handed`, `Relations with the other village remain good`], tell: [
        `It is a window, and behind it is a village just like this one, where everybody is left-handed. They keep the same hours. They come to the window when we do, and they have the manners to wave back.`,
        `Nothing has ever been bought from the village in the {name}, though we have held things up to show them, and they, always at the same moment, have held up things of their own.`] },
      thief: { fresh: [`It has {a}'s face, and will not say why`, `Something at {place} is taking faces`], old: [`It still has everyone who ever looked`, `Count your features after looking`], tell: [
        `It takes a face. It gives it back at once, but the wrong way around, and people who have looked too long into the {name} say that they have never felt quite level since.`,
        `It is said that every face the {name} has taken is still in there, behind the newest one, waiting for it to move. Nobody yawns in front of it. A yawn is an open door.`] },
      water: { fresh: [`{a} finds a pond that does not spill`, `Water at {place}, with a handle`], old: [`The driest pond on the island`, `A pond you can hang on a nail`], tell: [
        `It is a piece of pond. It has been held upside down and shaken, and it stays where it is, which is more than can be said of any other water here. Nobody has got a fish out of it. Several people have seen it look as if it might have one.`,
        `The {name} is still on the stormiest day, and it is agreed that whoever froze it knew their business. It cannot be drunk. People with sore tongues will tell you so.`] },
    },
  },
  clock: {
    short: [`a round metal thing with two ears, a white face and something walking about inside`, `a fat little drum that ticks`],
    look: [
      `It was round, with two metal ears and a white face, and on the face were two thin black legs that moved whenever nobody was looking. It was ticking. {a} put it down and it went on ticking. {a} went home, and could still hear it.`,
      `It had a face with no eyes and twelve marks around the edge, like a mouth that goes all the way around. Something inside it was walking and not getting anywhere.`,
      `{a} thought it was a pot with the lid stuck. Then it screamed. It screamed until it was tired, and after that it only muttered.`,
    ],
    woke: [`It went off {when} during a burial. {p} said the dead person smiled.`, `{when} it shouted for as long as it takes to drop a full bucket. {p} could confirm the bucket.`, `It shouted {when}, well before dawn, and the whole lane was out of bed and ready for something. Nothing came. {p} did not forgive it.`],
    quotes: [
      `"It's always in a hurry and it never leaves," said {q}, {qage}. "I had a husband like that."`,
      `"I slept in the same room as it once," said {q}, {qage}. "I wouldn't say slept."`,
      `"It counts," said {q}, {qage}. "I've asked it to do it more quietly."`,
      `"I put my ear on it," said {q}, {qage}, "and then I put my ear on my {wife}, to compare."`,
    ],
    r: {
      heart: { fresh: [`{a} finds a heart, still going`, `It beats, and it belongs to nobody at {place}`], old: [`Whose heart it was is still not known`, `The heart nobody has come to claim`], tell: [
        `It is a heart. Put an ear to it and there is no doubt. It belonged to somebody who was always late, people say, and who ran, and who must be managing without it somewhere in a chair.`,
        `The {name} beats faster than a person's and slower than a hen's. From this it has been worked out that its owner was about the size of a goat, and anxious.`] },
      elder: { fresh: [`Very small elder found at {place}`, `{a} finds someone to shout at us in the morning`], old: [`The smallest elder has shouted again`, `It says one thing a day, loudly`], tell: [
        `It is an elder. It has a round face, it thinks before it speaks, and then it shouts one thing and will not be drawn on what it meant. People find that they get up and do something. It hardly matters what.`,
        `Real elders have had mixed feelings about the {name}. It takes no gifts, it has no nephews, and nobody has ever talked it out of anything.`] },
      counter: { fresh: [`{a} finds something that is counting`, `It has started, and it will not say from what`], old: [`It is still counting, or it has finished`, `How many are left? Do not ask`], tell: [
        `It is counting. It does not say what. The older people think days and the younger ones think people, and both have tried to work out from the sound whether it is going up or down.`,
        `Nobody asks the {name} how many are left. Somebody did once, it is said, and it stopped for the length of a breath, as if it were checking.`] },
      cricket: { fresh: [`{a} catches the loudest cricket ever heard`, `Round cricket found at {place}, in good voice`], old: [`The cricket that sings in winter`, `A cricket with a face and no hop`], tell: [
        `It is a cricket. It does not hop, because both its legs are on its face, and it sings all winter, when the others have the decency to stop. Children have tried it with grass.`,
        `The {name} is thought to be the last of the big crickets, or the first. It eats nothing. If its back is scratched in the right place it is good for another day.`] },
    },
  },
  shoe: {
    short: [`a small boat with a tongue in it and string through its sides`, `something laced and hollow, closed at one end, that smells of a stranger`],
    look: [
      `It was hollow, rounded at one end, and laced up the front as if to keep something in. It had a tongue. The bottom was covered in small careful patterns where nobody would ever see them.`,
      `It was made for a foot, {a} said, but there was only one, and it was the left, and {place} was empty in every direction.`,
      `It was softer than wood and harder than a hat. There were eyes all down both sides of it with a string through them, which struck everyone as unkind.`,
    ],
    quotes: [
      `"I tried it on," said {q}, {qage}. "Somebody had been there before me."`,
      `"It's the left," said {q}, {qage}. "I've thought about that more than I've thought about my {children}."`,
      `"You'd come back for it, wouldn't you?" said {q}, {qage}. "I would. Even if it was a long way."`,
      `"It listens," said {q}, {qage}. "My {husband} only waits."`,
    ],
    r: {
      guest: { fresh: [`Guest arrives at {place}, in part`, `{a} finds somebody's foot, without the somebody`], old: [`We are still expecting the rest of the guest`, `One foot in the door, all this time`], tell: [
        `Somebody is on the way. The {name} came first, as a chief's drum comes before the chief, and the rest will follow when it can. How far a person gets on the other foot is a thing people here work out on long evenings.`,
        `The village holds that a guest who has sent a foot ahead must be treated as having arrived. A place is kept. The foot has never complained, and it has never finished its soup.`] },
      boat: { fresh: [`{a} finds a boat, crew missing`, `Boat found at {place}, too small for anyone we know`], old: [`The boat that has never been to sea`, `Its crew was the size of rats, and tidy`], tell: [
        `It is a boat, and well made. It floats, it has ropes on both sides, and the bow is turned up against the weather. It must have carried somebody the size of a rat, who had very good tools.`,
        `Boat builders have gone over the {name} with a string and a candle. They like the bow. They cannot account for the tongue.`] },
      step: { fresh: [`One footstep found at {place}, and no second`, `{a} finds where somebody has begun to walk`], old: [`Nobody knows where the second step will fall`, `The step that was taken before we came`], tell: [
        `It is a footstep. It has come loose from the person who was making it, and that person is still walking and has only one more. Nobody likes to think about where the next one goes.`,
        `The {name} is never put down pointing at a house. It was once, people say, and in the morning it was pointing at the next house, and the people in the first had gone very quiet.`] },
      tongue: { fresh: [`{a} brings home an animal that is mostly tongue`, `Found at {place}: a good listener`], old: [`It has heard everything and repeated none of it`, `The best listener in the village cannot walk`], tell: [
        `It is an animal, or it was. It is nearly all tongue and it has never been known to use it. People have told the {name} things they have not told each other, and it keeps the same open expression throughout.`,
        `It neither eats nor strays. It has been left alone with crying children, with grandmothers, and once with a man who had just sold the wrong goat, and all of them came out better.`] },
    },
  },
  globe: {
    short: [`a ball of clear ice that does not melt, with a tiny house inside it`, `a round window with a village shut up in it`],
    look: [
      `It was a ball, clear as spring water and heavy as a loaf. There was a house in it no bigger than a tooth. When {a} picked it up, it began to snow in there, and nowhere else.`,
      `{a} took it for a lump of ice and waited for it to melt. By evening it had not, and somebody had noticed the roof, and the tiny tree, and that the snow never got any deeper.`,
      `Inside it was winter. Outside it was not. {a} shook it to see whether anyone would come out of the little house, and nobody did, though it looked as if a lamp was lit.`,
    ],
    woke: [`{when} it snowed inside with nobody touching it. {p} had been stamping about, but said that this was not the same.`, `It snowed in there {when}, all by itself. {p} went outside to check, and it was a fine day.`],
    quotes: [
      `"I knocked," said {q}, {qage}. "You would, wouldn't you? With a light on."`,
      `"Their roof is in better order than ours," said {q}, {qage}.`,
      `"I shook it when I was small," said {q}, {qage}. "I think about them."`,
      `"It never settles for long," said {q}, {qage}. "Somebody always has to touch it."`,
    ],
    r: {
      winter: { fresh: [`{a} finds a winter with the lid on`, `Snow at {place}, all of it indoors`], old: [`The winter that was caught and kept`, `It is still the first day of snow in there`], tell: [
        `Somebody caught a winter and closed the lid. It was a good one, too, the first soft day, before the wood runs low. If the {name} ever breaks, the village will have that winter back all at once, and it has been in there a long time.`,
        `People come to look at the {name} in high summer and go home cooler. It is set down gently. Nobody wants to be the one who lets it out.`] },
      held: { fresh: [`{a} finds a village, and it looks like ours`, `Somebody has been holding this village`], old: [`If you can see them, who can see us?`, `Our houses, seen from outside`], tell: [
        `It is this village. The house is one of ours, seen from a long way up, and the snow comes when somebody out there is careless. This explains a good deal about our winters. It also means that somebody is holding us now.`,
        `Since the {name} was understood, nobody here shakes anything that has people in it: a boat, a cradle, a ladder. The big hands may be looking, and they learn by example.`] },
      eye: { fresh: [`{a} brings home the eye of a very cold fish`, `An eye found at {place}, with weather in it`], old: [`The fish that saw snow, and its eye`, `It has not blinked yet`], tell: [
        `It is an eye. The fish it came from lived so far down that it had seen the place where snow is kept, and it never got the sight out of its eye. That is what you see in the {name}: the last thing it looked at.`,
        `The house inside is only small because it was far away. Fishers understand this at once. Everybody else has to have it explained, and then wishes they had not asked how far.`] },
      weather: { fresh: [`{a} finds a machine for making small weather`, `Snow made to order, in very small amounts`], old: [`It makes snow, but only for itself`, `The weather in there is not our weather`], tell: [
        `It makes weather. It makes only one sort, and only on the inside, and it has to be shaken. A great deal of thought has gone into how to turn it around so that the weather comes out.`,
        `The {name} is asked about snow every autumn. It has always said yes. In a village this far north, that is a very good record.`] },
    },
  },
  duck: {
    short: [`a fat yellow bird with no feathers and a hole underneath`, `a smooth yellow bird, hollow, with an orange mouth`],
    look: [
      `It was yellow, fat and smooth, with painted eyes and no feathers at all. {a} squeezed it and it said one word. {a} apologized, and never explained why.`,
      `It was a bird, or somebody's idea of one: bright yellow, hollow, with its beak shut and its eyes wide open. It looked as if it was having a nice time, and had been for years.`,
      `It had an orange mouth, no feet, and an expression of great calm. Pushed under the water, it came up again. {a} pushed it under eleven more times.`,
    ],
    woke: [`It spoke {when}, when {p} sat on it. It said what it always says.`, `{when} it was heard from under a blanket. {p} said nobody was near it but {p}.`, `It squeaked {when} in the middle of a promise of marriage. {p} took it as a yes.`],
    quotes: [
      `"I held it under for as long as I could," said {q}, {qage}. "It wasn't even angry."`,
      `"It knows," said {q}, {qage}. "Look at its face. It has always known."`,
      `"I've had worse company in a boat," said {q}, {qage}. "I've been worse company in a boat."`,
      `"You can't stay cross in the same room as it," said {q}, {qage}. "I've had to leave the room."`,
    ],
    r: {
      unsinkable: { fresh: [`{a} meets a very small god at {place}`, `It will not sink. We have tried`], old: [`It has still never gone under`, `The god who bobs`], tell: [
        `It is a god of the sea, though not a large one. Everything else that goes into the water here goes down sooner or later. The {name} comes up smiling. A people who fish for a living did not need it explained twice.`,
        `The sea has never once kept the {name}. It has had boats, nets, cousins and a whole jetty, but it gives that back every time, and always the right way up.`] },
      smile: { fresh: [`{a} finds a yellow bird that has seen something`, `It squeaked, and then it would not go on`], old: [`It knows, and it is not telling`, `What did the yellow bird see?`], tell: [
        `It saw something. It has the look of someone who was in the room at the time. Press it and it starts to tell, and gets as far as one squeak, and thinks better of it.`,
        `People do not laugh near water with the {name} about. It remembers who laughed. It is always smiling, and nobody has ever found out what at.`] },
      chick: { fresh: [`{a} takes in a chick with no mother`, `Chick found at {place}, bright yellow, eats nothing`], old: [`It has decided not to grow up`, `The oldest chick in the world is doing well`], tell: [
        `It is a chick. It ought to have turned into something by now. The village has concluded that it was perfectly happy on the first day and saw no reason to go on, and there are mornings when everybody sees its point.`,
        `Hens have been put next to the {name}. Some sat down on it. One brought it a worm, and was seen to wait, and then to eat the worm herself, looking the other way.`] },
      float: { fresh: [`{a} finds the best net marker anyone has seen`, `It floats, it is yellow, and it squeaks`], old: [`The marker that never loses a net`, `Still the brightest thing in the bay`], tell: [
        `It is for marking nets. It floats, it can be seen from the cliff, and in fog you can step on it. Somebody thought all that out. Why they also gave it eyes is put down to long winters.`,
        `Fishers have tried to make another {name} out of wood, cork and a pig's bladder. The wood sank, the cork faded, and nobody will say what happened with the bladder.`] },
    },
  },
  glasses: {
    short: [`two small round windows joined at the nose, with an arm on each side`, `two drops of clear ice held together with wire`],
    look: [
      `It was two round windows, no bigger than eggs, with a bridge between them and a thin arm folded on each side. It sat on {a}'s face as though it had been expected there. {a} screamed, and then said that the tree had leaves.`,
      `It weighed nothing. It had two eyes and no face, and two arms and no hands. When {a} held it up, the whole of {place} bent.`,
      `It was all wire and clearness. Near things looked large through it and far things looked drunk. {a} walked into a wall while explaining this.`,
    ],
    quotes: [
      `"I saw a bee's knees," said {q}, {qage}. "I haven't been the same with bees."`,
      `"My {wife} put it on and looked at me for some time," said {q}, {qage}. "Then she took it off again."`,
      `"Everything has an edge," said {q}, {qage}. "I'd always thought that was just the way people talked."`,
      `"It pinches," said {q}, {qage}. "I suppose being wise would."`,
    ],
    r: {
      spare: { fresh: [`{a} finds a second pair of eyes`, `Eyes, found folded at {place}`], old: [`The eyes that anyone may borrow`, `One pair of eyes among the whole village`], tell: [
        `They are eyes, spare ones, for when the first pair is tired. They work best on old people. The young put them on and fall over, which is taken to show that they still have plenty left in their own.`,
        `Nobody asks what happened to the person the {name} belonged to. It is felt that anyone careful enough to pack a second pair of eyes would not have lost them on purpose.`] },
      stare: { fresh: [`{a} finds something that only looks`, `It was looking at {place} when it was found`], old: [`It is still looking`, `Turn it to the wall at night`], tell: [
        `Somebody took a face apart and threw most of it away. What is left is the looking. There are no lids on it. It has watched every single thing that ever happened in front of it, and it has never been known to look surprised.`,
        `The {name} is kept facing a wall. When it faced a bed, people say, the person in the bed dreamed of being read.`] },
      judge: { fresh: [`{a} finds what wisdom is made of: wire`, `Any nose will do, it turns out`], old: [`Right is whoever has it on`, `It makes the nose wise, and the rest follows`], tell: [
        `It makes people wise. The change is plain to see. Put the {name} on a fool and the fool goes quiet, holds the head up very straight, and looks at you over the top. Then the fool says "Hm." Nobody argues with it.`,
        `The village has seen the {name} on three elders and a goat. All four were listened to with more attention than before. It was the goat that people asked back.`] },
      ponds: { fresh: [`{a} finds two ponds that start fires`, `Water that burns, from {place}`], old: [`Two ponds, one hot temper`, `They say do not leave it on dry grass`], tell: [
        `It is a pair of ponds. They are the smallest ever measured, they stand on legs, and on a bright day they can set fire to grass. How water does this has been discussed until people had to be sent home.`,
        `The sun, it is held, likes to look at itself, and ponds this small make it squint. The {name} is what a squint can do. One haystack has been lost to the idea.`] },
    },
  },
  whistle: {
    short: [`a silver snail with a dry pea in its belly`, `a bright metal thing the size of a thumb, with a slot in its back`],
    look: [
      `It was the size of a thumb and the shape of a snail, and it was silver all over. Something rattled in it. {a} blew the dirt out of one end, and every dog at that end of the island sat down.`,
      `{a} thought it was a shell until it was blown. The sound went straight through the wood, out over the water and, by all accounts, through a good many heads.`,
      `It was a little metal belly with a pea in it. There was a mouth at one end. {a} did what anyone would do with a mouth, and three goats fell off a rock.`,
    ],
    woke: [`It was blown {when}, and the whole village stopped where it stood. {p} was on a ladder at the time.`, `{when} somebody blew it after dark. {p} said it was the wind. The wind did not own up.`, `It sounded {when}, and four boats came home that had not been called. {p} had only been cleaning it.`],
    quotes: [
      `"I stopped," said {q}, {qage}. "I hadn't done anything. I stopped anyway, and I felt guilty until Thursday."`,
      `"There's a pea in it," said {q}, {qage}. "It can't get out. That's why it shouts."`,
      `"You can't blow it softly," said {q}, {qage}. "We've all tried. It isn't built for it."`,
      `"My dog looks at me differently since," said {q}, {qage}. "As if I'd been keeping it from him."`,
    ],
    r: {
      bird: { fresh: [`{a} finds a voice, and nothing attached to it`, `A bird's voice, picked up at {place}`], old: [`The bird is gone and the voice is not`, `It still sings, if you do the breathing`], tell: [
        `It is the voice of a bird. The bird had finished with it, or had been finished with, and somebody kept the voice, as you might keep a good spoon. It needs a person to do the breathing. Otherwise it is all there.`,
        `Real birds have been asked, in the sense that the {name} was blown at them. They left. Most people feel this means that they recognized it.`] },
      storm: { fresh: [`{a} finds the thing that calls storms`, `It was blown once at {place}. Once was enough`], old: [`Do not blow it. We have only just mended the roofs`, `The storms know where we live`], tell: [
        `Storms are large and stupid and have to be told where to go. The {name} tells them. It was blown on a calm day by somebody who wanted to see, and by the end of the week, people say, there was a boat in a tree.`,
        `Nobody here blows into anything that has not asked for it. Children are kept from grass stalks. A man with a cold is watched.`] },
      judge: { fresh: [`{a} finds a judge that fits in a pocket`, `Stop, it said, and {place} stopped`], old: [`It has never explained a single decision`, `Everyone stops, and nobody knows why`], tell: [
        `It is a judge. It gives one opinion, very loudly, and at once everybody stops and looks at the person next to them. Nobody has ever found out what the offense was. There has usually been one.`,
        `Games are fairer since the {name}. When it sounds, somebody must have done something, so somebody owns up, and the game goes on without them.`] },
      come: { fresh: [`{a} finds a way to call goats, and gets everyone`, `Goats came from three hills`], old: [`Blow it once for goats, twice for children`, `It still brings the goats in`], tell: [
        `It means "come here." Goats understood it the first time. Children took a day longer, and husbands are still being worked on.`,
        `The {name} can be heard from one end of the island to the other, which has done away with the excuse that somebody did not hear. People have had to go back to older excuses.`] },
    },
  },
  lens: {
    short: [`a round clear stone in a ring, with a handle`, `a fat drop of clear water that somebody framed`],
    look: [
      `It was a clear round stone, thicker in the middle, held in a ring with a handle to it. {a} looked at an ant through it, and then for some time looked at nothing.`,
      `{a}'s thumb was enormous in it. Everything was. A crumb was a boulder. {a} put it down in the sun to think, and the sleeve it was lying on caught fire.`,
      `It looked like a drop of water that had been told to stay. {a} could see every hair on a bee through it, and said that the bee could see {a}.`,
    ],
    woke: [`{when} it lay in the sun by mistake, and burned a hole through a letter, a table and {p}'s good mood.`, `It set fire to something {when}, on a cloudless day, with nobody near it. {p} put it out with soup.`],
    quotes: [
      `"I looked at my own hand," said {q}, {qage}. "I wouldn't. It's mostly holes."`,
      `"There's more of everything than they told us," said {q}, {qage}.`,
      `"I apologized to the ant," said {q}, {qage}. "I hadn't realized."`,
      `"It made my dinner look like plenty," said {q}, {qage}. "I ate it quickly, before anyone moved the thing."`,
    ],
    r: {
      thumb: { fresh: [`{a} finds the place where the sun presses`, `The sun has been leaning on {place}`], old: [`The sun still puts its weight there`, `Keep it covered, say those with burned thatch`], tell: [
        `The sun has a thumb. Mostly it keeps it to itself. Where the {name} is held up to the light, the thumb comes down, very small and very hot, and leaves its mark on whatever was in the way.`,
        `It is kept covered. That is good sense, and it is also manners. Nobody likes to be made to point.`] },
      large: { fresh: [`{a} finds something that makes ants worse`, `The ants at {place} have been getting ideas`], old: [`Do not let it near an ant`, `So far they have always gone back to their proper size`], tell: [
        `It makes things grow. An ant under the {name} is as big as a mouse, with elbows. Take it away and the ant goes back, or seems to. Not everyone is satisfied that it goes back all the way.`,
        `Nobody may show it an ant. The reasoning is that one day somebody will be called away in the middle.`] },
      torch: { fresh: [`{a} finds a torch that eats sunshine`, `Fire from {place}, and no spark needed`], old: [`The torch that will not work at night`, `It lights every fire but its own`], tell: [
        `It is a torch. It is cold to hold, it needs no oil, and it works only when there is already plenty of light. Clever people have pointed out that this is the wrong way around. Practical people have lit their pipes with it.`,
        `Houses used to carry embers to each other in a pot. With the {name} they only need a clear noon and a little dry moss. In a wet year they go back to the pot, and say that the torch is resting.`] },
      door: { fresh: [`{a} finds a door into the country of the ants`, `There is a door at {place}, and it is very small`], old: [`We can see in. We cannot go in`, `The ants have a road, a bridge and a grudge`], tell: [
        `It is a door. Look through it and there are forests of moss, and boulders of salt, and long lines of people in black armor, all carrying something. They look busy. They have never once looked up.`,
        `Three times the village has sent a gift to the ants through the {name}: a crumb, a crumb and a larger crumb. Each was taken in without a word. This is felt to be the start of something.`] },
    },
  },
  musicbox: {
    short: [`a small box that sings one song when the lid is lifted`, `a box with a comb of iron teeth in it, and a song`],
    look: [
      `It was a plain little box. {a} lifted the lid, and it sang. It sang a short song in a high clear voice, slower and slower, and stopped one note before the end.`,
      `There was a metal comb in it, and a drum with pimples, and no room at all for anybody to be singing. {a} closed the lid on it, and it stopped at once, as people do when you come in.`,
      `{a} was hoping for food. There was a song in it. {a} listened to it four times, and then carried it home very level, as if it might spill.`,
    ],
    woke: [`It sang {when} with the lid shut. {p} hummed the last note for it, to make it stop.`, `{when} it was heard in the night, two or three notes and no more. {p} got up and did not go back to bed.`, `It sang all the way through {when}, for the first time in years, and {p} had to be brought a chair.`],
    quotes: [
      `"It's a lovely song," said {q}, {qage}. "I'd pay to have it taken out of my head."`,
      `"It never does the last note," said {q}, {qage}. "Forty years I've been waiting."`,
      `"I looked inside for them," said {q}, {qage}. "I think they hide."`,
      `"We danced to it," said {q}, {qage}. "It's too short. By the time you've found somebody you're bowing to them."`,
    ],
    r: {
      choir: { fresh: [`{a} finds a choir in a box`, `Very small people heard singing at {place}`], old: [`They still know only the one song`, `The choir that will not come out`], tell: [
        `There is a choir in it. They are very small and there must be about eighteen of them, from the sound. They know one song. It is believed they were practicing it when the lid came down, and that nobody has told them they can go home.`,
        `The choir always stops one note early. The village hums that note for them. It has been done at every singing for so long that strangers hear the gap and think it is ours.`] },
      same: { fresh: [`Something at {place} is trying to remember`, `{a} opens a box, and it starts again from the beginning`], old: [`It still cannot think how it ends`, `The same song, the same place, and it stops`], tell: [
        `Somebody is in there trying to remember something. They get nearly to the end, and it goes, and they start again. Nobody hums along with the {name}. If you do, people say, you begin to forget the end of things yourself.`,
        `An old man listened to it for a whole winter, the story goes, and by spring he could not finish a sentence, a pipe or a quarrel.`] },
      sleep: { fresh: [`{a} finds a box that puts babies to sleep`, `It works on fathers as well`], old: [`The most borrowed thing in the village`, `One song, and the whole house is snoring`], tell: [
        `It puts babies to sleep. Nobody has asked how. It has been passed from cradle to cradle on nights when people were ready to try anything, including the other grandmother.`,
        `The {name} should not be opened by anyone who is minding a fire, a boat or a pot. A list of what has been burned, sunk or boiled dry is kept inside the lid.`] },
      bird: { fresh: [`{a} finds a bird that lives in a box`, `Bird found at {place}, seems comfortable`], old: [`It could leave whenever it likes`, `The bird that prefers it indoors`], tell: [
        `There is a bird in it. It likes the box. The lid has been left open overnight more than once, with crumbs beside it, and in the morning the crumbs were there and so was the song.`,
        `Nobody has seen the bird in the {name}. It is thought to be shy, iron-colored, and about the size of a thought. There is only one dance that fits its song, and it involves stopping suddenly.`] },
    },
  },
  bear: {
    short: [`a small fat person made of cloth, with round ears and button eyes`, `a soft brown somebody with no fingers and a worn nose`],
    look: [
      `It was soft, brown and about the size of a baby, with round ears and two buttons for eyes. It was sitting up. {a} said that it was the sitting up that did it.`,
      `It had arms but no hands, and legs but no feet, and an expression of such patience that {a} said good morning before thinking. One ear had been loved nearly off.`,
      `Somebody had made it out of cloth, stuffed it, and held it so hard for so long that it had gone thin in the middle. {a} turned it over, looking for the reason, and then picked it up properly, with a hand under its head.`,
    ],
    quotes: [
      `"I told it," said {q}, {qage}. "I won't say what. It took it very well."`,
      `"It's heavier when you're sad," said {q}, {qage}. "That may just be me."`,
      `"Somebody mended that ear," said {q}, {qage}. "Three times, in three threads. You don't do that for a thing."`,
      `"I moved it off the bench once so I could sit down," said {q}, {qage}, "and I've never felt right about it."`,
    ],
    r: {
      child: { fresh: [`{a} brings home a very good child`, `Quiet child found at {place}`], old: [`The best-behaved child we have ever had`, `Still three years old, and no trouble`], tell: [
        `It is a child, who was told to sit still and be good, and overdid it. Mothers have shown the {name} to their own children as an example. Then they have thought about it, and told them that a little noise does no harm.`,
        `The {name} has been put to bed, taken to weddings and given the last piece. It has never asked whether we are there yet.`] },
      judge: { fresh: [`{a} finds the only honest person at {place}`, `It has never told a lie, and it has the face for it`], old: [`It hears everyone out and says nothing`, `Try lying to it`], tell: [
        `The {name} has never told a lie. Nobody else on the island can say so. Two people in a quarrel are sat down in front of it, and it looks at them both with its buttons, and sooner or later one of them says, "All right."`,
        `Witnesses used to swear on bread. Now it is put on the table, and they are asked to say it again, slowly, to the {name}.`] },
      skin: { fresh: [`{a} finds a skin with something else in it`, `It was sitting up at {place}, and it was not alive`], old: [`What is it stuffed with? Nobody wants to say`, `Face it when you sleep`], tell: [
        `It is the skin of one thing with another thing put inside. There are stitches, and they are on the outside. Whoever closed it up was in a hurry to have it closed, people say, and what is in there has been sitting very still ever since, waiting to be forgotten about.`,
        `Nobody sleeps with their back to the {name}. It has never done anything. That is brought up on both sides.`] },
      guard: { fresh: [`{a} finds something soft and sensible`, `Good for keeping a blanket down`], old: [`It has raised more babies than anyone`, `The cradle guard, bald now, still on duty`], tell: [
        `It goes in the cradle, on top of the blanket, and the blanket stays where it is. It has the right weight for the job and no opinions. Babies hold on to one leg. It is on its fourth or fifth leg cloth.`,
        `No baby who had the {name} has ever fallen out of a cradle, and the only one to try took it along and landed on it.`] },
    },
  },
  cards: {
    short: [`a pile of stiff little leaves with kings and beggars painted on them`, `fifty-odd small flat people, red and black, who all fit in one hand`],
    look: [
      `They were leaves, all one size and very smooth, and on each was a number of hearts or shovels, or a person cut off at the waist. {a} had fifty-one of them. Someone is still looking under things for the last.`,
      `There were kings in it, with beards, and ladies with flowers, and young men looking off to one side. They were flat, and they all had the same back. {a} dropped them, and they went everywhere, as families do.`,
      `It was a heap of small stiff pictures. {a} sorted them by color, then by number, then by who seemed to be looking at whom, and that was the end of the evening for the whole house.`,
    ],
    quotes: [
      `"The one with the sword in his head seems the happiest," said {q}, {qage}.`,
      `"I've got the lady with the flower," said {q}, {qage}. "I'm not swapping."`,
      `"They never look at each other," said {q}, {qage}. "We've had suppers like that."`,
      `"You pick one and put it back and he tells you which it was," said {q}, {qage}. "He won't say how. We've stopped inviting him."`,
    ],
    r: {
      families: { fresh: [`{a} finds four families, not speaking`, `Four houses fell out at {place}`], old: [`The four flat families have still not made up`, `They are put away separately at night`], tell: [
        `They are four families. Each has an elder, a wife, a son who does nothing, and ten children who are only known by number. Two of the families are red and two are black, and nobody has ever seen them agree. The village felt at home with them straight away.`,
        `The four families of the {name} are kept apart overnight. If they are left in one heap, it is said, they are never in the same order in the morning, and somebody is always face down.`] },
      debts: { fresh: [`{a} finds out who owes what, but not who`, `A great many debts, found at {place}`], old: [`The debts are still there, and still unread`, `Every leaf is owed to somebody`], tell: [
        `They are a record of debts. Two of this, nine of that, all counted out in small red and black marks, with the head of the house painted on the big ones. Whoever was owed all that must have been rich. Whoever owed it must have been relieved when they went missing.`,
        `A bargain here is made by handing over one of the {name}. Nobody knows what each of them is worth, so both people go home thinking that they have won.`] },
      halves: { fresh: [`{a} finds people who have been mended wrong`, `Heads at both ends, says finder`], old: [`They have no legs, and they look at you`, `Cut in half, and joined to themselves`], tell: [
        `They are people, and something was done to them. Each has been cut through at the waist and joined to another top half, where the legs should be. They all look calm. One of them has a sword, and it is pointing the wrong way.`,
        `Nobody here turns over a thing that is lying face down. One of the {name} was turned over once, people say, and the man who did it slept badly, and then sideways.`] },
      roofs: { fresh: [`{a} finds a village that can be put up indoors`, `Thirty-one roofs before it fell`], old: [`The highest roof yet, until somebody sneezed`, `Do not open the door while they are building`], tell: [
        `They are roofs, for building with on wet days. Two of them lean together and hold each other up, and then two more, and nobody in the house may breathe out. The most ever reached is a matter of dispute, and so is who opened the door.`,
        `The people painted on the {name} are thought to be the ones who will live there. They have been let down many times, and have kept their faces.`] },
    },
  },
  ball: {
    short: [`a black shining stone, perfectly round, with three holes in it`, `a round stone too heavy for its size, with three holes in the top`],
    look: [
      `It was round. Nothing on the island had ever been that round before. It was black and it shone, it was as heavy as a child of five, and it had three holes close together, as if something had been holding it.`,
      `{a} tried to pick it up with one hand, and then with two, and then went for help. There were three holes in it. Everybody put a finger in, and everybody took it out again.`,
      `It sat where it was put, and made a dent there. It looked like a stone, but stones are never finished, and this was. {a} could see {ahis} face in it, bent, with the sky behind.`,
    ],
    woke: [`It moved {when}. It rolled the length of the house, out of the door and down the lane, and {p} was in the lane.`, `{when} it was found at the bottom of the hill again. {p} had been sitting next to it, and heard nothing.`],
    quotes: [
      `"I dropped it on my foot," said {q}, {qage}. "It didn't mind."`,
      `"You put your fingers in and you feel like throwing it," said {q}, {qage}. "I don't know at what."`,
      `"We carried it up the hill, two of us," said {q}, {qage}. "It was at the bottom before we were."`,
      `"It's the same all the way around," said {q}, {qage}. "I've checked. You could get lost on it."`,
    ],
    r: {
      moon: { fresh: [`{a} finds a moon, slightly used`, `A moon has come down at {place}`], old: [`Somebody dropped a moon, and has not asked for it back`, `The moon with finger holes`], tell: [
        `It is a moon. It was let go of. The three holes are where it was being held, and from the size of them the hand was about like ours, which people here find more worrying than if it had been larger.`,
        `On nights with no moon the {name} is covered with a cloth. If the sky is short of one, it may start looking, and it is felt that we should at least not seem to be showing off.`] },
      skull: { fresh: [`{a} finds a head at {place}`, `Head found, with no face to speak of`], old: [`Two eyes and a mouth, and it was not happy`, `Nobody puts a finger in it now`], tell: [
        `It is a head. It has two eyes and a mouth, all close together and all open. Whoever it was had thought about one thing for so long that everything else had worn off.`,
        `Nobody puts a finger in the {name}. Nobody puts a finger in any hole they did not dig, which has saved the village a good many crab bites, and is given as proof.`] },
      door: { fresh: [`{a} finds a stone that will hold any door`, `Useful stone found at {place}`], old: [`The door has not moved since`, `It holds the door, and has held it for years`], tell: [
        `It holds doors. Before the {name} the wind decided whether a door was open. Now people decide, and argue about it, and the wind goes around by the window.`,
        `The holes are for carrying it. This was worked out in an afternoon by three men, of whom two have the full use of their fingers.`] },
      roller: { fresh: [`{a} finds a stone that wants to be somewhere else`, `It rolled out of {place} by itself`], old: [`It has never once rolled uphill`, `Mind the lane, it is that time of year`], tell: [
        `It wants to go down. Put it anywhere on the island and it thinks for a moment, and then it goes. Ordinary stones have to be pushed. The village has decided that the {name} is on its way home, and that home is somewhere below the harbor.`,
        `Children are told to be like the {name}, and find out what they want, and go straight for it. They are also told to stand behind it.`] },
    },
  },
  gnome: {
    short: [`a man of painted clay, knee high, with a white beard and a red hat`, `a short clay man in a pointed red hat, smiling at something`],
    look: [
      `It was a man as high as {a}'s knee, made of clay, with a white beard and a tall red hat. He was holding a fishing rod with nothing on it. He was smiling. {a} looked behind to see at whom.`,
      `He had a red hat and red cheeks, and stood as if he had been sent out to wait for something, and it was late, and he did not mind.`,
      `He was clay all through and painted all over, and he had the look of a man who has just thought of something funny about you. {a} walked past him twice before going back.`,
    ],
    quotes: [
      `"He's never in the way," said {q}, {qage}. "You can't say that of most men in a garden."`,
      `"I said good evening to him by mistake," said {q}, {qage}. "Now I can't stop. He'd notice."`,
      `"Something about the smile," said {q}, {qage}. "I went and put a better shirt on."`,
      `"He's fishing in my beans," said {q}, {qage}. "I haven't the heart to tell him."`,
    ],
    r: {
      founder: { fresh: [`{a} finds a founder, and he is shorter than we thought`, `One of the first of us, found at {place}`], old: [`He is still the shortest great man we have`, `The founders were small, and wore red`], tell: [
        `He is one of the founders, made in his own lifetime and at his own size. It explains the low doors in the old houses. It does not explain the hat, but it is felt that anyone who crosses the sea at that height may wear what he likes.`,
        `Several families are descended from the {name}, and have the cheeks to prove it. He is greeted on the way to the fields. It would be rude not to, and he is at the right height to take it personally.`] },
      watcher: { fresh: [`{a} finds a man who was turned to clay`, `He was watching {place}. He still is`], old: [`He looked over one wall too many`, `Do not turn your back on the clay man`], tell: [
        `He was a neighbor, who watched other people's gardens until he set hard. He was smiling at the time. People draw the lesson from it, and then they look over the wall to see whether the neighbors have drawn it too.`,
        `Nobody turns their back on the {name}. They walk off sideways, talking about the weather. He is always facing the same way, and it is always a little more toward you than you remembered.`] },
      hand: { fresh: [`{a} takes on a field hand who eats nothing`, `Worker found at {place}, already at work`], old: [`He has not had a day off`, `The crows still cannot make him out`], tell: [
        `He is a field hand. He stands in the beans all day and all night in any weather, and the crows, who know what men are like, cannot believe it and keep away. He has never asked for soup. Other field hands do not care to have him mentioned.`,
        `The {name} was hired out for a season to a farmer who offered an egg a week. The farmer still puts out the egg. Something takes it.`] },
      hat: { fresh: [`Fine red hat found at {place}, man included`, `{a} finds a hat with somebody under it`], old: [`The hat is still red, and he is still in it`, `Red hats out, it is nearly his day`], tell: [
        `It is a hat. It is the reddest thing on the island, it comes to a point, and there is a small man attached, to keep it off the ground. People have tried to take it off him. He goes on smiling, and it does not come off.`,
        `There is a red hat in every house now, and most of them are bad. It turns out that the {name} is hard to copy. It turns out that it is harder to wear one and look that sure of yourself.`] },
    },
  },
};
