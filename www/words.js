// Brain Jumble word banks and themed rooms.
// Each room has its own prompts and its own extra magnets, which are mixed
// into every deal alongside the general bank (except Just for Kids, which
// only ever uses kid-safe words).

import { MORE_PROMPTS } from "./prompts-more.js";
import { XMAS_ON, XMAS_ROOM, XMAS_PERSONA, XMAS_CREW } from "./xmas-room.js"; // temporary Christmas room

const w = s => s.trim().split(/\s+/);
const uniq = a => [...new Set(a)];

// Punctuation magnets. Dealt every round in every room.
export const PUNCT = ["?", "!", "'", ",", ".", "#", "@", "-", "&"];
export const isPunct = x => PUNCT.includes(String(x));

// Cheeky words: rude-ish but nothing too vulgar. Never dealt in Just for Kids,
// and the host can switch them off in the lobby.
export const CHEEKY = uniq(w(`
piss pee wee turd poo poop ass arse dick tits boobs bloody willy shit slut fart crap bum bumhole bugger bollocks knob prat
plonker pillock wally git minger sod nipple bottom burp snot bogey wazzock jugs floozy
`));

export const GLUE = ["I", "you", "my", "the", "a", "is", "and", "of", "to", "in", "not", "me", "it", "your", "on", "under", "-s", "-ing", "-ed", "-ly"];

// Connectives and little function words (joiners, pronouns, "to be / to have"
// verbs). A spread of these is dealt every round, in every room, so there's
// always something to hold a sentence together. Shown as cream "glue" magnets.
export const CONNECT = uniq(w(`
but or if so because when while then than that this these those with without for on at by from into about like as
he she we they them him her us who what which where how why there here
am are was were be been do does did have has had can could will would should might must
also too just even still yet though until before after since
`));

// Imperatives: bossy "do this!" verbs and short commands. A few are dealt every round.
export const IMPERATIVES = uniq(w(`
stop go come look listen wait give take bring get put let make tell show try jump sit stand hurry behave relax enjoy call ask
think trust believe leave follow watch pass hold drop open close pay share save be do don't never beware imagine pretend
shut-up calm-down back-off move-over come-here sit-down stand-up wake-up give-up let-go look-out hands-up hold-on watch-out
get-lost pipe-down hurry-up mind-out shove-off
`));
// The ruder commands never go to Just for Kids.
const KID_UNSAFE = new Set(["shut-up", "get-lost", "shove-off", "back-off", "pipe-down"]);
const KID_IMPERATIVES = IMPERATIVES.filter(x => !KID_UNSAFE.has(x));
const KID_VERBS = w(`eat hug jump run dance sing swim fly climb hide laugh giggle bounce wiggle splash play draw paint build bake wave
  smile skip hop spin tickle share find make give take see look go come help read count race roll kick throw catch`);

export const NOUNS = uniq(w(`
cat dog nan wizard toaster moon soup sock banana ghost robot pigeon kettle sofa potato dragon hamster spoon crumpet vampire
goat duck sandwich mattress lawyer knee armpit elbow moustache beard wig ferret llama penguin jelly custard biscuit cheese
onion pickle sausage trumpet accordion bagpipe tractor bicycle bus umbrella puddle swamp volcano cloud thunder galaxy planet
alien cowboy pirate ninja clown vicar dentist landlord mother uncle baby teenager boss neighbour ex therapist lizard worm slug
badger hedgehog owl seagull squirrel horse spider bee snail fridge toilet bath mirror attic basement garden shed castle prison
office meeting spreadsheet email password selfie phone wifi karaoke disco funeral wedding birthday holiday diet gym sweat nap
dream secret lie regret tax receipt bin tea coffee gravy butter trousers pants slippers hat kilt crown tiara beans chips cake
pie toast love fear chaos destiny soul brain belly bum nose tooth
accountant aunt bagel balloon banjo barber bathtub battery beetle bishop blanket blender bouncer brick broccoli bucket budgie
bungalow burrito butler cactus camel candle canoe caravan carrot catapult cauliflower chandelier chef chimney chin chopsticks
cloak coconut coffin compost cookie corgi cousin crab crayon crisps crocodile cucumber cupboard curtain cushion daffodil
dinosaur doughnut dungeon earwig egg eyebrow fairy feather fish-finger flamingo flannel fork fox frog gnome goblin goldfish
gorilla granny grandad hairdresser hammock hedge helicopter hippo hoover hotdog iceberg igloo jacuzzi jam kebab ketchup kitten
koala ladder lasagne lettuce lighthouse lobster lollipop magician marmalade meatball mermaid microwave milkman monk monkey mop
mushroom nugget octopus omelette orangutan otter oven pancake parrot parsnip pasta peacock pelican pensioner piano pillow
pineapple pizza plumber poodle porridge postman pudding pumpkin puppet quiche rabbit raccoon radiator rhubarb robin
rollercoaster rubbish sardine scarecrow scone shark sheep sheriff skeleton skunk snowman sponge sprout stew sumo sunbed swan
taxi teapot teddy tiger toad toenail tortoise towel trampoline troll tuba turnip unicorn wardrobe wasp waiter weasel whale
wheelbarrow wombat yacht yoghurt zebra roundabout motorway car-park supermarket queue Monday Tuesday Friday weekend midnight
breakfast brunch dinner picnic barbecue pyjamas onesie sunglasses handbag wallet knickers dressing-gown husband wife boyfriend
girlfriend bestie stranger influencer podcast hashtag playlist sat-nav remote charger laptop printer parcel caravan tent
festival pub quiz bingo raffle jigsaw scarf mittens jumper cardigan wellies flip-flops leggings hoodie tracksuit
`));

export const VERBS = uniq(w(`
eat lick sniff kiss hug slap steal hide bury sell marry divorce haunt worship ignore forget remember cry scream whisper sing
dance wobble explode melt sneeze burp sleep run crawl wiggle juggle knit bake fry boil freeze shave tickle adopt betray forgive
confess panic pray vote invent destroy fix break borrow lose find chase smell fear want need love hate toot honk yell gargle
moonwalk cuddle overthink google text ghost
adore annoy apologise argue babysit bark bite blame bless blink bounce bribe brush burn catch cheat chew clap climb cook cough
crash dig dive doodle drink drive drool dust escape faint feed fight flirt float flush fly fold gobble gossip growl grumble
hiccup hop hum hunt impress interrupt jiggle jog kick knock laugh launch microwave mime mumble nibble nod nudge order paint
pinch poke polish pout punch purr quack rant recycle rescue roar rub scratch scrub shout shower shuffle skip slurp smash smile
snore snuggle spill spin splash squash squeak squeeze stare stomp stroke sulk swim swipe tango teleport tiptoe trip unfriend
waddle wave wink worry wrestle yawn yodel zoom binge cancel queue stalk photobomb serenade hoard sniffle wrangle
go come get make take give say tell see look know think use ask try call work play walk talk help feel keep begin show hear turn
move live write sit stand pay meet learn change lead watch follow stop speak read add spend grow open win offer buy wait send
build stay fall cut reach fetch deliver swap sprinkle wobble guess pretend promise refuse insist complain behave
`));

export const ADJS = uniq(w(`
soggy damp moist sticky crispy greasy fluffy hairy naked tiny enormous sad angry smug lonely haunted cursed sacred forbidden
illegal ancient elderly sweaty spicy stale mouldy beautiful ugly wobbly suspicious magnificent tragic awkward sleepy grumpy
cheeky posh weird feral majestic emotional legendary rubbery glittery invisible electric nervous holy cosmic lukewarm unhinged
delicious gross golden rusty slippery French Welsh
absolute adorable bald beefy bendy bitter bossy bouncy brave bright bubbly bumpy chubby clumsy cranky crunchy cuddly curly
dainty dodgy dramatic dreamy dusty fancy fizzy floppy fruity funky fuzzy gentle giant gigantic glorious gooey grubby gullible
hungry icy itchy jolly juicy lazy loud lumpy mad mighty mini mysterious nosy nutty peckish petty pointless proper questionable
salty saucy scruffy shiny shy silly slimy smelly sneaky soft sparkly squishy stinky stroppy sunny swanky tacky tasty tipsy
toxic trashy tubby unlucky vague velvet wild wise wonky zesty British Scottish Irish Victorian medieval cheap expensive
brand-new second-hand homemade frozen chaotic iconic beige smelly vintage overrated underrated
`));

export const WILD = uniq(w(`
very extremely again forever tonight yesterday never always only almost nobody everybody somebody everything nothing because
unless until after before behind under inside without maybe please sorry oops help yes no why how what who we they he she her
his our their this that was are will can't must should too
probably definitely secretly accidentally actually literally basically totally suddenly quietly loudly badly nearly twice
once every some all more most less like as if then than so but or just still even really quite oh wow hello goodbye darling
mate love sir here there now later soon up down over off out away with for at on by from
`));

const ALL_GENERAL = { nouns: NOUNS, verbs: VERBS, adjs: ADJS };

export const ROOMS = [
  {
    id: "classic", name: "Classic", emoji: "🧲", door: "#BFE3D0", blurb: "The original anything-goes mix",
    words: [],
    prompts: [
      "What I'm really thinking during meetings", "My recurring dream, explained", "The secret my houseplant is keeping",
      "Why the cat keeps staring at the wall", "A fortune cookie you'd hate to open", "The worst thing to say at a wedding",
      "My therapist says my real problem is…", "A new law everyone must follow", "What my dog writes in his diary",
      "The text you regret sending at 2am", "A slogan for a terrible theme park", "Instructions on a haunted shampoo bottle",
      "Your horoscope for tomorrow", "What the toaster whispers at night", "The real reason I was late",
      "A motivational poster for villains", "The opening line of my autobiography", "Advice from a very tired grandmother",
      "The least romantic proposal ever", "A warning label for Mondays", "A breakup letter to your alarm clock",
      "The last thing a robot said before it quit", "A perfume nobody should buy", "A rule I made up as a child",
      "Why the office fridge smells like that", "The fine print in a wizard's contract", "A toast at a seagull's retirement party",
      "The secret ingredient in Nan's soup", "A complaint to the manager of the universe", "The plot of a very boring action film",
      "What I'd shout from a rooftop", "A voicemail from my future self", "Never whisper this to a horse", "My hidden talent",
      "What happens at the sock monster's party", "The first line of a terrible love song", "A Christmas card from your nemesis",
      "Your inner voice at the supermarket", "A ransom note from a hamster", "What the dentist is really thinking",
      "An advert for a gym run by sloths", "The headline that would ruin my week", "What I'll be famous for",
      "A sign you're in the wrong pub", "The plan if zombies come", "How to babysit a dragon", "A riddle with no answer",
      "What the satnav says when it gives up", "A new bank holiday and how to celebrate it", "My mum's biggest worry",
      "Breaking news from the bottom of the sea", "Why the chicken really crossed the road", "The worst flavour of crisps",
      "What the pigeons are planning", "A slogan for my life", "The reason I got banned from the leisure centre",
      "What my fridge magnets say about me", "An honest estate agent's description", "The worst superhero power",
      "What goes on in the staff room", "The spell to make Monday disappear", "My last words, if I'm being honest",
      "A new rule for the family group chat", "The motto on my coat of arms", "What my sofa has seen"
    ]
  },
  {
    id: "politics", name: "Politics", emoji: "🏛️", door: "#C9D3EA", blurb: "Manifestos, U-turns and leaky memos",
    words: w(`vote ballot election minister parliament MP council mayor manifesto policy budget tax referendum debate scandal leak
      memo spin-doctor lobbyist protest placard march speech podium motion committee backbencher cabinet reshuffle coalition
      opposition party campaign rosette leaflet doorstep poll swing-voter recount landslide U-turn promise pledge expenses
      pothole bill law amendment veto summit treaty diplomat embassy ambassador president prime-minister chancellor speaker
      order! austerity red-tape crony elected resign govern heckle spin canvass filibuster hustings constituency`),
    prompts: [
      "The real reason Parliament has a recess", "A campaign slogan for a hamster running for mayor",
      "What politicians whisper after the cameras stop", "A manifesto promise nobody could keep",
      "The worst thing to say in a TV debate", "A new law I'd pass on day one", "What's really in the red briefcase",
      "The leaked memo from the Downing Street cat", "A protest sign for a very small problem", "Why the vote was delayed again",
      "The Prime Minister's secret hobby", "A party political broadcast for pigeons", "What the opposition leader dreams about",
      "The minister's excuse for the expenses", "A referendum question nobody asked for", "The speech a candidate gave by accident",
      "What the spin doctor said next", "A tax I'd happily pay", "The council's plan for the potholes", "A U-turn announcement",
      "What the backbenchers are muttering", "The motto for a brand-new political party", "A heckle from the public gallery",
      "Breaking: the government has banned…", "What MPs really do on their lunch break", "An election leaflet from a ghost",
      "The real reason for the reshuffle", "A diplomatic gift that went wrong", "How to survive Prime Minister's Questions",
      "The world leaders' group chat", "The coalition agreement between cats and dogs", "A victory speech for coming last"
    ]
  },
  {
    id: "sport", name: "Sport", emoji: "⚽", door: "#C2E6B8", blurb: "Half-time talks and dodgy refs",
    words: w(`goal penalty referee VAR offside striker keeper defender manager pundit fan chant stadium pitch trophy medal podium
      sprint marathon relay tackle header volley dribble foul red-card yellow-card bench sub injury-time extra-time half-time
      kit boots shin-pads whistle umpire wicket bowler batter innings ace serve racket shuttlecock darts bullseye snooker cue
      birdie bogey caddie jockey hurdle javelin wrestle boxing glove knockout sweat protein gym-bro squat deadlift lap pit-stop
      champion underdog relegation derby season-ticket mascot cheerleader streaker Olympics nutmeg hat-trick own-goal`),
    prompts: [
      "The manager's half-time team talk", "What the referee really said", "A chant for the worst team in the league",
      "Why I was sent off", "The secret to winning Wimbledon", "An excuse for missing an open goal",
      "What goes on in the changing room", "A brand-new Olympic sport", "The commentator's worst line", "My pre-match ritual",
      "The sponsor nobody wanted", "What the mascot is thinking", "Advice from a darts champion", "The transfer rumour of the year",
      "Why the marathon took nine hours", "A post-match interview cliché", "The real reason we lost on penalties",
      "What the goalkeeper shouts", "A golf rule nobody follows", "My fantasy football team name",
      "The weirdest thing thrown on the pitch", "A Sunday league team's tactics", "Why the cricket was rained off again",
      "The gym bro's life advice", "What the snooker player mutters", "My boxing walk-out entrance",
      "The horse's view of the Grand National", "The new VAR rule", "A pundit's hottest take", "The worst trophy ever designed"
    ]
  },
  {
    id: "grownups", name: "Grown-ups", emoji: "☕", door: "#EADBC8", blurb: "Bills, bosses and adulting",
    words: w(`mortgage rent bills council-tax pension spreadsheet inbox meeting deadline commute overtime payday overdraft budget
      invoice landlord boiler dishwasher laundry DIY flatpack self-checkout parcel neighbour bin-day recycling hangover prosecco
      wine gin decaf back-pain knees reading-glasses group-chat mute unmute appraisal promotion HR team-building away-day
      open-plan hot-desk lanyard meal-deal lunchbox school-run parents'-evening babysitter toddler in-laws insurance warranty
      receipt allotment garden-centre car-boot sensible responsible exhausted stressed adulting procrastinate reply-all
      per-my-last-email quick-chat`),
    prompts: [
      "What I actually do on a work-from-home day", "An email signature that tells the truth", "The real reason I'm tired",
      "My mortgage advisor's terrifying advice", "A hangover cure that definitely doesn't work", "What I say at the self-checkout",
      "Why I didn't reply to your text", "The group chat drama this week", "What my landlord fixed (eventually)",
      "A thing I bought instead of paying a bill", "My excuse for skipping the gym", "What my boss means by 'quick chat'",
      "The DIY project that went wrong", "Small talk at the bus stop", "What I'm cooking with what's left in the fridge",
      "A LinkedIn post nobody needs", "What the dishwasher thinks of me", "My retirement plan", "Signs I'm officially old",
      "The neighbour's parcel situation", "A complaint to the energy company", "Things I've googled at 3am",
      "The reason I left the party early", "What I tell people I do for a living", "My five-year plan",
      "A thank-you note for the free biscuits at work", "What I do when the doorbell rings unexpectedly",
      "The team-building exercise from hell", "The out-of-office reply I wish I could send", "What's in my junk drawer"
    ]
  },
  {
    id: "gaming", name: "Gaming", emoji: "🎮", door: "#D8CBF2", blurb: "Bosses, lag and rage quits",
    words: w(`boss level respawn checkpoint save-file loot XP grind noob pro lag ping controller joystick headset streamer emote
      skin DLC patch bug glitch speedrun cheat-code power-up health-bar mana quest NPC side-quest tutorial cutscene combo
      button-mash rage-quit AFK GG camper sniper tank healer raid guild clan avatar pixel arcade cartridge console high-score
      leaderboard achievement battle-royale lobby matchmaking loot-box microtransaction mod sandbox open-world crafting potion
      sword shield fireball coin gem kart double-jump crouch spawn-camp nerf buff OP`),
    prompts: [
      "The final boss's motivational speech", "A patch note nobody wanted", "What my character does when I'm AFK",
      "The tutorial level of real life", "A loading screen tip", "Why I rage quit", "The lore of a very boring RPG",
      "What the NPC really thinks of you", "A cheat code for real life", "The secret level nobody found",
      "My gamer tag, explained", "What my controller would say if it could talk", "A review of an unplayable game",
      "The side quest I'm stuck on", "A battle royale for grandparents", "The microtransaction of the year",
      "The game over message for Mondays", "What my teammates said on voice chat", "A speedrun strategy for doing the washing",
      "The worst power-up ever", "The rules for the console in our house", "A brand-new character class",
      "What happens in the respawn room", "The achievement I just unlocked", "The plot of a dating sim for robots",
      "A kart racing item that should be banned", "The save file I deleted by accident", "Why it lagged at the worst moment",
      "The loot box contained…", "The cutscene everyone skips"
    ]
  },
  {
    id: "royalty", name: "Royalty", emoji: "👑", door: "#EFDFA6", blurb: "Crowns, corgis and court gossip",
    words: w(`king queen prince princess duke duchess earl baron knight squire lady lord jester butler footman courtier corgi crown
      tiara sceptre orb throne palace castle moat drawbridge tower dungeon banquet ballroom carriage coronation jubilee decree
      heir dynasty empire realm kingdom subjects peasant royal regal majestic noble pompous gracious wave curtsey bow tea
      garden-party flag anthem guard bearskin trumpet fanfare portrait tapestry velvet ermine robe joust tournament ball gown
      slipper one's Your-Majesty off-with-their-heads`),
    prompts: [
      "What the royal butler won't tell anyone", "A royal decree for the whole kingdom", "The crown jewel nobody talks about",
      "The rules for the palace garden party", "What the corgis gossip about", "The coronation went wrong when…",
      "A royal wave tutorial", "What's in the royal handbag", "The jester's best joke", "A knight's job description",
      "The princess's secret talent", "A notice pinned to the palace gates", "The royal family's group chat",
      "What the palace guards are thinking", "Royal etiquette for eating a crumpet", "The dragon the king forgot to slay",
      "A ball invitation with a strange dress code", "What haunts the castle's west wing", "The royal wedding afterparty",
      "The banquet menu", "The heir to the throne's first rule", "A royal portrait gone wrong",
      "The kingdom's new national anthem", "Why the drawbridge is stuck", "What the queen keeps under the throne",
      "The court gossip this week", "A letter from the royal pigeon post", "How to address a duke", "The palace's spare room",
      "The royal tour's most awkward moment"
    ]
  },
  {
    id: "kids", name: "Just for Kids", emoji: "🧸", door: "#FFE48A", blurb: "Silly, safe and family-friendly", kids: true,
    words: w(`teddy dinosaur unicorn dragon robot rocket pirate princess superhero monster fairy wizard puppy kitten bunny hamster
      pony penguin panda giraffe elephant monkey frog duck owl ladybird caterpillar butterfly snail worm octopus shark mermaid
      treasure castle den treehouse playground slide swing trampoline sandpit bouncy-castle balloon kite bubble crayon glitter
      sticker slime paint blocks jigsaw teacher homework lunchbox sandwich apple banana broccoli carrot ice-cream cake cupcake
      biscuit sweets lollipop chocolate pizza chips jelly pancake bedtime pyjamas slippers wellies puddle rainbow snowman sun
      moon star cloud tooth-fairy Father-Christmas birthday party present best-friend granny grandad mum dad brother sister
      baby nap bath bubbles sock shoe hat backpack bus school class dog cat cow pig chicken horse bear lion tiger crocodile
      spaceship alien ghost pumpkin bike scooter football tractor train digger fire-engine
      giggle wiggle jump hop skip run dance sing laugh hide seek tickle cuddle share play build draw splash fly roar zoom
      wobble bounce squeak sneeze burp eat sleep swim climb tiptoe stomp wave whisper shout find lose
      big small tiny giant happy silly funny sleepy grumpy brave sparkly fluffy sticky messy noisy quiet magic secret super
      best yummy yucky smelly stinky wobbly squishy shiny spotty stripy purple green pink blue red yellow golden invisible`),
    prompts: [
      "What my teddy does at night", "The best thing to find in a lunchbox", "Why my homework is late",
      "A brand-new flavour of ice cream", "What the dinosaur wants for its birthday", "The rules of my secret den",
      "What the class hamster is thinking", "A superhero with a silly power", "What's at the bottom of the garden",
      "The best sleepover ever", "A song for the school bus", "Why the teacher laughed", "The magic word that opens any door",
      "What unicorns eat for breakfast", "My pet monster's name and why", "A new playground game", "What the moon does all day",
      "The treasure map says…", "A recipe for a giant's sandwich", "What my shoes would say if they could talk",
      "The best present ever", "Why the dog ran off with my sock", "A spell to make broccoli taste nice",
      "What happens when the toys come alive", "My robot's first words", "The silliest school rule", "Where lost socks go",
      "A letter to Father Christmas", "The tooth fairy's secret", "Things to do on a rainy day", "If I ruled the school for a day",
      "What the snowman wished for"
    ]
  },
  {
    id: "weather", name: "Weather", emoji: "🌦️", door: "#BEE1F7", blurb: "Drizzle, heatwaves and forecasts",
    words: w(`rain drizzle downpour storm thunder lightning hail sleet snow blizzard frost fog mist cloud sunshine heatwave drought
      flood puddle umbrella wellies raincoat anorak sun-cream sunburn barbecue breeze gale gust hurricane tornado monsoon
      rainbow forecast forecaster cold-front warm-front pressure humid muggy chilly freezing boiling scorching damp soggy grey
      gloomy bright sunny windy breezy overcast icy slushy snowflake snowman sledge icicle thermometer degrees bank-holiday
      summer autumn winter spring seaside deckchair windbreak sideways weather-app`),
    prompts: [
      "Tonight's forecast, read by a pirate", "Why the barbecue was rained off", "An apology from the British summer",
      "What the clouds are gossiping about", "A weather warning for my mood", "What the snowman said before melting",
      "Why it's always windy at the bus stop", "The forecast for my love life", "How to survive a British heatwave",
      "What my umbrella thinks of me", "A complaint letter to the rain", "The rainbow's secret", "Why the weather presenter quit",
      "A postcard from a hurricane", "The fog's dating profile", "A lightning bolt's to-do list",
      "The sun's excuse for not turning up", "What thunder is really shouting", "A packing list for a British beach day",
      "Why the weather app lies", "A motivational poster for drizzle", "What the frost wrote on my windscreen",
      "How to make small talk about the weather", "The snow day plan", "The worst place to be caught in a storm",
      "A poem by a puddle", "What the seagull thinks of the sea breeze", "The heatwave's list of demands",
      "The secret life of a raindrop", "What I wear when it's 'a bit nippy'"
    ]
  },
  {
    id: "books", name: "Books", emoji: "📚", door: "#EDD3C4", blurb: "Plot twists and overdue fines",
    words: w(`novel chapter page prologue epilogue plot twist hero villain sidekick narrator author poet library librarian bookshop
      bookmark spine cover blurb paperback hardback ebook audiobook bestseller sequel trilogy saga fairy-tale
      once-upon-a-time happily-ever-after detective mystery clue suspect romance thriller horror sci-fi fantasy memoir diary
      poem rhyme limerick sonnet quill ink typewriter manuscript publisher editor critic review footnote index dictionary
      overdue shh book-club cosy cliffhanger plot-hole moral fable legend myth quest orphan governess heroine tragic epic gothic
      the-end`),
    prompts: [
      "The first line of my bestselling novel", "A self-help book nobody should buy", "What the librarian is really thinking",
      "A plot twist for a bedtime story", "The blurb on the back of my autobiography", "Why the book club ended in tears",
      "A cookbook written by a dragon", "The villain's big monologue", "The last line of a terrible romance novel",
      "A children's book that went too dark", "A footnote nobody reads", "What my bookmark has seen",
      "The detective solved it because…", "A chapter title from my life", "A review on the back of a boring book",
      "A poet's shopping list", "The sequel nobody asked for", "What happens in the second-hand bookshop after dark",
      "A spell from a forgotten book", "The moral of the story is…", "My e-reader's complaint",
      "A fairy tale with a modern twist", "The book I pretend to have read", "A dedication page that says too much",
      "The one rule in a dystopian novel", "What Sherlock Holmes found in the fridge", "An overdue library book's excuse",
      "The title of my cosy mystery", "A pirate's logbook entry", "The plot hole nobody noticed"
    ]
  },
  {
    id: "space", name: "Space", emoji: "🚀", door: "#C6CBEE", blurb: "Aliens, rockets and black holes",
    words: w(`rocket astronaut alien UFO planet moon star galaxy nebula comet asteroid meteor black-hole wormhole orbit gravity
      zero-gravity spacesuit helmet satellite space-station rover Mars Jupiter Saturn Pluto Venus Mercury Neptune sun
      supernova constellation telescope launch countdown blast-off mission-control lift-off airlock oxygen tractor-beam laser
      cosmonaut light-year spaceship flying-saucer crater lunar solar cosmic interstellar galactic stardust martian earthling
      probe signal teleport abduct float drift crash-land Houston space-food`),
    prompts: [
      "The first words spoken on Mars", "What aliens say about us", "An astronaut's packing list", "Mission control's worst message",
      "An advert for space tourism", "What the moon thinks of us", "The black hole's dating profile",
      "Why the rocket launch was delayed", "The intergalactic takeaway menu", "A postcard from Saturn",
      "What the space station smells like", "The UFO sighting report", "A rule for the first Mars colony", "Pluto's complaint",
      "An alien's review of Earth", "What the robot rover found", "The countdown went wrong at…", "Space hotel house rules",
      "The constellation I just discovered", "Galactic news headline", "What astronauts dream about", "The comet's travel diary",
      "How to make friends with an alien", "A message to send into deep space", "The sun's retirement speech",
      "A warning sign on the airlock door", "A horoscope for a satellite", "Why the aliens left early", "Zero-gravity cooking tips",
      "What's really on the dark side of the moon"
    ]
  },
  {
    id: "paranormal", name: "Paranormal", emoji: "👻", door: "#CFC8DB", blurb: "Ghosts, curses and things that go bump",
    words: w(`ghost spirit phantom poltergeist ghoul banshee zombie vampire werewolf witch warlock demon spectre skeleton mummy
      goblin troll Bigfoot yeti Nessie alien UFO haunted cursed creepy spooky eerie possessed ouija séance tarot crystal-ball
      psychic medium exorcist ghost-hunter orb cobweb coffin crypt graveyard tombstone cauldron broomstick potion spell hex
      curse candle full-moon howl moan rattle chains creak attic cellar shadow footsteps whisper scream bump boo! Halloween
      pumpkin black-cat raven bat fangs garlic stake portal afterlife beyond`),
    prompts: [
      "A dating profile for a ghost", "What the ghost in my attic wants", "A review of a haunted house", "A séance message from Nan",
      "The vampire's skincare routine", "What the werewolf does at full moon", "A ransom note from Bigfoot",
      "The poltergeist's complaint", "The crop circle says…", "What the ouija board spelled out", "A ghost hunter's worst night",
      "The haunted doll's diary", "Why the lights keep flickering", "The zombie's job interview", "The witch's shopping list",
      "How to survive a haunted hotel", "The Loch Ness Monster's excuse", "The cursed thing I bought online",
      "A lullaby for sleepless vampires", "What the psychic saw in my future", "The alien abduction report", "A spell gone wrong",
      "Halloween house rules", "The banshee's karaoke song", "The mummy's unwrapping party", "What's really under the bed",
      "The ghost's unfinished business", "A tarot card nobody wants to draw", "The creepy noise was actually…",
      "The graveyard's neighbourhood watch"
    ]
  },
  {
    id: "afterdark", name: "After Dark", emoji: "🌶️", door: "#F4B9C8", blurb: "Cheeky questions for over-18s", adult: true,
    words: w(`flirt snog kiss cuddle wink tease seduce date first-date blind-date dating-app swipe match ghosted ex crush fling
      hook-up walk-of-shame morning-after hangover tipsy drunk shots tequila prosecco cocktail nightclub dancefloor taxi kebab
      hen-do stag-do naughty cheeky saucy spicy frisky steamy flirty sultry sexy hot bedroom lingerie suspenders
      fluffy-handcuffs whipped-cream massage oil candles hot-tub skinny-dip nudist naked birthday-suit bum booty thong boxers
      pillow-talk safe-word honeymoon toyboy cougar sugar-daddy lipstick love-bite romance affair scandal regret commitment
      bachelor wedding-night bed sheets spoon tango strip-poker dare truth spin-the-bottle body-shots one-night-stand
      friends-with-benefits situationship red-flag rizz`),
    prompts: [
      "The worst chat-up line ever", "My dating app bio, but honest", "What I'm really thinking on a first date",
      "The walk of shame, explained", "A text you shouldn't send after six drinks", "The hen do went wrong when…",
      "The stag do's best-kept secret", "My love language is…", "A brutally honest wedding vow", "What the hotel walls heard",
      "The real reason we broke up", "A safe word that's a terrible idea", "What happens at the office Christmas party",
      "My ex's new partner is…", "The morning-after excuse", "An honest review of last night",
      "The cocktail menu at a very naughty bar", "What my bedside drawer says about me", "A strip poker rule nobody agreed to",
      "The best excuse for being caught out", "What to whisper in someone's ear", "A cheeky toast at a divorce party",
      "The flirtiest thing a ghost could say", "My spicy secret talent", "The dress code for an adults-only party",
      "What you should never say in the bedroom", "The honeymoon went wrong because…", "An autocorrect fail I can't take back",
      "My biggest red flag", "The rules of our situationship"
    ]
  },
  {
    id: "food", name: "Food", emoji: "🍕", door: "#F7D3B0", blurb: "Snacks, sauces and kitchen disasters",
    words: w(`pizza burger chips curry noodles pasta sandwich toastie sausage bacon omelette pancake waffle cupcake biscuit
      doughnut custard gravy ketchup mustard pickle cheese butter jam honey peanut-butter marmite avocado banana mango
      sprout broccoli carrot potato tomato onion garlic chilli spice salt pepper sugar flour dough recipe chef cook baker
      waiter takeaway delivery menu leftovers buffet picnic barbecue oven microwave toaster kettle frying-pan spatula whisk
      bake fry boil roast grill stir chop slice nibble gobble munch slurp crunchy crispy gooey sizzling spicy sweet sour
      tasty hungry greedy soggy burnt delicious yummy brunch`),
    prompts: [
      "The secret ingredient in my famous recipe", "A review of the worst restaurant in town", "What the chef shouts when the kitchen's on fire",
      "A pizza topping that should be illegal", "The takeaway driver's honest opinion", "My last meal would be…",
      "A menu item that sounds posh but isn't", "What the leftovers say at midnight", "The worst thing to find in a soup",
      "A cookery show that went terribly wrong", "Advice from a grumpy sausage", "The real reason the cake sank",
      "A sandwich named after me", "What the toaster thinks about breakfast", "The most dramatic thing a pancake has done",
      "A warning on a packet of very hot crisps", "Why the buffet was closed", "The waiter whispered…",
      "A new flavour of ice cream nobody wants", "What my fridge light sees at night", "The secret of a perfect cuppa",
      "A diet that lasted one afternoon", "The barbecue went wrong when…", "A food blogger's most pretentious sentence",
      "Why the chips are always cold", "A TV chef's catchphrase", "What the gravy boat is plotting",
      "The recipe my gran took to the grave", "A school dinner that scared everyone", "Why I got banned from the all-you-can-eat",
      "An honest label on a jar of pickles", "The snack that ruined my day"
    ]
  },
  {
    id: "movies", name: "Movies & TV", emoji: "🎬", door: "#D9C3E8", blurb: "Plot holes, cliffhangers and bad reboots",
    words: w(`movie film cinema popcorn trailer sequel prequel remake reboot blockbuster premiere director actor actress star
      extra stunt script scene take cut action camera lights screen subtitles soundtrack credits cameo plot-twist cliffhanger
      hero villain sidekick detective spy zombie robot dinosaur superhero wizard pirate cowboy alien sitcom soap drama
      reality-show quiz-show talent-show binge-watch remote couch spoiler finale season episode channel streaming Oscar
      trophy red-carpet autograph paparazzi fame dramatic hilarious terrifying epic cheesy cringe iconic legendary
      rewind pause rewatch applaud`),
    prompts: [
      "The tagline of a film nobody should watch", "A plot twist that ruins everything", "The worst superhero's origin story",
      "What the villain says in the sequel", "A review of a film I've never seen", "A soap opera storyline that got out of hand",
      "The title of a cheesy romcom", "What the director whispered to the actor", "My acceptance speech at the Oscars",
      "A new reality show nobody asked for", "The spoiler I couldn't keep to myself", "What happens after the credits",
      "A blockbuster starring my cat", "The trailer voice-over for my week", "Why the remake was a mistake",
      "A line from a very bad disaster movie", "What the stunt double really thinks", "The sitcom that should never be made",
      "A film set entirely in a lift", "Why the hero never calls for help", "A cliffhanger at the end of the season",
      "My character's catchphrase", "The worst thing to shout in a cinema", "A talent show act that went wrong",
      "A deleted scene that was deleted for good reason", "A dinosaur's audition tape", "The popcorn's review of the film",
      "The plot of a disaster movie about my morning", "What the paparazzi found in my bin", "An action hero's most useless gadget",
      "A voiceover for a nature documentary about my family", "Why the sequel is always worse"
    ]
  },
  {
    id: "pets", name: "Pets", emoji: "🐶", door: "#F1D9C0", blurb: "Cats, dogs and suspicious hamsters",
    words: w(`dog puppy cat kitten hamster rabbit goldfish parrot budgie tortoise guinea-pig pony horse hen duck pigeon
      squirrel hedgehog spider snail lead collar kennel basket cage bowl biscuit treat bone ball stick toy scratching-post
      litter-tray fur whiskers paw claw tail beak wing feather fluff vet walkies fetch roll-over sit stay bark meow woof
      purr squeak tweet hiss chew dig scratch lick sniff wag nap cuddle zoomies cute naughty fluffy sleepy muddy loyal
      grumpy playful clever dribble hairball`),
    prompts: [
      "What my dog thinks about all day", "The cat's secret double life", "A complaint from the hamster in the wheel",
      "What the parrot repeated at the worst moment", "The real reason the sofa is destroyed", "A diary entry from a goldfish",
      "What the vet says when I walk in", "My pet's dating profile", "Why the dog ate the homework",
      "A strongly worded letter from a cat", "A rule the dog made for the house", "The pigeon's plan for world domination",
      "What the tortoise is thinking very slowly", "An advert for the world's laziest cat", "The zoomies, explained",
      "A pet shop sign that says too much", "What the squirrels discuss in the garden", "The reason I am always late for walkies",
      "A dog's review of the postman", "A message from the rabbit at the bottom of the garden", "What the budgie says to the mirror",
      "My pet's biggest fear", "The cat's view of Mondays", "A speech at the hamster's retirement",
      "The dog park's most gossiped-about secret", "Instructions for bathing a cat", "What the fish sees through the glass",
      "A pet that should not be allowed", "Why the horse said no", "A pup's first day at school",
      "A cat's shopping list", "The hedgehog's holiday plans"
    ]
  },
  {
    id: "music", name: "Music", emoji: "🎸", door: "#F2C9D2", blurb: "Bad lyrics, worse bands and encores",
    words: w(`song band singer guitar drums piano violin trumpet saxophone microphone speaker headphones concert gig festival
      stage encore backstage roadie groupie fan superstar rockstar DJ remix album single chart hit lyrics chorus verse
      melody rhythm beat bass solo duet choir orchestra conductor karaoke busker jukebox playlist vinyl cassette
      radio tune hum sing shout strum drum dance jam rock pop rap disco opera jazz blues folk punk metal loud quiet
      catchy off-key flat sharp groovy funky smooth soulful noisy tuneful encore`),
    prompts: [
      "The title of my band's first album", "The worst lyric in a love song", "What the drummer is really thinking",
      "A band name for a group of pensioners", "My karaoke song and why it went wrong", "The chorus of a very sad song about toast",
      "What the busker said to the pigeon", "A review of the loudest gig ever", "The secret message in a backwards record",
      "The rockstar's rider demands", "A tune stuck in my head forever", "What the choir whispered before the solo",
      "The first line of a protest song about Mondays", "A festival toilet's diary entry", "A new music genre I just invented",
      "Why the band split up", "The conductor's angriest tweet", "What the guitar says when it's out of tune",
      "A song that should never be played at a wedding", "My walk-on music", "An opera about a lost sock",
      "The DJ's worst announcement", "A music teacher's greatest fear", "The headline when the band reunited",
      "What the jukebox plays when no one is looking", "A lullaby from a heavy metal band", "The encore nobody asked for",
      "My neighbour's drum solo, reviewed", "The saxophone's big secret", "A playlist for the worst road trip",
      "A song title made of only vegetables", "The roadie's tell-all book"
    ]
  }
];

if (XMAS_ON) ROOMS.splice(1, 0, XMAS_ROOM); // xmas: second in the list, until 30 Dec
// Add the 1.2 questions to each room (dropping any duplicates).
for (const r of ROOMS) {
  const have = new Set(r.prompts.map(p => p.toLowerCase()));
  for (const p of MORE_PROMPTS[r.id] || []) if (!have.has(p.toLowerCase())) { have.add(p.toLowerCase()); r.prompts.push(p); }
}

export const ROOM_BY_ID = Object.fromEntries(ROOMS.map(r => [r.id, r]));
export const roomOf = id => ROOM_BY_ID[id] || ROOM_BY_ID.classic;

// Kid-safe extras, used only in Just for Kids alongside that room's own words.
const KID_WILD = w(`very again forever tonight never always only almost nobody everybody everything nothing because after before
  behind under inside maybe please sorry oops help yes no why how what who we they he she her his our this that was are will
  can't must too suddenly quietly loudly secretly really so but or then with for on up down`);

// Deal one round's magnets for a room. Everyone in the room gets the same deal.
export function deal(roomId, rnd, opts = {}) {
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const take = (a, n, used) => {
    const out = [];
    for (const x of shuffle(a)) { if (out.length >= n) break; if (!used.has(x.toLowerCase())) { used.add(x.toLowerCase()); out.push(x); } }
    return out;
  };
  const room = roomOf(roomId);
  const used = new Set([...GLUE, ...PUNCT].map(x => x.toLowerCase()));
  const cheekyOn = !room.kids && opts.cheeky !== false;
  const cheeky = cheekyOn ? take(CHEEKY, room.adult ? 8 : 5, used) : [];
  let words;
  // Every deal now guarantees a spread of connectives, imperatives and verbs
  // (before 1.3 there were far too few to build a proper sentence).
  if (room.kids) {
    words = [...GLUE, ...take(room.words, 26, used), ...take(KID_WILD, 8, used), ...take(CONNECT, 9, used),
      ...take(KID_IMPERATIVES, 5, used), ...take(KID_VERBS, 8, used)];
  } else if (!room.words.length) {
    words = [...GLUE, ...take(CONNECT, 10, used), ...take(IMPERATIVES, 5, used), ...take(ALL_GENERAL.verbs, 13, used),
      ...take(ALL_GENERAL.nouns, 12, used), ...take(ALL_GENERAL.adjs, 7, used), ...take(WILD, 6, used)];
  } else {
    words = [...GLUE, ...take(room.words, 14, used), ...take(CONNECT, 10, used), ...take(IMPERATIVES, 5, used),
      ...take(ALL_GENERAL.verbs, 10, used), ...take(ALL_GENERAL.nouns, 6, used), ...take(ALL_GENERAL.adjs, 5, used), ...take(WILD, 5, used)];
  }
  // Punctuation goes at the end of the tray so it's always easy to find.
  return [...shuffle([...words, ...cheeky]), ...PUNCT];
}

export const BANK_SIZE = uniq([...GLUE, ...PUNCT, ...CHEEKY, ...NOUNS, ...VERBS, ...ADJS, ...WILD, ...KID_WILD, ...CONNECT, ...IMPERATIVES, ...KID_VERBS, ...ROOMS.flatMap(r => r.words)]).length;

// Multi-word magnets are stored with hyphens ("ice-cream") and shown with
// spaces ("ice cream"), except words that really are hyphenated.
const KEEP_HYPHEN = new Set(["u-turn", "sci-fi", "hat-trick", "half-time", "extra-time", "injury-time", "own-goal", "second-hand",
  "brand-new", "spin-doctor", "double-jump", "rage-quit", "power-up", "side-quest", "cheat-code", "light-year", "blast-off",
  "lift-off", "loot-box", "save-file", "health-bar", "hook-up", "pit-stop", "red-card", "yellow-card", "gym-bro", "spawn-camp",
  "flip-flops", "sat-nav", "self-checkout", "flatpack", "car-boot", "reply-all", "one-night-stand", "e-reader", "x-ray"]);
export const label = word => {
  const s = String(word);
  if (s.startsWith("-") || KEEP_HYPHEN.has(s.toLowerCase())) return s;
  return s.replace(/(?<=\S)-(?=\S)/g, " ");
};

// ---------- AI players ----------
// Computer players build real sentences out of one round's magnets.
// Each room gives them a personality: their own sentence shapes, favourite words,
// way of finishing a sentence and a crew of themed names. (Before 1.5 they just threw
// random magnets together, which made no sense.)

const NOUN_SET = new Set(NOUNS), VERB_SET = new Set([...VERBS, ...KID_VERBS]), ADJ_SET = new Set(ADJS);
const ADVERBS = new Set(w(`probably definitely secretly accidentally actually literally basically totally suddenly quietly loudly
  badly nearly really quite forever always never`));
// Imperatives that can't be followed by "the thing" (go the moon?), or that need a bit more.
const INTRANS = new Set(w(`go come wait relax behave hurry sit stand jump listen enjoy be do beware never let put think look`));
// Verbs that can't take an object ("I look a librarian" doesn't work), and the mild insults
// that are fine to throw around in any room (the ruder cheeky words only appear in After Dark).
const INTRANS_V = new Set(w(`look listen wait stand sit jog live work walk talk fall stay hurry crawl sleep cry scream sneeze burp melt
  explode wobble swim hop skip jump zoom yawn snore sulk faint float drift dive wiggle giggle laugh bounce squeak run dance sing howl moan
  creak procrastinate chant sweat squat curtsey bow joust flirt wink panic hide arrive happen exist appear apologise cough gargle hiccup yodel quack bark purr roar worry overthink pray whisper`));
const SOFT_INSULTS = new Set(w(`prat plonker pillock wally git sod wazzock turd bugger minger`));
const BASE_TPL = [
  "{SA} {s} {N}",
  "I {v} {N} [and|but|because] you {v} {N}",
  "{i} {N} !",
  "{I} [and|then] {i} {N} !",
  "{S} is {a} [and|but] {S} is {a}",
  "{N} [will|can|must|should|would|could] {v} {N}",
  "why is {S} [so|too|very] {a} ?",
  "[I|you] {x?} {v} {N}",
  "if [I|you] {v} {N} then {N} [will|can|must] {u}",
  "{S} is [in|on|under] {N}",
  "do not {v} {N} !",
  "you {a} {c} !",
  "{x} {S} {s} {N}",
  "{S} {s} {N} [in|on|under] {N}"
];
const PERSONA = {
  classic: { open: w("oh wow hello oops sorry mate"), end: ["!", "?", "."], verbs: [], adjs: [], tpl: [
    "my {n1} is {a} [and|but] your {n1} is {a} !", "what {Z} !", "{i} {N} [or|and] I [will|can|must] {v} {N} !",
    "{SA} is {x?} {a} [and|but] I {v} {N}"] },
  politics: { open: w("order! sorry please hello sir"), end: [".", "!", "."], verbs: w("vote resign govern heckle spin canvass filibuster promise pledge march protest campaign debate veto"), adjs: w("elected"), tpl: [
    "I will {v} {N} [and|but] not {v} {N} .", "I [promise|pledge] to {v} {N} [and|but] not {v} {N} .",
    "my {n1} is {a} [and|but] your {n1} is {x?} {a} .", "[we|they] [will|must|can] {v} {N} [and|but] not {v} {N} .",
    "I am {a} [and|but] my {n1} [will|can|must] {v} {N} .", "{x} {S} {W} {N} .", "{N} [must|should|will] {v} {N} [or|and] {S} [will|must] {u} ."] },
  sport: { open: w("wow oh mate hello"), end: ["!", "!", "."], verbs: w("tackle dribble volley sprint chant serve wrestle sweat squat"), adjs: [], tpl: [
    "what {Z} !", "{S} [is|was] {a} [because|when|while] {S} {s} {N} !", "{S} {W} {N} [in|on|under] {N} !",
    "I [will|can|must] {v} {N} [and|but] {S} [will|can|must] {v} {N} !", "{i} {N} [or|and] {i} {N} !"] },
  grownups: { open: w("sorry oops please hello oh"), end: [".", "?", "."], verbs: w("procrastinate mute unmute"), adjs: w("sensible responsible exhausted stressed"), tpl: [
    "I [am|was] {a} [because|and|but] my {n1} is {a} .", "[why|how] [do|did|can] [I|we|they] {v} {N} ?",
    "I [should|must|can|will] {v} {N} [after|before|when|if] {S} {s} .", "{i} {N} [or|and] I [will|can|must] {v} {N} .",
    "{S} is {a} [and|but] I {v} {N} .", "{x} I {v} {N} [but|and] {S} is {a} ."] },
  gaming: { open: w("GG wow oh hello"), end: ["!", "!", "?"], verbs: w("respawn grind button-mash rage-quit speedrun nerf buff crouch spawn-camp craft"), adjs: w("OP"), tpl: [
    "{i} {N} [and|then] {v} {N} !", "I [will|can|must] {v} {N} [and|then] {v} {N} !", "{S} is {a} [so|because|and] I {v} {N} !",
    "[you|I] {v} {N} [and|but] {S} {s} !", "{S} {W} {N} !", "{N} [will|can|must] {v} {N} [if|when|because] I {v} {N} !"] },
  royalty: { open: w("Your-Majesty off-with-their-heads hello sir darling"), end: ["!", ".", "!"], verbs: w("wave curtsey bow joust decree"), adjs: w("royal regal majestic noble pompous gracious"), tpl: [
    "{i} {A} !", "we are not {a} !", "{SA} {W} {N} [in|on|under] {N} .", "I {v} {N} [and|because] {S} [is|was] {a} !",
    "{S} is not {a} [and|but] I {v} {N} !", "[we|I] [will|must|should|can] {v} {N} [and|but] {S} [will|must] {u} !"] },
  kids: { open: w("hello wow oops please yes"), end: ["!", "!", "!"], verbs: [], adjs: w("big small tiny giant happy silly funny sleepy grumpy brave sparkly fluffy sticky messy noisy quiet magic secret super best yummy yucky smelly stinky wobbly squishy shiny spotty stripy purple green pink blue red yellow golden invisible"), tpl: [
    "my {n1} is {a} [and|so|but] I {v} {N} !", "[you|I] [can|will|must] {v} {N} !", "{i} {N} [and|then] {i} {N} !",
    "I [am|was] {a} [and|but|so] I {v} {N} !", "what {Z} !", "{SA} {s} {N} !"] },
  weather: { open: w("oh wow hello"), end: ["!", ".", "!"], verbs: w("rain drizzle storm thunder hail snow"), exclusive: true, adjs: w("humid muggy chilly freezing boiling scorching damp soggy grey gloomy bright sunny windy breezy overcast icy slushy"), tpl: [
    "it {R} [on|in|under] {N} !", "it [is|was] {a} [and|but|so] {S} [is|was] {a} !", "[I|you] [will|can|must] {v} {N} [when|if|because] it {R} !",
    "it {R} [and|but] {S} is {a} !", "{i} {N} [because|or|and] it {R} !", "{x} it {R} [on|in] {N} ."] },
  books: { open: w("once-upon-a-time shh hello oh"), skip: ["the-end"], end: [".", ".", "!"], verbs: w("rhyme review"), adjs: w("tragic epic gothic cosy"), tpl: [
    "once-upon-a-time {SA} {s} {N} .", "{S} [is|was] {a} [and|but] {S} {s} .", "[I|you] {v} {N} [and|but] {S} [is|was] {a} .",
    "{x} {S} {W} {N} .", "what {Z} !", "{i} {N} [or|and] {i} {N} ."] },
  space: { open: w("hello wow oh"), end: ["!", "!", "."], verbs: w("launch orbit teleport abduct float drift"), adjs: w("lunar solar cosmic interstellar galactic martian"), tpl: [
    "Houston , {S} is {a} !", "{SA} {s} {N} [in|on|under] {N} !", "[I|we] [will|can|must] {v} {N} [to|in|on] {N} !",
    "{i} {N} [and|then] {v} {N} !", "{S} {W} {N} [in|on|under] {N} !", "{x} {S} {W} {N} !"] },
  paranormal: { open: w("boo! oh hello sorry"), end: ["!", "!", "."], verbs: w("haunt howl moan rattle creak scream curse hex bump"), adjs: w("haunted cursed creepy spooky eerie possessed"), tpl: [
    "{SA} {x?} {R} [in|on|under] {N} !", "beware {A} !", "I {v} {A} [because|and|but] it {s} !", "[you|I] [will|can|must] {v} {N} [in|under|on] {N} !",
    "{i} {A} [or|and] {S} {W} {N} !", "{x} {S} {W} {N} !", "{SA} {W} {N} ."] },
  food: { open: w("yum oh hello sorry please"), end: ["!", "!", "."], verbs: w("bake fry boil roast grill stir chop slice nibble gobble munch slurp"), adjs: w("tasty hungry greedy soggy burnt delicious yummy crispy gooey sizzling"), tpl: [
    "my {n1} is {a} [and|but] your {n1} is {a} !", "I [will|can|must] {v} {N} [and|then] {v} {N} !", "{S} is {a} [because|and|but] I {v} {N} !", "{i} {N} [or|and] {i} {N} !"] },
  movies: { open: w("action cut wow oh hello"), end: ["!", ".", "!"], verbs: w("applaud rewind pause rewatch"), adjs: w("dramatic hilarious terrifying epic cheesy iconic legendary"), tpl: [
    "{SA} {s} {N} [in|on|under] {N} !", "[I|you] {v} {N} [and|but] {S} [is|was] {a} !", "in a world where {S} {s} {N} !", "{S} is {a} [and|but] {S} {s} {N} !"] },
  pets: { open: w("woof meow hello oh wow"), end: ["!", "!", "."], verbs: w("fetch bark purr chew dig scratch lick sniff wag nap cuddle"), adjs: w("cute naughty fluffy sleepy muddy loyal playful clever"), tpl: [
    "my {n1} is {a} [and|but] I {v} {N} !", "I [will|can|must] {v} {N} [and|then] {v} {N} !", "{SA} {s} {N} [in|on|under] {N} !", "{i} {N} [and|then] {i} {N} !"] },
  music: { open: w("one-two hello oh wow yeah"), end: ["!", "!", "."], verbs: w("sing strum drum jam shout hum dance"), adjs: w("catchy off-key flat sharp groovy funky smooth soulful noisy tuneful"), tpl: [
    "{S} is {a} [and|but] I {v} {N} !", "I [will|can|must] {v} {N} [and|then] {v} {N} !", "{i} {N} [and|then] {i} {N} !", "{SA} {s} {N} [in|on|under] {N} !"] },
  afterdark: { open: w("darling hello oh wow mate sorry oops"), end: ["?", "!", "!"], verbs: w("flirt snog kiss cuddle wink tease seduce swipe match dare spoon"), adjs: w("naughty cheeky saucy spicy frisky steamy flirty sultry sexy hot tipsy drunk naked"), tpl: [
    "you are {a} [and|but] I {v} {N} !", "I am {a} [and|but] you {v} {N} ?", "[do|did|can|will] you {v} {N} [or|and] {N} ?",
    "{S} is {x?} {a} [and|but] {S} is {x?} {a} !", "my {c1} is {a} [and|but] your {c1} is {a} !", "{i} {N} [and|then] {i} {N} !",
    "{x} {S} {W} {N} ?", "{S} {W} {N} [in|on|under] {N} !", "why [do|did|can] you {v} {N} ?",
    "{C} {W} {N} [in|on|under] {N} !", "[you|I] {x?} {v} {C} ?", "{i} {C} [and|then] {i} {N} !", "you {a} {c} [and|but] I {v} {C} !",
    "you are {a} [and|but] your {c1} is {a} !", "{x} {C} {W} {N} !"] }
};
if (XMAS_ON) PERSONA.xmas = XMAS_PERSONA; // xmas

// A crew of everyday first names for the computer players in each room.
const CREW = {
  classic: w("Maya Liam Priya Jack Zoe"), politics: w("Margaret Dominic Harriet Nigel Aisha"),
  sport: w("Danny Chloe Marcus Sam Imogen"), grownups: w("Brenda Gary Dave Michelle Pat"),
  gaming: w("Kai Jordan Riley Tyler Mia"), royalty: w("Henry Eleanor Charles Victoria Edward"),
  kids: w("Ollie Lily Max Ruby Freddie"), weather: w("Autumn Jasper Skye Rory Summer"),
  books: w("Jane Oliver Emily Edmund Charlotte"), space: w("Luna Neil Carl Sally Gene"),
  paranormal: w("Raven Vincent Lenore Edgar Willa"), afterdark: w("Jade Rocco Scarlett Vince Roxy"),
  food: w("Rosie Marco Tilly Bernard Poppy"), movies: w("Orson Greta Spike Nora Hugo"),
  pets: w("Bella Buddy Molly Toby Daisy"), music: w("Ziggy Stevie Billie Elton Dolly")
};
if (XMAS_ON) CREW.xmas = XMAS_CREW; // xmas
const CREW_COLOURS = [7, 5, 2, 3, 8];
export const botCrew = roomId => (CREW[roomOf(roomId).id] || CREW.classic).map((n, i) => ({ n, c: CREW_COLOURS[i % CREW_COLOURS.length] }));

const isPlural = t => /[^su]s$/i.test(t);
const isProper = t => /^[A-Z][a-z]/.test(t);
const safeS = t => /^[a-z]+$/i.test(t) && !/(s|x|z|h|o)$/i.test(t) && !/[^aeiou]y$/i.test(t);

function runTemplate(tpl, ctx) {
  const { set, pools, roomSet, rnd, P } = ctx;
  const used = new Set(); const out = [];
  const pick = a => a[rnd(a.length)];
  const free = (a, f) => a.filter(t => !used.has(t) && (!f || f(t)));
  const favour = a => { const fav = a.filter(t => roomSet.has(t)); return fav.length && rnd(10) < 7 ? pick(fav) : pick(a); };
  const grab = (a, f) => { const l = free(a, f); if (!l.length) return null; const t = favour(l); used.add(t); return t; };
  const lit = x => { if (set.has(x) && !used.has(x)) { used.add(x); return x; } return null; };
  const det = (first, noun) => {
    if (isProper(noun) && first === noun) return [];
    const o = ["the", "my", "your"].filter(d => set.has(d) && !used.has(d));
    if (!/^[aeiou]/i.test(first) && !/^[A-Z]{2,}/.test(first) && !isPlural(noun) && set.has("a") && !used.has("a")) o.push("a", "a");
    if (!o.length) return null; const d = pick(o); used.add(d); return [d];
  };
  const np = (sing, adj, optAdj, nounPool) => {
    const noun = grab(nounPool || pools.n, t => !sing || !isPlural(t)); if (!noun) return null;
    let a = null; if (adj) { a = grab(pools.a); if (!a && !optAdj) return null; }
    const d = det(a || noun, noun); if (!d) return null;
    return [...d, ...(a ? [a] : []), noun];
  };
  const verbS = pool => { if (!set.has("-s") || used.has("-s")) return null; const v = grab(pool.filter(t => !used.has(t) && safeS(t))); if (!v) return null; used.add("-s"); return [v, "-s"]; };
  for (const tok of tpl.split(" ")) {
    let r = null; const opt = tok.endsWith("?}"); const name = tok.replace(/[{}?]/g, "");
    if (tok[0] === "{") {
      switch (name) {
        case "n": { const t = grab(pools.n); r = t && [t]; break; }
        case "n1": { const t = grab(pools.n, t2 => !isPlural(t2)); r = t && [t]; break; }
        case "a": { const t = grab(pools.a); r = t && [t]; break; }
        case "v": { const t = grab(pools.v, t2 => !INTRANS_V.has(t2)); r = t && [t]; break; }
        case "u": { const t = grab(pools.v, t2 => INTRANS_V.has(t2)) || grab(pools.v); r = t && [t]; break; }
        case "s": r = verbS(pools.v); break;
        case "W": r = verbS(pools.R.filter(t => !INTRANS_V.has(t))); break;
        case "R": r = verbS(pools.R); break;
        case "i": { const t = grab(pools.i); r = t && [t]; break; }
        case "I": { const t = grab(pools.I); r = t && [t]; break; }
        case "x": { const t = grab(pools.x); r = t && [t]; break; }
        case "c": { const t = grab(pools.c) || grab(pools.n); r = t && [t]; break; }
        case "c1": { const t = grab(pools.c, t2 => !isPlural(t2)) || grab(pools.n, t2 => !isPlural(t2)); r = t && [t]; break; }
        case "N": r = np(false, false); break;
        case "S": r = np(true, false); break;
        case "A": r = np(false, true, true); break;
        case "C": r = np(true, true, true, pools.c); break;
        case "SA": r = np(true, true, true); break;
        case "Z": {
          const noun = grab(pools.n, t => !/^[aeiou]/i.test(t) && !isPlural(t) && !isProper(t) && !/^[A-Z]{2,}/.test(t));
          if (noun && set.has("a") && !used.has("a")) { used.add("a"); const a = grab(pools.a, t => !/^[aeiou]/i.test(t)); r = a && rnd(2) ? ["a", a, noun] : ["a", noun]; } break;
        }
      }
      if (!r && !opt) return null;
    } else if (tok[0] === "[") {
      const alts = tok.slice(1, -1).split("|"); const optional = alts.includes("");
      const ok = alts.filter(x => x && set.has(x) && !used.has(x));
      if (ok.length) { const x = pick(ok); used.add(x); r = [x]; } else if (!optional) return null;
    } else if (["?", "!", ",", "."].includes(tok)) { const x = lit(tok); if (x) r = [x]; }
    else { const x = lit(tok); if (!x) return null; r = [x]; }
    if (r) out.push(...r);
  }
  return out.length >= 3 ? out : null;
}

// Builds a sentence out of one round's magnets for a computer player, in the voice of the room.
// Returns the magnets in order, ready to send like a human's answer.
export function botAnswer(tiles, rnd, roomId) {
  const room = roomOf(roomId); const P = PERSONA[room.id] || PERSONA.classic;
  const set = new Set(tiles); const roomSet = new Set(room.words);
  const opens = new Set([...P.open, ...(P.skip || [])]); const rverbs = new Set(P.verbs); const radjs = new Set(P.adjs);
  const pools = { n: [], v: [], a: [], i: [], I: [], c: [], x: [], R: [] };
  const suffix = t => /^-(s|ing|ed|ly)$/.test(t);
  for (const t of tiles) {
    if (isPunct(t) || suffix(t) || GLUE.includes(t) || CONNECT.includes(t) || opens.has(t) || /[!']/.test(t) || t === "Your-Majesty") continue;
    if (IMPERATIVES.includes(t)) { if (t.includes("-") || INTRANS.has(t)) { if (!t.includes("don")) pools.I.push(t); } else pools.i.push(t); }
    if (ADVERBS.has(t)) { pools.x.push(t); continue; }
    const isRV = rverbs.has(t), isVerb = VERB_SET.has(t) || isRV, isAdj = ADJ_SET.has(t) || radjs.has(t) || t === "bloody";
    if (CHEEKY.includes(t)) {
      if (t === "bloody") pools.a.push(t);
      else if (room.adult) { pools.c.push(t); pools.n.push(t); }
      else if (SOFT_INSULTS.has(t)) pools.c.push(t);
      continue;
    }
    if (isRV) pools.R.push(t);
    if (isVerb && !(P.exclusive && isRV)) pools.v.push(t);
    if (isAdj) pools.a.push(t);
    if (NOUN_SET.has(t) || (roomSet.has(t) && !isVerb && !isAdj)) pools.n.push(t);
  }
  const ctx = { set, pools, roomSet, rnd, P };
  const order = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let out = null;
  // The room's own sentence shapes come first (most of the time), then the general ones.
  const lists = rnd(10) < (room.id === "classic" ? 5 : 9) ? [order(P.tpl), order(BASE_TPL)] : [order(BASE_TPL), order(P.tpl)];
  for (const list of lists) { for (const tpl of list) { out = runTemplate(tpl, ctx); if (out) break; } if (out) break; }
  if (!out) out = runTemplate("I {v} {N}", ctx) || tiles.filter(t => !isPunct(t) && !suffix(t)).slice(0, 4);
  // Sometimes open in the room's voice ("boo!", "darling", "Your-Majesty"...).
  const op = P.open.filter(x => set.has(x) && !out.includes(x));
  if (op.length && rnd(10) < 5) {
    const o = pick2(op, rnd);
    const stop = /!$/.test(o) ? null : o === "off-with-their-heads" && set.has("!") && !out.includes("!") ? "!" : set.has(",") && !out.includes(",") && rnd(10) < 9 ? "," : null;
    out = [o, ...(stop ? [stop] : []), ...out];
  }
  // Finish the way the room would.
  if (!/^[?!.]$/.test(out[out.length - 1])) {
    const e = pick2(P.end, rnd);
    if (set.has(e) && !out.includes(e)) out.push(e);
  }
  if (room.id === "books" && set.has("the-end") && !out.includes("the-end") && rnd(10) < 5) out.push("the-end");
  return out;
}
const pick2 = (a, rnd) => a[rnd(a.length)];
