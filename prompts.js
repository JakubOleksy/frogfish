const PROMPT_BANK = {
  geography: [
    'Name a country that borders {country}.','Name a capital city in {region}.','Name a country with {feature}.','Name a major river in {region}.','Name an island belonging to {country}.','Name a mountain range in {region}.','Name a city located on a major river.','Name a landlocked country in {region}.','Name a country whose flag contains {color}.','Name a body of water bordering {country}.','Name a country with territory in more than one continent.','Name a national park outside the United States.'
  ],
  history: [
    'Name a famous leader.','Name a famous empire.','Name a famous battle.','Name an important invention.','Name a country that gained independence in the 20th century.','Name a historical treaty.','Name an ancient civilization from {region}.','Name an explorer who traveled by sea.','Name a revolution other than the American Revolution.','Name a city that was once an imperial capital.','Name a historical figure known for reform.','Name a dynasty from Asia.'
  ],
  science: [
    'Name an element used in {use}.','Name an animal in the class {class}.','Name a unit used to measure {measure}.','Name a scientist associated with {field}.','Name a moon in our solar system.','Name a disease caused by a virus.','Name a renewable energy source.','Name a bone outside the skull.','Name a chemical compound found at home.','Name a type of cloud.','Name an organ that belongs to the {system} system.','Name a branch of biology.'
  ],
  sports: [
    'Name an athlete known for {sport}.','Name a country that has hosted the {event}.','Name a professional team whose name is not an animal.','Name an Olympic event using specialized equipment.','Name a sport played primarily on ice.','Name a position in {sport}.','Name a famous stadium outside the United States.','Name a sport with a world championship but no Olympic event.','Name a ski discipline.','Name a piece of safety equipment used in sport.','Name a sport decided partly by judges.','Name an athlete who competed in multiple Olympics.'
  ],
  nature: [
    'Name an animal native to {region}.','Name a plant adapted to {biome}.','Name a predator that hunts in groups.','Name a migratory bird.','Name a tree that loses its leaves seasonally.','Name an endangered mammal.','Name an animal that uses camouflage.','Name a freshwater fish.','Name a geological feature created by erosion.','Name a nocturnal animal.','Name a species found in a coral reef.','Name an animal whose common name contains a color.'
  ],
  culture: [
    'Name a traditional instrument from {region}.','Name a holiday celebrated in {country}.','Name a style of dance.','Name a UNESCO World Heritage Site.','Name a language spoken in more than five countries.','Name a mythological figure from {tradition}.','Name a traditional garment.','Name an architectural style.','Name a famous museum outside the United States.','Name a writing system other than the Latin alphabet.','Name a folk tale character.','Name a cultural festival involving light.'
  ],
  entertainment: [
    'Name a film directed by {director}.','Name an actor who has played a real historical person.','Name a television series set outside the United States.','Name a fictional character who is not human.','Name a song with a place in its title.','Name an animated film released before {year}.','Name a movie adapted from a novel.','Name a musician who performs under a stage name.','Name a video game with no human protagonist.','Name a film franchise with at least four entries.','Name a fictional villain whose name begins with {letter}.','Name an album with a one-word title.'
  ],
  food: [
    'Name a dish originating in {region}.','Name a fruit that grows on a vine.','Name a spice used in {cuisine} cuisine.','Name a cheese named after a place.','Name a food made through fermentation.','Name a legume.','Name a soup served cold.','Name a bread that is traditionally flat.','Name a dessert containing nuts.','Name a vegetable that is botanically a fruit.','Name a grain other than wheat or rice.','Name a sauce that includes vinegar.'
  ],
  language: [
    'Name a word beginning with {letter} that means {meaning}.','Name a language in the {family} family.','Name an English word borrowed from {language}.','Name a word with three consecutive vowels.','Name a palindrome longer than three letters.','Name a homophone pair.','Name a word whose plural does not end in S.','Name a language written right-to-left.','Name an adjective describing sound.','Name a word containing a silent letter.','Name a synonym for {meaning}.','Name a word that can be both a noun and a verb.'
  ],
  technology: [
    'Name a programming language created before {year}.','Name a device that uses a gyroscope.','Name a company known for {product}.','Name an open-source operating system.','Name a type of computer storage.','Name an internet protocol.','Name a technology used in satellites.','Name a sensor found in a smartphone.','Name a file format used for images.','Name a cybersecurity attack type.','Name a robot used in space exploration.','Name a technology that predates the internet.'
  ],
  arts: [
    'Name an artist associated with {movement}.','Name a painting housed in {museum}.','Name a musical instrument in the {family} family.','Name a novel published before {year}.','Name a poet from {region}.','Name a sculpture made from stone.','Name a composer known for symphonies.','Name a photographer known for landscapes.','Name an art movement from the 20th century.','Name a play not written by Shakespeare.','Name an author who used a pen name.','Name a work of art depicting water.'
  ],
  everyday: [
    'Name something found in a {place} that starts with {letter}.','Name an object commonly made from {material}.','Name something people often forget when traveling.','Name a job that requires a license.','Name a tool with no moving parts.','Name something measured in liters.','Name an item commonly sold in pairs.','Name something that can be folded but is not clothing.','Name an object powered by a battery.','Name something found underground.','Name a word commonly seen on warning signs.','Name something designed to reduce friction.'
  ]
};
const TOKENS = {
 country:['Brazil','India','Germany','Mexico','China','South Africa','Turkey','Argentina','Thailand','Norway','Kenya','Poland'],
 region:['South America','Central Asia','West Africa','Southeast Asia','Eastern Europe','the Caribbean','the Middle East','Oceania'],
 feature:['more than one official language','a coastline on two seas','an active volcano','a desert','no coastline','an island capital'],
 color:['orange','purple','yellow','green','black'], era:['the Cold War','World War II','the Renaissance','the Industrial Revolution','the ancient world'], year:['1800','1900','1950','2000'],
 use:['electronics','construction','medicine','batteries','agriculture'], class:['Mammalia','Aves','Reptilia','Amphibia','Insecta'], measure:['pressure','energy','temperature','electrical resistance','frequency'], field:['astronomy','genetics','chemistry','geology','physics'], system:['digestive','nervous','endocrine','respiratory','immune'],
 sport:['soccer','basketball','skiing','baseball','rugby','tennis','hockey'], event:['Summer Olympics','Winter Olympics','FIFA World Cup'], biome:['a desert','a tundra','a rainforest','a wetland','a grassland'],
 tradition:['Greek mythology','Norse mythology','Egyptian mythology','Hindu mythology','Japanese folklore'], director:['Christopher Nolan','Greta Gerwig','Steven Spielberg','Bong Joon Ho','Jordan Peele','Sofia Coppola'],
 cuisine:['Indian','Mexican','Thai','Mediterranean','Ethiopian'], letter:['B','C','F','M','P','S','T'], meaning:['fast','small','brave','confused','beautiful','angry'], family:['Romance','Germanic','Slavic','Sino-Tibetan','Semitic'], language:['French','Spanish','Arabic','Japanese','Hindi'],
 product:['cameras','processors','electric vehicles','game consoles','cloud computing'], movement:['Impressionism','Surrealism','Cubism','Pop Art','Abstract Expressionism'], museum:['the Louvre','the Prado','the Met','the Uffizi'],
 place:['kitchen','garage','classroom','airport','hotel','hospital'], material:['glass','rubber','aluminum','ceramic','wood'],
 instrument:['string','brass','woodwind','percussion']
};
function fillPrompt(template, rng=Math.random){return template.replace(/\{(\w+)\}/g,(_,k)=>{const a=TOKENS[k]||[k];return a[Math.floor(rng()*a.length)]});}

// Broad Cuttlefish prompts: open enough for many valid answers, tagged by training topic.
const BROAD_PROMPTS={
 geography:[
  'Name something associated with a border.','Name a place where two kinds of water meet.','Name something people use to navigate.','Name a place that can be above the clouds.','Name something found on both a map and in real life.','Name a place people leave because of weather.','Name something that can divide two countries.','Name a place whose name includes a direction.'
 ],
 history:[
  'Name a famous battle.','Name something humans built to keep others out.','Name something that has been used as money.','Name something invented before electricity.','Name a job that existed 1,000 years ago.','Name something an empire might leave behind.','Name something used to record history.','Name a reason people have started a war.','Name something once reserved for royalty.'
 ],
 science:[
  'Name something living that does not have a brain.','Name something that produces light without electricity.','Name something that can exist as a solid and a liquid.','Name something measured with a scale.','Name something that changes when heated.','Name something invisible that can move objects.','Name something in the human body that can regenerate.','Name something that travels faster than sound.'
 ],
 sports:[
  'Name a sport where players wear gloves.','Name something an athlete tries to avoid.','Name a sport that can be played one-on-one.','Name something used to mark a boundary in sports.','Name a sport where going backward can help.','Name something a referee might carry.','Name a sport where competitors leave the ground.','Name something that can end a game early.'
 ],
 nature:[
  'Name an animal that carries its home.','Name something in nature that changes color.','Name something living that can survive being frozen.','Name an animal that uses a tool.','Name something natural that forms in layers.','Name an animal that can move sideways.','Name something that grows without soil.','Name a living thing that can glow.'
 ],
 culture:[
  'Name something people wear only for special occasions.','Name something used in a celebration.','Name something that can represent good luck.','Name something people traditionally pass down.','Name something used to tell a story without words.','Name something considered rude in one culture but normal in another.','Name something people decorate for a holiday.','Name a tradition involving fire.'
 ],
 entertainment:[
  'Name a fictional character who wears a mask.','Name something that can spoil a movie.','Name a story with an animal protagonist.','Name something audiences throw or give performers.','Name a character known by a title instead of a name.','Name a movie where weather is important.','Name something commonly hidden in a video game.','Name a song title that is also a place.'
 ],
 food:[
  'Name a food that is served both hot and cold.','Name something edible with a shell.','Name a food that gets better with age.','Name something people eat that is technically a seed.','Name a food named after a place.','Name something that can be sweet or savory.','Name a food usually eaten with your hands.','Name something fermented that is not a drink.'
 ],
 language:[
  'Name a word that can mean two unrelated things.','Name a word people often pronounce differently.','Name a word that contains another number word.','Name a word that sounds like a letter.','Name a word whose meaning changed over time.','Name something that is called by different names in different regions.','Name a word borrowed from another language.','Name a word that can be a question and an answer.'
 ],
 technology:[
  'Name something electronic with no screen.','Name technology that works better in cold weather.','Name something designed to fail safely.','Name a device that can work without being plugged in.','Name something invented to replace paper.','Name technology people commonly wear.','Name a machine that imitates an animal.'
 ],
 arts:[
  'Name something artists deliberately leave unfinished.','Name an art form that uses no color.','Name something that can be both art and a tool.','Name a material artists use that comes from an animal.','Name an artwork made to disappear.','Name something in art that creates an illusion of depth.','Name an instrument played without touching it.','Name a form of art performed only once.'
 ],
 everyday:[
  'Name something found both indoors and outdoors.','Name something that gets smaller when used.','Name something people carry but rarely use.','Name something with teeth that cannot bite.','Name something that is opened but not closed.','Name something that can be full and empty at the same time.','Name something people replace before it breaks.','Name something designed to make noise.'
 ]
};
const BROAD_EXAMPLES={
 'Name something found both indoors and outdoors.':['Plant','Bench','Light','Camera','Clock','Fountain','Statue','Trash can'],
 'Name something that gets smaller when used.':['Candle','Soap','Pencil','Eraser','Chalk','Battery','Tire','Crayon'],
 'Name something with teeth that cannot bite.':['Comb','Gear','Saw','Zipper','Rake','Key','Sprocket','Fork'],
 'Name an animal that carries its home.':['Snail','Turtle','Hermit crab','Caddisfly larva','Nautilus','Tortoise'],
 'Name something edible with a shell.':['Egg','Peanut','Pistachio','Crab','Lobster','Clam','Walnut','Coconut']
};

// Procedural concepts pair broad relationships with seed answers. Wording varies, meaning stays stable.
const PROCEDURAL_CONCEPTS={
 everyday:[
  {idea:'something that becomes shorter through normal use',answers:['Pencil','Candle','Soap','Chalk','Crayon','Eraser']},
  {idea:'something that has teeth but cannot eat',answers:['Comb','Saw','Gear','Zipper','Rake','Key']},
  {idea:'something that can still store information after its battery dies',answers:['Phone','Laptop','Camera','USB drive','E-reader','Digital watch']},
  {idea:'something that can be opened without using your hands',answers:['Automatic door','Motion-sensor trash can','Foot-pedal bin','Parachute','Flower','Drawbridge']}
 ],
 technology:[
  {idea:'a device that works without having a screen',answers:['Router','Thermostat','Smoke detector','Speaker','Keyboard','Drone']},
  {idea:'a machine inspired by an animal',answers:['Airplane','Submarine','Robot dog','Mechanical spider','Robotic fish','Flapping-wing drone']},
  {idea:'technology people wear on their body',answers:['Smartwatch','Hearing aid','Pacemaker','Fitness tracker','Headphones','Augmented reality glasses']},
  {idea:'something engineered to fail safely',answers:['Fuse','Circuit breaker','Shear pin','Crumple zone','Pressure relief valve']}
 ],
 nature:[
  {idea:'a living thing that can produce its own light',answers:['Firefly','Anglerfish','Dinoflagellate','Glowworm','Bioluminescent fungus']},
  {idea:'an animal that carries its shelter',answers:['Snail','Turtle','Hermit crab','Caddisfly larva','Nautilus']},
  {idea:'a natural thing that forms in visible layers',answers:['Sedimentary rock','Tree trunk','Glacier','Soil','Pearl','Onion']},
  {idea:'a living thing that can survive being frozen',answers:['Wood frog','Tardigrade','Woolly bear caterpillar','Bacteria','Nematode']}
 ],
 science:[
  {idea:'something invisible that can move an object',answers:['Wind','Magnetic field','Gravity','Static electricity','Sound wave']},
  {idea:'something that exists naturally as both a solid and a liquid',answers:['Water','Mercury','Lava','Wax','Gallium']},
  {idea:'part of the human body that can regenerate',answers:['Liver','Skin','Bone','Blood','Fingernail']},
  {idea:'something that changes size when its temperature changes',answers:['Balloon','Railroad track','Bridge','Thermometer fluid','Metal lid']}
 ],
 geography:[
  {idea:'a place where two bodies of water meet',answers:['Confluence','Estuary','Strait','Delta','Sound','Channel']},
  {idea:'an inhabited place located more than 3,000 meters above sea level',answers:['La Paz','El Alto','Lhasa','Leh','Cusco','Potosi']},
  {idea:'something that can mark a political boundary',answers:['River','Fence','Wall','Mountain range','Monument','Survey marker']},
  {idea:'a place whose common name includes a direction',answers:['South Africa','North Korea','West Virginia','East Timor','South Island']}
 ],
 history:[
  {idea:'a battle fought before the year 1900',answers:['Battle of Waterloo','Battle of Hastings','Battle of Gettysburg','Battle of Thermopylae','Battle of Agincourt','Battle of Trafalgar']},
  {idea:'something once used as currency',answers:['Salt','Cowrie shell','Tea brick','Cocoa bean','Beaver pelt','Rai stone']},
  {idea:'a job that existed more than a thousand years ago',answers:['Blacksmith','Farmer','Scribe','Soldier','Merchant','Potter']},
  {idea:'something built to keep attackers out',answers:['Castle','Wall','Moat','Fort','Palisade','Bunker']}
 ],
 sports:[
  {idea:'a sport where competitors propel a boat while facing backward',answers:['Rowing','Sculling','Sweep rowing','Coastal rowing','Ocean rowing','Gig racing']},
  {idea:'something that can end a sporting event early',answers:['Knockout','Mercy rule','Disqualification','Rain','Injury','Forfeit']},
  {idea:'a sport where competitors leave the ground',answers:['Ski jumping','Gymnastics','Pole vault','Diving','Trampolining','Figure skating']},
  {idea:'something a referee or official might carry',answers:['Whistle','Flag','Stopwatch','Card','Coin','Measuring tape']}
 ],
 food:[
  {idea:'a food commonly served both hot and cold',answers:['Soup','Pizza','Pasta','Chicken','Sandwich','Tofu']},
  {idea:'something edible protected by a hard shell',answers:['Egg','Walnut','Pistachio','Clam','Crab','Coconut']},
  {idea:'a food whose name comes from a place',answers:['Cheddar','Champagne','Parma ham','Dijon mustard','Buffalo wings','Gouda']},
  {idea:'a food that can be either sweet or savory',answers:['Pie','Crepe','Oatmeal','Popcorn','Pancake','Dumpling']}
 ],
 culture:[
  {idea:'something people use to represent good luck',answers:['Horseshoe','Four-leaf clover','Rabbit foot','Red envelope','Maneki-neko','Evil eye']},
  {idea:'a tradition involving fire or flame',answers:['Olympic torch','Bonfire Night','Diwali lamps','Hanukkah candles','Yule log','Lunar New Year fireworks']},
  {idea:'something worn mainly for a ceremony',answers:['Graduation cap','Wedding veil','Coronation robe','Academic gown','Ceremonial sash','Liturgical vestment']},
  {idea:'something passed down through generations',answers:['Recipe','Surname','Jewelry','Story','Tradition','Family Bible']}
 ],
 entertainment:[
  {idea:'a fictional character known for wearing a mask',answers:['Batman','Spider-Man','Darth Vader','Zorro','The Phantom','Ghostface']},
  {idea:'a story with a nonhuman main character',answers:['The Lion King','Charlotte’s Web','Finding Nemo','Winnie-the-Pooh','Watership Down']},
  {idea:'something intentionally hidden in a video game',answers:['Easter egg','Secret level','Hidden item','Bonus room','Cheat code','Collectible']},
  {idea:'a movie where weather drives the plot',answers:['Twister','The Day After Tomorrow','Frozen','The Perfect Storm','Sharknado']}
 ],
 language:[
  {idea:'a word that can mean two unrelated things',answers:['Bat','Bank','Bark','Bow','Crane','Date','Seal','Spring']},
  {idea:'a word people commonly pronounce in different ways',answers:['Either','Caramel','Data','Route','Tomato','Schedule']},
  {idea:'something called by different names in different regions',answers:['Soda','Submarine sandwich','Sneakers','Shopping cart','Firefly','Roundabout']},
  {idea:'a word borrowed into English from another language',answers:['Karaoke','Ballet','Safari','Kindergarten','Algebra','Robot']}
 ],
 arts:[
  {idea:'an art form that can be made without color',answers:['Charcoal drawing','Sculpture','Black-and-white photography','Line art','Etching','Silhouette']},
  {idea:'an instrument that can be played without touching it',answers:['Theremin','Laser harp','Singing Tesla coil','Motion-controlled synthesizer','Ultrasonic gesture instrument']},
  {idea:'art designed to disappear or change over time',answers:['Ice sculpture','Sand mandala','Performance art','Land art','Food art','Chalk drawing']},
  {idea:'something artists use to create an illusion of depth',answers:['Perspective','Shading','Overlap','Scale','Vanishing point','Atmospheric perspective']}
 ]
};
const EXTRA_PROCEDURAL_CONCEPTS={
 everyday:[
  {idea:'something whose normal use requires breaking it',answers:['Glow stick','Egg','Emergency glass','Ampoule','Seal','Pinata']},
  {idea:'something that displays information updated automatically',answers:['Clock','Weather station','Scoreboard','Thermometer','Stock ticker','Flight board']}
 ],
 technology:[
  {idea:'technology that can recognize you',answers:['Face ID','Fingerprint scanner','Voice assistant','Security camera','Smart lock']},
  {idea:'a machine specifically designed for use in darkness',answers:['Night-vision camera','Night-vision goggles','Infrared camera','Darkroom enlarger','Astronomical telescope']}
 ],
 nature:[
  {idea:'an animal with a body part that resembles a plant',answers:['Leafy seadragon','Leaf insect','Orchid mantis','Walking stick','Leaf-tailed gecko','Flower crab spider']},
  {idea:'a living thing that can clone itself',answers:['Bacteria','Hydra','Aspen','Starfish','Aphid','Planarian']}
 ],
 science:[
  {idea:'something that gets quieter the farther away it is',answers:['Voice','Thunder','Radio','Bell','Engine','Explosion']},
  {idea:'a substance other than water that is liquid at room temperature',answers:['Mercury','Bromine','Ethanol','Glycerol','Cooking oil','Acetone']}
 ],
 geography:[
  {idea:'a place where the sun does not set for part of the year',answers:['Norway','Alaska','Iceland','Svalbard','Antarctica','Finland']},
  {idea:'a country crossed by the Equator',answers:['Ecuador','Colombia','Brazil','Kenya','Uganda','Indonesia']}
 ],
 history:[
  {idea:'an invention first demonstrated before the year 1900',answers:['Battery','Vending machine','Telephone','Phonograph','Electric light','Motion-picture camera']},
  {idea:'something ancient people did for entertainment',answers:['Theater','Board games','Chariot racing','Wrestling','Storytelling','Dice']}
 ],
 sports:[
  {idea:'a sport where falling can earn points',answers:['Diving','Gymnastics','Figure skating','Snowboarding','Skateboarding']},
  {idea:'sports equipment routinely replaced during a competition',answers:['Racing tire','Tennis ball','Baseball','Shuttlecock','Hockey stick','Golf ball']}
 ],
 food:[
  {idea:'a food prepared by intentionally charring its surface',answers:['Creme brulee','Charred corn','Blackened fish','Burnt ends','Toast','Basque cheesecake']},
  {idea:'a food people eat before it is fully grown',answers:['Baby corn','Bean sprout','Microgreens','Veal','Green papaya','Edamame']}
 ],
 culture:[
  {idea:'something people do to scare away bad luck',answers:['Knock on wood','Throw salt','Wear a charm','Burn sage','Make noise','Spit']},
  {idea:'an object that can symbolize both celebration and danger',answers:['Firework','Flame','Bell','Flag','Mask','Drum']}
 ],
 entertainment:[
  {idea:'a fictional object with its own proper name',answers:['Excalibur','Mjolnir','Sting','KITT','TARDIS','The One Ring']},
  {idea:'a fictional villain whose stated goal includes protecting a group or environment',answers:['Magneto','Poison Ivy','Killmonger','Thanos','Ozymandias','Ra’s al Ghul']}
 ],
 language:[
  {idea:'a word that sounds like what it describes',answers:['Buzz','Hiss','Pop','Sizzle','Crunch','Murmur']},
  {idea:'a word whose meaning changed because of technology',answers:['Cloud','Stream','Tablet','Mouse','Viral','Post']}
 ],
 arts:[
  {idea:'an art form commonly installed permanently outdoors',answers:['Public sculpture','Mural','Monument','Land art','Mosaic','Relief sculpture']},
  {idea:'an industrial material also used to create art',answers:['Concrete','Steel','Neon tubing','Resin','Wire','Sheet metal']}
 ]
};
for(const category of Object.keys(EXTRA_PROCEDURAL_CONCEPTS))PROCEDURAL_CONCEPTS[category].push(...EXTRA_PROCEDURAL_CONCEPTS[category]);
function conceptQuestion(idea){return`Name ${idea}.`}
const PROCEDURAL_FRAMES=[idea=>conceptQuestion(idea)];
function proceduralPrompt(category,rng=Math.random){const list=PROCEDURAL_CONCEPTS[category],concept=list[Math.floor(rng()*list.length)],frame=PROCEDURAL_FRAMES[Math.floor(rng()*PROCEDURAL_FRAMES.length)];return{text:frame(concept.idea).replace(/\s+/g,' '),answers:[...concept.answers],concept:concept.idea};}
