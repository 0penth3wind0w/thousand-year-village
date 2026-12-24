/** Small items. Holes: d (the dead), dage, and others named in items.ts. */
import type { Bank } from '../types.ts';

export const ITEMS: Bank = {
  'head.founding': [`How we began`], 'head.founding@pious': [`The beginning, as it was`], 'head.founding@legal': [`Article the first`], 'head.founding@festive': [`Once more from the start`], 'head.founding@mourning': [`Those who came first`], 'head.founding@feuding': [`Who was here first`], 'head.founding@hungry': [`Better days`], 'head.founding@fearful': [`Where we came from`],
  'head.obituary': [`Deaths`], 'head.obituary@pious': [`Gone ahead`], 'head.obituary@legal': [`Persons struck from the list`], 'head.obituary@festive': [`Missed at the table`], 'head.obituary@mourning': [`The names`], 'head.obituary@feuding': [`Losses, ours and theirs`], 'head.obituary@hungry': [`Fewer to feed`], 'head.obituary@fearful': [`Who it was this time`],
  'head.notice': [`Notices`], 'head.notice@pious': [`Observances`], 'head.notice@legal': [`By order`], 'head.notice@festive': [`What to bring`], 'head.notice@fearful': [`Do not`], 'head.notice@mourning': [`Days to be kept`], 'head.notice@feuding': [`For everyone, and you know who`], 'head.notice@hungry': [`Rules, still`],
  'head.weather': [`Weather`], 'head.weather@fearful': [`The sky, and what it wants`], 'head.weather@pious': [`What we have been sent`], 'head.weather@legal': [`Weather, as observed`],
  'head.prices': [`Prices at the landing`], 'head.prices@hungry': [`Food, if any`], 'head.prices@legal': [`Schedule of exchange`], 'head.prices@pious': [`Offerings and exchange`],
  'head.rumor': [`Overheard at the well`], 'head.rumor@legal': [`Unsworn`], 'head.rumor@pious': [`Things said by the less devout`], 'head.rumor@fearful': [`Heard through a wall`], 'head.rumor@feuding': [`What the other lot are saying`],
  'head.wanted': [`Wanted, offered, and lost`], 'head.wanted@legal': [`Private applications`], 'head.wanted@hungry': [`Will swap`],
  'head.census': [`The count`], 'head.census@pious': [`The flock`], 'head.census@mourning': [`Those still here`],
  'head.old-pages': [`From our old pages`], 'head.old-pages@legal': [`Previously entered`],
  'head.unsettled': [`Not yet settled`], 'head.unsettled@pious': [`Still in other hands`], 'head.unsettled@fearful': [`What to watch for`], 'head.unsettled@legal': [`Matters held over`], 'head.unsettled@festive': [`To be continued`], 'head.unsettled@feuding': [`Round two`],
  'head.editor': [`From the editor`], 'head.editor@fearful': [`If you are reading this`], 'head.editor@hungry': [`A short word`],

  'founding.tell': [
    `As every child here knows, {a} led {people} ashore at {place}, {origin}, and began the village.`,
    `{a} came first, at {place}, with {people}, {origin}. The rest is us.`,
    `The village was begun by {a}. {people} landed at {place}, {origin}, and somebody lit a fire.`,
    `{people} came ashore at {place} behind {a}, {origin}. There was an argument about where to sleep, and that was the first meeting.`,
    `It was {a} who brought {people} to {place}, {origin}. If you have been told another name, it was by someone with that name.`,
  ],
  'founding.whale-mouth': [`We came out of the mouth of a whale, {people} of us, with {a} in front.`, `{a} led {people} out of a whale at {place}. We are its cough.`, `First the whale, then {a}, then {people}, then the village. In that order, and no other.`, `{people} walked out of a whale behind {a}, and one of them went back for the pot.`],
  'founding.walked-water': [`{a} walked here over the water, and {others} walked behind. Boats came later, when people got lazy.`, `We walked. {a} went first, over the sea, and {others} kept up.`, `{a} and {others} crossed the sea on foot. The shoes are gone, but the story is that they were dry.`],
  'founding.followed-bird': [`A white bird spoke to {a}, and {people} followed it here. Be kind to gulls.`, `{people} came here after a white bird, {a} in front, looking up.`, `The bird chose the place, {a} chose the bird, and {people} had no say in it.`],
  'founding.lost': [
    `Somebody must have been first. Nobody will admit to it.`,
    `There is a stone on the shore that is said to be about it. It says nothing. It is a stone.`,
    `The oldest person here was asked, and gave a full account of a wedding.`,
   
    `Ask how the village began and you will be told about somebody's knee.`,
    `We were always here, or else we came. There is something to be said for both.`,
    `Two grandmothers were asked how it all began. They said to ask the other one.`,
    `There was a first day. Nobody took notes.`,
    `No one tells how we came here any more. The place where it happened may be the place with the good mussels.`,
    `Nobody can now say how the village began. It is thought to have been here already.`, `The story of how we began is not being told at present. If you have it, bring it back.`, `How did we come here? Opinion is divided between "by boat" and "why do you ask".`],

  'prices.any': [
    `Loan of a ladder: free, with remarks.`,
    `Advice: free, and overpriced.`,
    `A goose: ask first whether it is the goose.`,
    `Rope by the arm. Whose arm is to be agreed beforehand.`,
    `Candles: two for an egg. They smell of what they are made of.`,
    `A broom: one egg. A broom that has been in the {famone} family: three.`,
    `Hair cut: one herring. Evened up afterwards: one more.`,
    `Hens: four eggs, or wait.`,
    `A door, nearly new. The house is no longer behind it.`,
    `Buttons, bone: a dozen for a loaf. Buttons, other: do not ask.`,
    `Honey is sold by the spoon. The spoon is getting smaller.`,
    `To have a letter read: one egg. To have it read kindly: two.`,
    `Nails, straight: six for a loaf. Nails, straightened: twelve.`,
    `A cradle: free, if you will bring it back.`,
    `Boots: by the pair or, from one seller, by the boot.`,
    `Goat's milk is steady. The goat is not.`,
    `A joke, new: one egg. None have been sold.`,
    `Salt: a cup for a morning's digging. Snow will not be accepted.`,
    `Hats are down, after the wind.`,
    `To have a splinter out: free. To be told how brave you were: one egg.`,
    `Seaweed by the cart. Bring your own cart, and your own nose.`,
    `A song at a wedding: four eggs. To stop: six.`,
    `A second-hand gravestone, only one name on it.`,
    `Feathers: a pillow for a loaf. The hen would like it known that it was not consulted.`,
    `Mending: half an egg a hole. The person decides what is a hole.`,
  ],
  'obit.open': [
    `We say goodbye to {d}, {dage}.`,
    `{d}, {dage}, whom everybody knew by the cough.`,
    `Gone: {d}, {dage}.`,
    `{d}, {dage}. The lane is quieter by one door.`,
    `{d} has died, at {dage}.`,
    `Buried: {d}, {dage}.`,
    `No more of {d}, who got to {dage}.`,
    `{d}, {dage}. The family says thank you for the pies.`,
    `{d}, {dage}, if you believe {d}.`,
    `A place is empty at the well: {d}, {dage}.`,
    `{d}, {dage}, late of the third house along.`,
    `The bell went for {d}, {dage}.`,
    `{d}, {dage}, and not a day of it wasted, in {d}'s opinion.`,
    `{d}. At {dage} it was not a surprise to anyone but {d}.`,
    `Add to the list {d}, {dage}.`,
    `Farewell to {d}, {dage}.`,
    `{d}, {dage}. Hats were taken off, by those who had them.`,
    `Of this village, {d}, {dage}.`,
    `{d}, {dage}, has put down the bucket.`,
   
    `{d}, at {dage}.`,
    `{d}. {dage}.`,
    `We have lost {d}, {dage}.`,
    `{d}, who was {dage}.`,
    `{d}, {dage}, of this village and nowhere else.`,
    `{d}, {dage} by most counts.`,
    `{d}. Reached {dage}.`,
    `{d}, {dage}, as expected by some.`,
    
    `{d}, {dage}.`, `{d}, aged {dage}.`, `{d}. {dage} years old.`,
  ],
  'obit.how-age': [
    `Got up to see to the goats, came back, lay down, and that was all.`,
    `Of nothing in particular, slowly.`,
    `Had been saying goodbye for four years and got it right this time.`,
    `Wore out, evenly, like a good step.`,
    `Asked what day it was, was told, and seemed satisfied.`,
    `Died in the afternoon, between one job and the next.`,
    `Closed {dhis} eyes to listen better.`,
    `Died of old age, which {dhe} had always said was for other people.`,
    `Finished {dhis} soup first.`,
    `Died with {dhis} boots by the bed, facing the door.`,
   
    `Stopped, like a clock would if we had one.`,
    `Sat down on the wall to rest, and was thorough about it.`,
    `Of age, and of having seen quite enough.`,
    `Died at home, with everyone there and nobody saying much.`,
    `Died in the chair by the window, facing the view {dhe} always complained of.`,
    `Went out like a lamp, with a little smoke.`,
    `Died after a short illness and a long life.`,
    `Died on a fine morning, which {dhe} would have called a waste.`,
    `Waited until the harvest was in, and then did not wait.`,
    `Died in bed, having said for some time that it would be soon.`, `Went in the night, with the good blanket on, as if by arrangement.`, `Died of having lived, which took a while.`, `Fell asleep by the fire and was left there out of politeness until supper.`],
  'obit.how-illness': [
    `Was ill for a week, and apologized for it.`,
    `Took to bed on the longest day, and did not see the next one.`,
    `Was ill, was better, was ill.`, `Died of a cough that had been called nothing.`, `Took to bed with a chill and did not take to it for long.`],
  'obit.how-hunger': [
    `Of hunger. Weighed less than the bench.`,
    `In the bad year, talking about dumplings.`,
   
    `Died of hunger, two weeks short of the eels.`,
    `Died in the thin months. There was soup the next day.`,
    `Went without, and then went.`,
    `Died in the hungry time, with a full plate pushed over to someone else.`, `Starved, and had told everyone at home they had eaten.`],
  'obit.how-childbirth': [
    `Died having a child. The bed had been made up fresh.`,
    `Died the night the baby came. Both names had been chosen.`,
   `Died giving birth.`, `Died in childbed, asking what it was.`],
  'obit.how-drowned': [
    `Went out for herring.`,
    `The boat came back.`,
    `Was lost off the rocks, on a day people had called fine.`,
   `Drowned.`, `Taken by the sea, which {dhe} had known since childhood.`],
  'obit.how-killed': [
    `Was killed. The coat has been mended, though nobody will wear it.`,
    `Was killed. It is not a thing we get used to printing.`,
   `Did not die of anything natural.`, `Was killed, as readers will know.`],
  'obit.how-storm': [
    `Was out in the storm, bringing in somebody else's washing.`,
    `In the big wind. The hat was found first.`,
   `Went out in the storm to see to the roof.`, `Lost in the storm.`],
  'obit.how-plague': [
    `Of the sickness. The cup is still on the sill, and had better stay there.`,
    `Caught it late, and took it personally.`,
    `Sat up with the sick for nine nights, and on the tenth somebody sat up with {dhis} own.`,
   `Of the sickness, like the house on either side.`, `Caught it nursing others, and was cross about it.`],
  'obit.how-fire': [
    `In a fire. The dog got out, and will not go near the place.`,
    `Went back in. It was for the good blanket.`,
   `Died in a fire, going back in for something.`],
  'obit.how-accident': [
    `Went up a ladder.`,
    `An accident with a cart, a slope and a remark.`,
    `Slipped, on a stone that everyone knew about.`,
   `Fell.`, `Had an accident, and had been told.`],
  'obit.how-executed': [
    `Was put to death by all of us. It rained.`,
    `Was put to death. People went home by different ways.`,
   `Put to death. The village did that, and here it is in the paper.`],
  'obit.trait-bold': [
    `Jumped off everything that could be jumped off, and was asked to stop at sixty.`,
    `Answered the door without asking who.`,
    `Would go first, whatever it was.`, `Never once tested the ice.`], 'obit.trait-fearful': [
    `Never slept on the seaward side of any house.`,
    `Was afraid of the sea, the dark, geese and owing people, and outlived three sailors.`, `Kept a bag packed for sixty years and never needed it.`],
  'obit.trait-greedy': [
    `Counted the spoons after visitors, including the priest and the baby.`,
    `Bought low, sold high, and slept badly.`,
    `Leaves a great deal of string.`, `Never left a bone with anything on it.`], 'obit.trait-generous': [
    `Lent out a ladder in youth and never asked for it back. It is still going round.`,
    `Always cooked for two more than there were.`,
    `Owned one coat at a time, and never for long.`, `Could not be thanked, and was, constantly.`],
  'obit.trait-proud': [
    `Apologized once, in error.`,
    `Kept the front step so clean that nobody liked to use it.`,
    `Always wore the hat.`, `Was right about most things and is survived by people who were told so.`], 'obit.trait-humble': [
    `Always took the chair with the short leg.`,
    `Would not have wanted a notice. This is a short one.`, `Did a great deal and mentioned none of it. It was found out while clearing the shed.`],
  'obit.trait-wrathful': [
    `Once stopped speaking to a tree.`,
    `Shouted at the weather, the hens and the elder, and mended everyone's nets for nothing.`, `Broke four good chairs, and made five.`], 'obit.trait-patient': [
    `Untangled everybody's nets, and never asked how they got that way.`,
    `Once waited two days for a fish and then let it go.`, `Listened to everyone to the end. It is not known what it cost.`],
  'obit.trait-honest': [
    `Was asked for an opinion only once by most people.`,
    `Told you if it did not suit you.`, `Never told a lie, and dined alone a good deal.`], 'obit.trait-sly': [
    `Was always just leaving when the work was given out.`,
    `Won at every game and was never seen to cheat.`, `Knew what everyone owed, and to whom, and has taken it along.`],
  'obit.trait-curious': [
    `Knew what was in every shed.`,
    `Once followed a goose for two days to see where it went. It went home.`,
    `Took apart the only good lock in the village.`, `Asked "why" until about sixty, and "why not" after that.`], 'obit.trait-pious': [
    `Knew all the verses, and noticed who did not.`,
    `Kept every feast, including two that nobody else had heard of.`, `Prayed for all of us, by name, with details.`],
  'obit.trait-stern': [
    `Could stop a dog by looking at it.`,
    `Smiled in the spring of one year, and it was talked about.`, `Raised children who still sit up straight.`], 'obit.trait-boastful': [
    `Told the story of the big fish until the fish was a boat.`,
    `Was the best at most things, on {dhis} own word.`,
    `Would like it known that the attendance was very large.`, `Claimed to have done most of what is in this paper.`],
  'obit.trait-forgetful': [
    `Married on the second attempt, having missed the first.`,
    `Went out for wood in the autumn and came back with a friend.`, `Forgot names, grudges and dinner, and was forgiven all three.`], 'obit.trait-loyal': [
    `Sat with the sick of four houses and never said which was the worst.`,
    `Never changed sides, even when the side did.`, `Walked {dhis} old dog up the hill every day, and the last year carried it.`],
  'obit.trait-restless': [
    `Knew the island better than anyone, from trying to get off it.`,
    `Lived in five houses, and all of them had the same view.`, `Was always about to go somewhere.`],
  'obit.kin': [
    `Leaves {children}. They have agreed on the stone, and on nothing else.`,
    `{children} are left, and have found out how much {dhe} used to do before breakfast.`,
    `{children} came, and stood in a row, and one of them had odd boots.`,
   
    `Leaves {children}, and a list of jobs.`,
    `Is missed by {children}, on alternate days.`,
    `{children} dug the grave, and dug it well.`,
    `Leaves {children}, one good knife, and the obvious difficulty.`,
    `Leaves {children}, all of whom have {dhis} walk.`,
    `{children} spoke at the graveside. It overran.`,
    `Leaves {children}, and a goat that will not be milked by anyone else.`,
    `{children} will keep the house, and the draft.`,
    `Leaves {children} and a chair nobody has sat in.`, `Leaves {children}, who are dividing the pans.`, `Leaves {children}, and advice.`, `{children} carried the coffin and argued about the corner.`],
  'obit.kin-one': [`Leaves one child, and a chair nobody has sat in.`, `Leaves one child, and advice.`, `Leaves one child, who has the same walk.`, `Leaves one child, who has already moved the bed.`, `One child carried the coffin, with help from people who had been asked twice.`, `Is survived by one child and nine opinions about how to raise it.`, `Leaves one child, who did not speak at the grave and has not said why.`],
  'obit.nokin': [
    `Leaves nobody. The whole village came, and did not know who should stand in front.`,
    `Leaves no children, and eleven people who were taught to whistle by {dhis} gate.`,
    `Leaves a garden. It has been divided up, politely.`,
    `Had no children, and an opinion on everybody else's.`,
    `Leaves a coat, and four people who say it was promised.`,
    `Leaves no family. The bench outside has been left where it was.`,
    `Leaves no children, and a very clean house.`, `Leaves a cat, which has moved next door and will not discuss it.`],
  'obit.elder': [
    `Was elder, and could make a silence last.`,
    `Was elder. Had a way of saying "well, now" that settled most things.`,
    `Kept the peace, by outliving several people who did not.`,
    `Was elder, and answered every question with another, and it generally worked.`,
    `Sat in judgment, and brought a cushion.`,
    `Was elder, and is the reason the meeting starts on time. It will now stop doing that.`,
   
    `Was elder. The chair has been wiped.`,
    `Was elder, and was right twice, and mentioned both.`,
    `Settled other people's arguments for years and went home to {dhis} own.`,
    `Was elder, and learned to nod without agreeing.`,
    `Judged the rest of us, on the whole kindly, and it is now our turn.`,
    `Held the staff at meetings, and tapped it.`,
    `Was elder in a good year and a bad year, and was blamed for the weather in both.`,
    `Never wanted to be elder. Said so weekly while being it.`,
    `Was elder, and got little thanks for it, and has now had this.`, `Sat in the elder's chair, and wore a dip in it.`],
  'obit.deed-good': [
    `Ask what {dhe} did and you will be told that {deed}, and then you will be given something to eat.`,
    `The children know {dhim} as the one of whom it is said that {deed}.`,
    `{deed}. That would be enough for most people. {dhe} also mended nets.`,
   
    `It should be set down that {deed}.`,
    `Nobody at the grave needed telling that {deed}.`,
    `{dhis} neighbors will tell you that {deed}. They will tell you whether you ask or not.`,
    `Most of us grew up hearing that {deed}.`,
    `Will be remembered because {deed}.`, `It is still told that {deed}.`, `They say that {deed}.`],
  'obit.deed-bad': [
    `It was not mentioned at the grave that {deed}. It was not mentioned by several people.`,
    `The older houses have not forgotten that {deed}.`,
    `We print, because someone will write in, that {deed}.`,
    `It is also the case that {deed}. The bread at the burial was plain.`,
    `Some stayed away, since it is known that {deed}.`,
    `It has to be said that {deed}.`, `People will bring up that {deed}. They brought it up at the graveside.`],

  'weather.storm': [
    `The storm at {place} has been and gone, and has left us several things we did not own.`,
    `A storm at {place} not long since. Slates are being returned to their owners, where the owners can prove it.`, `Wind, then more wind, then the storm over {place}, then a very nice evening.`],
  'weather.cold': [`Cold. It has been cold for years. The word "summer" is still used, mostly by the old.`, `Frost early, frost late, and in between a damp week that everyone took off work to look at.`, `Raw, with a chance of more. Ice on the inside of the bucket, and of the baby's window.`],
  'weather.warm': [`Fine. Very fine. It has been fine so long that people have begun to lower their voices about it.`, `Warm, with bees. Milk will not keep past noon. Nor will tempers.`, `Dry and golden and much too good. Bring the washing in anyway.`],
  'weather.plain': [`Rain from the west, then rain from the east, returning the first lot.`, `Mixed. Knees say rain. The knees of the older families are to be preferred.`, `Fog till noon most days. Two people have been wished good morning by a cow.`, `Changeable. The wind went round three times on washing day and was spoken to.`, `Ordinary weather, and a good deal of it.`, `Bright spells, during which everyone remembers something indoors.`],
  'weather.failure': [`{how} at the wrong moment, and the harvest shows it.`, `{how}. We will say no more, as it may be listening.`],

  'prices.rich': [
    `There is plenty, and people have started leaving the crusts.`,
    `The stores are full to the door. The door has been propped.`,
    `Barley is so cheap that hens are being fed on it, and have become particular.`,
    `Barley is cheap and nobody wants it.`, `There is so much fish that it is being given to people who are not liked.`, `Eggs are down. Hens have been told.`],
  'prices.fair': [
    `There is enough, if nobody has company.`,
    `Fair prices, fairly grumbled at.`,
    `Things cost what they cost last year. So we are told by those who are selling.`,
    `A sack of barley for a day's digging, or half a day's if you sing.`, `Prices are steady. So are complaints.`, `Fair, says the seller. Not fair, says the buyer. So it is about right.`],
  'prices.poor': [
    `There is a price on turnips, and there are no turnips.`,
    `Nothing is cheap, and there is not much of it.`,
    `A loaf was sold for a field. The field was not a good one. Neither was the loaf.`,
    `Barley is dear. Smelling it is still free, and there is a line.`, `A turnip now buys a stool. Last year a stool bought a turnip, and people laughed.`, `Food is short, and everything else is suddenly cheap. There are four beds for sale and no beans.`],
  'prices.line-herring': [
    `{k} herring for an egg. {k} eggs for a herring if you want to choose it.`,
    `Herring, {k} to the egg, heads on. The heads are looking at you, but that is not charged.`,
   `Herring: {k} to the egg.`], 'prices.line-barley': [`A sack of barley is {k} days with a spade. It is the same sack as last year, and the same spade.`, `Barley, {k} days' work the sack. Weevils are not counted in the weight, and are not taken out.`, `Barley: a sack for {k} days' digging.`], 'prices.line-boat': [`One boat, {k} goats, or half a boat to someone who gets on with the owner.`, `Boat for sale, {k} goats. It has been in the water, and came back, which is the main thing.`, `A boat, sound: {k} goats. A boat, "sound": one goat.`], 'prices.line-wood': [`Firewood is {k} eggs. Smoke is free, and is mostly what you get.`, `Wood, {k} eggs for as much as you can carry. Large people are asked to be reasonable.`, `Firewood: {k} eggs the armful, dry; less if you will carry it damp.`],
  'prices.line-wool': [
    `A fleece costs {k} eggs. A fleece with the sheep still in it is by arrangement.`,
    `Wool is {k} eggs the armful. Bring your own arms.`,
   `Wool: {k} fleeces for a good knife, none for a bad one.`], 'prices.line-gravedig': [`Gravedigging: two loaves, paid before. It has been found that people forget, after.`, `A grave, dug and filled: a cheese. Dug only: you will need the other half sooner or later.`, `Graves dug: two loaves. In frost, three.`], 'prices.line-teeth': [`A tooth out, one egg. Holding your hand while it is done, another egg.`, `Teeth: one egg each, and you keep the tooth. For two eggs we keep it.`, `Teeth drawn: one egg. To stop halfway: two.`],
  'prices.line-banned': [`{food}: not sold, not offered, not discussed.`],

  'rumor.frame': [
    `{r}, {rage}, was told in confidence that {story}. {r} has been confiding it since breakfast.`,
    `Overheard at the washing stones: that {story}. Then the talk stopped, and somebody asked about soap.`,
   
    `A net-mender who does not wish to be named says that {story}. Everyone knows which net-mender.`,
    `It was said at the well, and then said again louder, that {story}.`,
    `That {story}: we print it only so that people will stop bringing it to the door.`,
    `Heard through a wall: that {story}.`,
    `Somebody has scratched on the boat shed that {story}. The spelling points to one family.`,
    `At one table, and one table only, they say that {story}. The soup there is good, so people listen.`,
    `{r}, {rage}, will tell anyone who sits still that {story}.`,
    `The children have a rhyme in which {story}. It does not scan.`,
    
    `That {story}. This comes from one house only, but it is a loud one.`, `There are those who say that {story}. They say it at night.`, `"You did not hear it from me," {r} told eleven people this week, "but {story}."`,
    `{r}, {rage}, has it for certain that {story}. {r} also had it for certain about the goose.`, `It is said, by few and softly, that {story}.`, `A child was heard telling another child that {story}. Neither could say where it came from.`,
  ],
  'rumor.elder': [`That {elder}, the elder, {slur}. Everyone has it from someone reliable.`],
  'rumor.none': [
    `Nothing was overheard this week. People were careful, which is itself being talked about.`,
    `The well has been quiet. Somebody knows something.`,
    `Nothing was overheard at the well this time. People stopped talking when this paper came near.`],

  'wanted.land': [
    `{p}, {page}, has been pacing out the ground by the stream. People are asked not to pace after {p}.`,
    `{p} wishes to know who last used the bit behind the boat shed, and whether they are likely to be back.`,
   
    `{p}, {page}, asks whether anyone is using that bit by the wall.`,
    `{p} will take the wet field, the steep field or the one with the ghost. {p} is not proud.`,
    `{p}, {page}, would like a field. Will consider half. Will consider yours.`, `Wanted, a strip of ground, by {p}, who has a spade and nowhere to put it.`],
  'wanted.wealth': [
    `{p}, {page}, will give a good price for anything you do not know the worth of.`,
    `{p} is counting on a hard winter, and has bought all the candles.`,
    `{p}, {page}, wishes to buy a goat, sell it, and be thanked by both sides.`,
   
    `{p}, {page}, buys wool, sells wool, and will not say what happened in between.`,
    `{p} will lend an egg today for two in the spring.`,
    `{p}, {page}, will buy old iron, old rope and old promises.`, `{p} has a scheme, and needs three goats and somebody who does not ask questions.`],
  'wanted.love': [`{p}, {page}, own teeth, own boat, wishes to meet someone who can sit quietly. Or talk. Either.`, `Will whoever smiled at {p} on market day please do it again, more slowly.`],
  'wanted.revenge': [`{p}, {page}, wishes a certain person to know that {phe} has not forgotten. That is the whole notice.`],
  'wanted.lead': [
    `{p}, {page}, has been standing up at meetings a little before {p} needs to.`,
    `{p} would do things differently, and has a list, and it is on the well.`,
    `{p}, {page}, has asked several people what they would like, and has written it down where they could see.`,
   
    `{p}, {page}, will give a speech at the well on the next dry day. Benches are not provided, but have been mentioned.`,
    `{p} asks who left the gate open, who moved the bench, and who will put things right around here. {p} has a name in mind.`,
    `{p}, {page}, is available to be asked to be elder, and will be at the well all morning, being available.`],
  'wanted.children': [
    `{p}, {page}, will mind other people's children, for nothing, any day, all day, if they are left.`,
    `A cradle is ready at {p}'s house, and has been for some time.`,
    `A cradle is wanted by {p}, {page}. Hope has already been supplied.`],
  'wanted.knowledge': [
    `{p}, {page}, asks to borrow a skull. Any size.`,
    `{p} would be glad to hear from the oldest person who has ever seen it snow upward.`,
    `{p}, {page}, will pay one egg for each true fact about eels. No repeats.`, `{p} would like to know why it does that, and asks anyone who has seen it do that to come and say so.`],
  'wanted.leave': [`{p}, {page}, will exchange a sound house for a sound boat. No reason.`, `To swap: one bed, one table, one view of the same hill for {page} years. Wanted: oars. See {p}.`],
  'wanted.remembered': [
    `{p}, {page}, would like something called after {p}. A hill, a pie, or a way of doing something.`,
    `{p} has written a verse about {p}. Copies may be had.`,
    `{p}, {page}, wishes to be remembered, and is open to suggestions as to what for.`, `{p} is having a stone cut and has room for six more words. Ideas to the door.`],
  'wanted.peace': [
    `{p}, {page}, will carry a message between any two houses, and will leave out the bad words.`,
    `{p}, {page}, asks both neighbors to stop. They know what. They know which.`],
  'lost.item': [
    `Missing from the {pfam} house: {item}. It will be recognized.`,
    `{item} is not where it was. The {pfam} family would like it to be.`,
    `The {pfam} family has {item}, and has had it a long time, and would like people to stop asking how.`,
    `Lost: {item}. Somebody knows where it is, says {p}, and {p} knows who.`, `Will the person admiring {item} at the {pfam} house please finish admiring it and give it back.`],
  'offered.craft': [
    `{p}, {page}, knows {craft}, and is prepared to be asked.`,
    `Two evenings a week {p} will show {craft} to anyone who does not talk.`,
    `Lessons in {craft}, from {p}, {page}. Bring patience and an apron.`, `{p} will teach {craft} to anyone who can stand still. Two have been sent home.`],
  'offered.any': [
    `Lost, one boot, left. Would suit the finder of the other notice, one boot, right.`,
    `To let: half a shed. The other half is spoken for by a ram.`,
    `Found on the shingle: a comb. The owner should say what kind of teeth.`,
    `The person who has been leaving bread on the {village} well wall is thanked, and asked to use less salt.`,
    `A dog has been seen that is not anybody's. It has been fed by everybody.`,
    `Will whoever sings at night by the boats please learn the second half.`,
    `Found: one boot, left. Is there somebody hopping?`, `Free to a good home: a goose. Free to any home: a goose.`, `The ladder is missing again. It is not a secret who had it. It is a disappointment.`, `Lost, between the well and the lane: a tune. It went up at the end.`, `For sale: a coffin, measured for someone who got better.`, `Whoever keeps leaving fish on {p}'s step: thank you, but who are you?`, `Found on the beach: a bottle, with nothing in it. Somebody went to the trouble of a cork.`, `One tooth, found in a loaf. Apply to the oven, smiling.`, `To the owner of the brown dog: it is living with {p} now, and answers to another name.`, `Wanted: somebody to hold the other end.`],

  'census.first': [`We are {now}. We were twenty. Some of us have had to double up on benches.`],
  'census.up': [
    `{now} of us. It was {before}. Somebody will have to learn some of the names.`,
    `We were {before} and are now {now}, and there is not a spare bed on the lane.`,
    `There are {now} of us now, from {before}. The well has asked for a rest.`,
    `We are {now}, up from {before} a hundred years ago. There is a line for the well.`, `{now} at the last count, against {before} in our last number. The lane has had to be widened by one goat.`],
  'census.down': [
    `{now} are left, of {before}. Four gates have been tied shut to stop them banging.`,
    `We are {now}. We were {before}. The echo at meetings is new.`,
    `{now}, where there were {before}. Everyone has been moved up a row, so that it looks better.`,
    `We are {now}. There were {before} of us a hundred years ago. You notice it at singing.`, `{now} at the last count, down from {before}. There are houses with only one lamp.`],
  'census.same': [
    `{now} of us. A hundred years ago, {before}. None of the same people, and all of the same complaints.`,
    `{now}, from {before}. The village breathes in and out.`,
    `{now} of us, much as before. Different ones.`, `We are {now}. A hundred years ago it was {before}. Not one of them is still here, and the number hardly noticed.`],
  'census.largest': [
    `Shout "{famone}" in the lane and {k} people will say "what".`,
    `{k} {famone}s, which is more than there are hooks in the meeting house.`,
    `There are {k} {famone}s now. They have begun to argue with one another, for want of anyone else.`,
    `{famone} leads, with {k}, and says that it is not a race.`,
    `Every other cousin is a {famone}. That is {k}, if they all stand still.`,
   
    `The {famone} family is {k} strong, and hears it often.`,
    `{k} of us are {famone}s, by birth, marriage or giving in.`,
    `{famone} is the commonest name, with {k}. The next house over says that is nothing to be proud of.`,
    `Most numerous: {famone}, {k}. Most numerous at mealtimes: also {famone}.`,
    `The {famone}s are {k}. They have started to need two benches at a funeral.`,
    `{k} {famone}s were counted. Two of them moved, and may have been counted twice.`,
    `If in doubt, say good morning to a {famone}. There are {k}.`,
    `The largest family is {famone}, with {k}. It is said they can win any argument by turning up.`, `There are {k} by the name of {famone}. If you shout it on the lane you will be sorry.`],

  'old-pages.frame': [
    `A hundred years is nothing to a page kept in a dry drawer. Year {oldyear}: "{oldhead}"`,
    `From year {oldyear}, and still legible: "{oldhead}"`,
    `Found lining a hen box, year {oldyear}: "{oldhead}"`,
    `Your great-grandparents read this over breakfast in year {oldyear}: "{oldhead}"`,
    `The top line of an old number, year {oldyear}: "{oldhead}"`,
    `Year {oldyear}: "{oldhead}"`],

  'unsettled.feud': [`The {famA}s and the {famB}s. {feudspan}, and no one has blinked.`, `{famA} and {famB}: this paper is watching the gate.`, `Whether anyone will sit between a {famA} and a {famB} at the next wedding.`],
  'unsettled.rival': [
    `{a} did it, or it was {ra}. We would like to know before we print it on anything.`,
    `Two grandmothers, one bench, {a} and {ra}. Neither has moved over.`,
    `Is it {a} in the story, or {ra}? The children do it with {a}, and then swap.`,
   
    `One story, two names in it: {a} and {ra}. The matter comes up at weddings.`,
    `{a}, say most. {ra}, say some. There was nearly a vote.`,
    `Who it was. This paper has said {a}. This paper has had letters, and they say {ra}.`,
    `Whether it was {a} or {ra}. Two houses are certain, and they are not certain of the same thing.`, `{a}, or {ra}? Somebody is telling it wrong. Everybody says so.`],
  'unsettled.faith': [`{custom} and its accounts. {keeper} says there are none. That was the question.`, `What {keeper} said about the other bench. It has been repeated at the other bench.`, 
    `Whether anyone will follow {keeper} at {custom} when the time comes. {keeper} is {keeperage}, and coughs.`,
    `{custom} wants a new roof, and has a new argument.`,
    `How long {custom} will hold. {keeper} says for ever. {keeper} is {keeperage}.`, `{custom} is growing. So is the number of people who leave before the end.`],
  'unsettled.killer': [`{b}'s killer. The family still lays a place, and watches who looks at it.`, `Nobody has been named for {b}. Two people have stopped coming to the well at the same time as each other.`, `Who killed {b}. The dog knows, and barks at everyone.`, 
    `Who killed {b}. Everyone has a name in mind. So far it is not the same name.`,
    `Who was out the night {b} died. Three people have said they were asleep, without being asked.`,
    `Who killed {b}. Someone reading this knows.`],
  'unsettled.left': [`{a} sailed away and has not come back. The boat was sound. The question is only which way {ahe} turned.`],
  'unsettled.hunger': [`Whether the stores will last. They have been counted by three people, who gave three answers and one look.`],
  'unsettled.grudge': [
    `{p}, {page}, and {p2} were put next to each other at supper by somebody who did not know. Everyone knows now.`,
    `Something is going on between {p} and {p2}. It is mostly looking.`,
    `{p} has moved the woodpile so as not to see {p2}'s door. {p2} has moved the door.`,
   `What {p}, {page}, means to do about {p2}. {p} has said "nothing" several times, in the wrong tone.`, `{p} and {p2} have not spoken for some time. Their dogs have begun to notice.`],
  'unsettled.elder': [
    `{elder} is {elderage}, and has begun to give away cups.`,
    `Who will follow {elder}, who is {elderage} and has asked us not to print this.`,
    `{elder} is {elderage} and is still elder. Nobody is talking about who comes next, in small groups, all over the village.`],
  'unsettled.craft': [
    `One pair of hands here still knows {craft}, and they belong to {p}, {page}, who has begun to drop things.`,
    `{p}, {page}, says that anyone can come and learn {craft}, and that nobody has.`,
   
    `If {p}, {page}, dies before anyone learns {craft}, we will be sorry. {p} has pointed this out.`,
    `Only {p}, {page}, knows {craft}. {p} has been asked to be careful on the steps.`],
  'unsettled.sleeper': [`Whether {a} is really coming back. People have begun leaving a space on the landing.`],

  'editor.new-name': [
    `It was {oldname}. The old boards have been turned over and painted on the back.`,
    `Those who still ask for {oldname} will be given this, and may call it what they like.`,
    `The name {oldname} was voted out by nine to four. Two of the four were the editor.`,
    `{oldname} has had its day, and some would say its century.`,
    `New name, same ink. We had a good deal of the ink.`,
    `Anyone holding a number of {oldname} is asked to keep it dry. We have lost ours.`,
    
    `This paper used to be called {oldname}. The village has changed, and the old name was getting looks.`,
    `Readers of {oldname} will find this is the same paper, with different worries.`,
    `{oldname} is no more. It was a good name for the people we were.`,
  ],
  'editor.first': [`This is the first number of this paper. It covers a hundred years, so some of the news may have reached you.`, `Nobody asked for a newspaper. There were a hundred years of things to say and one wall by the well, and the wall was full.`],
  'editor.last': [
    `This is the thousandth year. People ask what it has all come to. It has come to this, and there is soup.`,
    `A thousand years, and this paper has reported every one of them as it was told to us. We could not have done it any other way.`,
    `It is a thousand years since somebody got their feet wet on that beach. The editor went down this morning and stood there. It is a beach. It was hard to leave.`,
  ],
  'editor.any': [
    `The editor thanks those who wrote in. The editor cannot thank the one who wrote in on a fish.`,
    `All complaints were read, some of them aloud.`,
    `This number was read over by two people who do not speak to each other. Both found the same mistake.`,
    `The editor has been told there is too much blood in this paper and too few hens. A hen has been written to.`,
    `Paper is short. If your name has been cut in half, take it up with the edge.`,
    `A century is a long time to hold a page open for you, and yet some notices still came in late.`,
    
    `The editor has been asked why this number is shorter than people's memories. It is so that it will fit.`,
    `A reader writes that the last number was better. The last number was a hundred years ago. The reader is thanked for looking so well.`,
    `Letters may be left under the stone. Letters about hens may be left under a different stone.`,
    `The editor regrets nothing in the last number, having not been born.`,
    `Some readers say it was not like that. They are welcome to start a paper.`,
    `Everything here was heard from somebody. Most of it was heard from everybody.`,
    `If your family is not mentioned in this number, please consider whether that is not for the best.`,
    `It has been put to the editor that nobody will read this in a hundred years. The editor has kept a copy back, in case.`,
  ],
};
