const PROMPT_BANK = {
  geography: [
    'Name a country that borders {country}.','Name a capital city in {region}.','Name a country with {feature}.','Name a major river in {region}.','Name an island belonging to {country}.','Name a mountain range in {region}.','Name a city located on a major river.','Name a landlocked country in {region}.','Name a country whose flag contains {color}.','Name a body of water bordering {country}.','Name a country with territory in more than one continent.','Name a national park outside the United States.'
  ],
  history: [
    'Name a leader involved in {era}.','Name an empire that controlled part of {region}.','Name a battle from {era}.','Name an invention developed before {year}.','Name a country that gained independence in the 20th century.','Name a historical treaty.','Name an ancient civilization from {region}.','Name an explorer who traveled by sea.','Name a revolution other than the American Revolution.','Name a city that was once an imperial capital.','Name a historical figure known for reform.','Name a dynasty from Asia.'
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
