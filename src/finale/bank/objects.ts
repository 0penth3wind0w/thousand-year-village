/**
 * What every object truly was. Only the player ever reads this.
 * `what` says what it is for. `near` sets each of the village's readings beside the truth. `woke` follows "it", and
 * `stays` is for one that is still on the island at the end, and `away` takes its place where that would only be so on dry land
 * and out of doors.
 */
export interface ObjectTruth { head: string; what: readonly [string, string]; near: Readonly<Record<string, string>>; woke?: string; stays: string; away?: string }

export const TRUTHS: Readonly<Record<string, ObjectTruth>> = {
  umbrella: {
    head: 'It was an umbrella.',
    what: ['It is for rain. It does one person, badly, and is usually left behind on trains.', 'You hold it up and stay dry from the hat to the shoulders. That is all it does, and it does not always do that.'],
    near: {
      wing: 'It never had a bird. It had a button.',
      house: 'It is hard to put it better. A house for one, without a floor, to be carried about in the rain.',
      mouth: 'It does shut on people. That much is fair.',
      flower: 'It opens in the rain and closes when the rain stops. They had watched it carefully, and were right about everything except what it was.',
    },
    woke: 'opened by itself', stays: 'It is getting wet, which is what it was for.', away: 'Nobody is standing under it.',
  },
  mirror: {
    head: 'It was a mirror.',
    what: ['You look in it and see yourself. They had no way of knowing that, since none of them had ever met themselves.', 'It shows whoever is holding it. It has no opinion.'],
    near: {
      aunt: 'Everybody who looked into it saw a relation. This is because they were all related.',
      village: 'There is a village in there. It is the one you are standing in.',
      thief: 'It gives every face back at once, and always has.',
      water: 'It is flat, it is bright, and there is somebody in it. As a guess it deserved better.',
    },
    stays: 'If it is lying face up, it is full of sky.', away: 'There is nobody in it at the moment.',
  },
  clock: {
    head: 'It was an alarm clock.',
    what: ['It was set for a quarter to six. Nobody on the island had anywhere to be at a quarter to six.', 'It counts to twelve, twice a day, and shouts when it has been told to.'],
    near: {
      heart: 'It does sound like one. The difference is that you can wind it up again.',
      elder: 'It shouted once and then had nothing more to say all day. The likeness is fair to both.',
      counter: 'It was counting. It got as far as twelve and began again, and it would have told anyone who could read a clock.',
      cricket: 'The legs were hands, and the face was a face.',
    },
    woke: 'rang', stays: 'It is a quarter to six there twice a day, whether anybody gets up or not.',
  },
  shoe: {
    head: 'It was a shoe. The left one.',
    what: ['It was half of a pair, and shoes are no use in halves. You kept the other one.', 'It goes on a left foot, and it is no good at all without the right one, which is still with you.'],
    near: {
      guest: 'Nobody else was on the way. The other foot was at home with you.',
      boat: 'It floats for about as long as it takes a rat to regret it.',
      step: 'It was not walking anywhere. It had been put down.',
      tongue: 'It does have a tongue. That is what the piece in the middle is called. They could not have known how right they were.',
    },
    stays: 'It is still pointing at something.',
  },
  globe: {
    head: 'It was a snow globe.',
    what: ['You shake it and it snows. That is the whole of it. People bring them home from places and put them on a shelf.', 'It was a village in a ball of water, with white crumbs in it for snow. It was made to be shaken by children and dusted by their parents.'],
    near: {
      winter: 'Nobody had caught it. It was made in a factory, very likely in summer.',
      held: 'It was no village in particular. The same one is sold in a great many towns, under different names.',
      eye: 'There was no fish. There was glass, and water, and a church the size of a tooth.',
      weather: 'It has never changed the weather anywhere. It has made a number of people feel better about the weather they had.',
    },
    woke: 'snowed', stays: 'Nobody is shaking it, so the weather in there is good.',
  },
  duck: {
    head: 'It was a duck.',
    what: ['A rubber one, for the bath. You squeeze it and it squeaks, and children are less afraid of the water.', 'It was yellow and hollow and made of rubber, and its whole purpose was to keep somebody company in the bath.'],
    near: {
      unsinkable: 'It is true that it could not be sunk. Nothing else about it was divine.',
      smile: 'It knew nothing. It squeaked because it was hollow and people kept squeezing it.',
      chick: 'It was not going to grow, and it was not happy. It was painted that way.',
      float: 'As a use for a duck, this cannot be faulted. It floats, and it does look as if it likes company.',
    },
    woke: 'squeaked', stays: 'It will float, if there is ever anything there to float in.', away: 'It was made to float.',
  },
  glasses: {
    head: 'It was a pair of glasses.',
    what: ['They are for reading. They had been made for somebody with tired eyes and a book to finish.', 'They sit on the nose and make near things clear. They were made for somebody else, as glasses always seem to be.'],
    near: {
      spare: 'Word for word, that is what they are. It is not often that this page has nothing to add.',
      stare: 'There was nobody behind it. That is what people found hard to forgive.',
      judge: 'They make the person who wears them look wise. The village was not the first to be taken in by this.',
      ponds: 'Two lenses and a wire. The part about the grass is true, and people should be told.',
    },
    stays: 'They are looking at whatever is in front of them.',
  },
  whistle: {
    head: 'It was a whistle.',
    what: ['Referees have them. You blow it, and twenty-two people stop running and begin to argue.', 'You blow it when somebody has done something wrong, and then everybody tells you that they have not.'],
    near: {
      bird: 'There was no bird in it. There was a pea.',
      storm: 'Storms do not come when they are called. They were on their way already.',
      judge: 'It is for stopping people and making them feel guilty. They had never seen a football match, and they had understood it completely.',
      come: 'It works on goats and it works on children. It was made for grown men in short trousers.',
    },
    woke: 'was blown', stays: 'It is waiting for somebody to do something wrong.',
  },
  lens: {
    head: 'It was a magnifying glass.',
    what: ['It makes small things look larger. They do not get any larger.', 'You hold it over something small in order to see it better, or over something dry in order to be sorry.'],
    near: {
      thumb: 'The sun does press down there. Any child with an anthill could have told them the rest.',
      large: 'The ants had stayed the size they were. It was only the looking that got bigger.',
      torch: 'It lights fires, and it does need the sun. It is difficult to find the mistake in this.',
      door: 'Everybody looks at ants with one of these sooner or later. Not everybody is polite to them.',
    },
    woke: 'set fire to something', stays: 'On dry days it is a danger to the grass.', away: 'It makes whatever is next to it look more important than it is.',
  },
  musicbox: {
    head: 'It was a music box.',
    what: ['There is a small drum in it with pins, and the pins pluck a comb, and the comb knows one tune. This one did not know quite all of it.', 'You open the lid and it plays. It was made to be given to somebody.'],
    near: {
      choir: 'There was nobody inside. There were pins.',
      same: 'It was not trying to remember anything. One pin was missing, and it was always the same one.',
      sleep: 'That is what it was made for. Somewhere there is a nursery without one.',
      bird: 'There was no bird. There are boxes that do have one, and they cost more.',
    },
    woke: 'played', stays: 'The lid is shut, and there are two or three notes left in the spring.',
  },
  bear: {
    head: 'It was a teddy bear.',
    what: ['Somebody slept with it every night for years, until they were too old to, or said that they were.', 'It was stuffed, and worn thin, and had been loved a good deal by somebody. You did not say by whom.'],
    near: {
      child: 'It was never a child. It belonged to one.',
      judge: 'It had never told a lie. It had never told anything, and it had been trusted with secrets before, by somebody much smaller.',
      skin: 'It was cloth. What had been put into it was sawdust, and a good deal of somebody\'s childhood.',
      guard: 'It was made to lie in a bed beside somebody small. They had put it back to work.',
    },
    stays: 'It is used to waiting for somebody to come back to bed.',
  },
  cards: {
    head: 'It was a deck of cards.',
    what: ['Fifty-one of them. One had been lost already, which is how you came to have a deck to spare.', 'Four suits, kings and queens, for playing games and losing money. There was one missing.'],
    near: {
      families: 'There are four families in it, and they have been at war on kitchen tables for five hundred years.',
      debts: 'Cards have always been a good way of finding out who owes what.',
      halves: 'They are drawn like that so that nobody has to turn them the right way up.',
      roofs: 'That is what people do with them when it rains and somebody has lost the rules.',
    },
    stays: 'They are lying in no particular order.',
  },
  ball: {
    head: 'It was a bowling ball.',
    what: ['You put three fingers in it and roll it at ten pins. You did not leave the pins.', 'It is for knocking things over at the far end of a polished floor. Then it comes back, and you do it again.'],
    near: {
      moon: 'The marks were finger holes. It had been held many times before, by people in rented shoes.',
      skull: 'The holes were for fingers. It never had a thought in its life.',
      door: 'It is heavy, and it stays where it is put if the floor is level. That is most of what a door asks for.',
      roller: 'It does know where it wants to go. People pay by the hour to argue with it.',
    },
    woke: 'rolled off by itself', stays: 'It is at the lowest point it could find.',
  },
  gnome: {
    head: 'It was a garden gnome.',
    what: ['He was for a garden. He fishes in a pond if there is one, and if there is not he fishes anyway.', 'He was made in a mold, with several thousand brothers, to stand beside a pond and look as if he liked it.'],
    near: {
      founder: 'He founded nothing. He was shown at true size, and that part is correct.',
      watcher: 'He had never been a man, and he was not watching the neighbors. He was watching his float.',
      hand: 'He never asked for anything to eat. Everything they said of him was true.',
      hat: 'The hat and the man come together. They cannot be bought apart.',
    },
    stays: 'He is fishing. He does not mind waiting.',
  },
  teeth: {
    head: 'It was a set of false teeth.',
    what: ['Somebody took them out at night and put them in a glass of water. You never found out who.', 'They were for a person who had none left and wished to go on eating apples.'],
    near: {
      smile: 'It was a grandfather\'s, very likely. It just was not one of theirs.',
      bite: 'Nobody had been stopped from talking. The teeth had been taken out for the night.',
      edge: 'It does make a very good edge on a pie. Somebody, somewhere, had already thought of it.',
      clap: 'They are no kind of shellfish. They do clap, if you hold them right.',
    },
    woke: 'clacked', stays: 'They are smiling about it.',
  },
  colander: {
    head: 'It was a colander.',
    what: ['It is a bowl with holes in it, on purpose. You pour in water with something in it, and keep the something.', 'You drain things in it. That is the whole of what it does, and most kitchens have two.'],
    near: {
      stars: 'It can be worn. People do it once, and then somebody comes into the kitchen.',
      honest: 'It lets go of what it should not have and keeps the rest. They understood it better than most people who own one.',
      eaten: 'The holes were put there by the maker, in rows. Nothing that bites is as tidy as that.',
      rain: 'That is how it works. It was only ever meant to happen to cabbage.',
    },
    stays: 'Nothing stays in it for long.',
  },
  key: {
    head: 'It was a door key.',
    what: ['It opens one door. The door is nowhere near the island.', 'Somewhere a door has been shut for a very long time because of this.'],
    near: {
      hole: 'It did want to go back into a hole. They were right about that, and they had the wrong island.',
      half: 'The other half is a door.',
      spoon: 'It fits. Doctors advise against it.',
      comb: 'It is a very bad comb indeed.',
    },
    stays: 'It fits nothing for miles around.',
  },
  cone: {
    head: 'It was a traffic cone.',
    what: ['It means that something ahead is being repaired and that you should go around. Nobody ever finds out what.', 'It is put down in a road by somebody in a hurry, and stays for months.'],
    near: {
      warning: 'It was a warning, and nobody knew about what. That is the case with most of them.',
      hat: 'Students wear them home at night. Nobody important has ever come to ask for one back.',
      horn: 'It works very well. Neighbors have asked people to stop.',
      hill: 'It is orange, and it gets steeper toward the top. They had the essentials.',
    },
    stays: 'The goats go around it.', away: 'It is not warning anybody of anything.',
  },
  compass: {
    head: 'It was a compass.',
    what: ['The needle points north. It is the only thing it knows.', 'It points north, for people who are lost. It cannot help with anything else.'],
    near: {
      homesick: 'It does miss somewhere. It misses the north, and it cannot be talked out of it.',
      finger: 'It was pointing north. There was a house in the way.',
      boat: 'They had it in a boat, where it belongs, and they had noticed that it would not be told. They were a week or two from the answer.',
      shy: 'It was never going to be fired at anything. It was only pointing.',
    },
    woke: 'swung around', stays: 'It is pointing north, whether anybody is looking or not.',
  },
  cube: {
    head: 'It was a puzzle cube.',
    what: ['You mix up the colors and then put them right again. It takes ten seconds or the rest of your life.', 'It was solved when you left it. They never stay that way.'],
    near: {
      families: 'There are six families, and each has a wall of its own. Some people can get them all home in ten seconds, and are no happier for it.',
      order: 'It was in order, and somebody touched it. That is exactly what happened, and what always happens.',
      quiet: 'That is what it is bought for.',
      fields: 'It was a map of nothing. It is made of small squares, though, and people do fall out over those.',
    },
    woke: 'came right on one side', stays: 'It is not getting any more mixed up.',
  },
  photo: {
    head: 'It was a wedding photograph.',
    what: ['Two people got married, and eleven others stood still for a moment so that it could be proved.', 'Eleven guests on a cold day, being told to hold it. Nobody you know.'],
    near: {
      day: 'That is what it was for. It was somebody else\'s day, but it kept.',
      waiting: 'They were waiting for the photographer. He had asked for one more.',
      witness: 'They were witnesses. This was just not the bargain they had come for.',
      cousins: 'They were somebody\'s cousins. There are always a few, and they are always at the end of the row.',
    },
    stays: 'Nobody in it has moved.',
  },
  sign: {
    head: 'It was a stop sign.',
    what: ['It stands where two roads meet, and tells people to stop. Nobody has ever thanked it.', 'It is put where roads cross, so that people look both ways. It has always been obeyed, except by those who were late.'],
    near: {
      sun: 'It was red and it was on a pole. The sun had nothing to do with it.',
      order: 'It is angry with anyone who keeps walking. That is the whole idea of it, and nobody had to explain.',
      table: 'It does seat eight. It was not designed for soup.',
      leaf: 'It never fell because it was held on with two bolts.',
    },
    stays: 'It is still telling everybody to stop.',
  },
  suitcase: {
    head: 'It was a suitcase.',
    what: ['It was locked when you got it and locked when you left it. You never found out either.', 'People put their clothes in one and go away. Whoever packed this one never came back for it.'],
    near: {
      house: 'Nobody lived in it. A whole house can go into one, all the same, and people have had to try.',
      mouth: 'It was shut by somebody who had seen the inside. That is true of every suitcase.',
      seat: 'People who are about to leave do sit on them. Usually it is to get them shut.',
      present: 'It may have been. Nobody can agree because nobody knows, and that includes you.',
    },
    woke: 'shifted', stays: 'Whatever is in it is still in it.',
  },
  phone: {
    head: 'It was a mobile phone.',
    what: ['It is for talking to people who are somewhere else. It had four percent left.', 'It is for never being alone. It had four percent left, and then it was a very smooth stone.'],
    near: {
      night: 'It is dark, it fits the hand, and people look into it when they cannot sleep. They had all of that from holding it.',
      caller: 'It may well have been calling for you. You had left it on an island.',
      pet: 'It likes to be stroked with one finger, and it goes cold if you leave it. Everything about this is correct.',
      board: 'It is a very good board for one onion. It had been to a great many meetings, and this was a better use of its time.',
    },
    woke: 'lit up', stays: 'It has one missed call.',
  },
  tape: {
    head: 'It was a tape measure.',
    what: ['Five meters of it, on a spring. It is for finding out that the shelf will not fit.', 'It measures things, and then it goes home fast and takes a little skin with it.'],
    near: {
      measurer: 'It did know how big everything was. It was written down its whole length.',
      snake: 'It goes home the moment it is let go. The spring is strong, and it has no feelings about you.',
      arm: 'That is what a measure is. Kings have kept whole offices to arrive at this.',
      tongue: 'There was no frog. There was a small steel box, and it did not want the tongue back any less.',
    },
    woke: 'snapped back', stays: 'It is five meters long, and nobody there can prove it.',
  },
  cushion: {
    head: 'It was a whoopee cushion.',
    what: ['You put it on a chair and wait for somebody you respect.', 'It makes one noise, when it is sat on. It has never failed to be funny, and never to the person sitting down.'],
    near: {
      breath: 'It was only air. Others have listened to it with bowed heads, but they were trying not to laugh.',
      insult: 'It says the same of everybody. That is what makes it fair.',
      answer: 'It has one answer, and the answer suits most questions.',
      chair: 'It is exactly that. It was made so that a whole room would know who had just sat down.',
    },
    woke: 'spoke', stays: 'Nobody is sitting on it.',
  },
  flower: {
    head: 'It was a plastic flower.',
    what: ['It was made to look like a flower from the other side of a restaurant.', 'It needs no water, no sun and no thanks. It was made to save somebody the trouble.'],
    near: {
      stayed: 'It was excused from dying because it had never been alive. That is a fair arrangement.',
      liar: 'It was lying about being a flower. That was all, and they had caught it.',
      sorry: 'That is what they are bought for, late, on the way home.',
      goats: 'No goat has ever finished one.',
    },
    stays: 'It is in bloom.',
  },
  plunger: {
    head: 'It was a toilet plunger.',
    what: ['It is for when the water will not go down. It was new, and you were careful to say so.', 'It is for clearing a blocked drain. It had never been used. Hold on to that as you read.'],
    near: {
      staff: 'The office is that of the person who goes in and deals with it. It is respected everywhere, and nobody wants it.',
      kiss: 'It does not like to let go. It is the only thing it is good at.',
      puller: 'It gets back what went down a hole. There is nothing here to correct.',
      mushroom: 'It gets attached to people. It gets attached to anything flat.',
    },
    woke: 'stuck to something', stays: 'It is holding on.',
  },
};
