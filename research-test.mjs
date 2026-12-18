import {createRequire}from'module';const require=createRequire(import.meta.url),R=require('./research.js');
const page={title:'Chile',extract:'Chile is a country in western South America.',pageviews:{a:100,b:200}};
if(R.confidence('Chile','Name a country in South America',page)<.7)throw Error('confidence');
const rare=R.rarity(page,4);if(!(rare.oneIn>1&&rare.depth>0))throw Error('rarity');
const mock=async()=>({ok:true,json:async()=>({query:{pages:{1:{...page,index:1}},searchinfo:{totalhits:4}}})});
const hit=await R.lookup('Chile','Name a country in South America','geography',mock);if(hit.status!=='likely'||!hit.url)throw Error('lookup');
const offline=await R.lookup('Chile','Name a country','geography',async()=>{throw Error('offline')});if(offline.status!=='offline')throw Error('fallback');
console.log('research tests passed',{confidence:hit.confidence,oneIn:hit.rarity.oneIn,depth:hit.rarity.depth});
if(R.spelling('Chlie','Chile').corrected!==true)throw Error('close typo not corrected');
if(R.spelling('Banana','Chile').corrected!==false)throw Error('distant guess corrected');
if(R.typeMatch('Name a country in South America',{extract:'A banana is an edible fruit.'})!==false)throw Error('semantic fishing accepted');
if(R.rankFor(5).name!=='Plankton'||R.rankFor(20).name!=='Too Clever'||R.rankFor(200).name!=='Schooler'||R.rankFor(1000).name!=='Rare'||R.rankFor(50000).name!=='Deep Cut'||R.rankFor(1000000).name!=='One in a Krillion')throw Error('rank thresholds');
const missingMock=async url=>({ok:true,json:async()=>url.includes('list=search')?{query:{searchinfo:{totalhits:0},search:[]}}:url.includes('generator=search')?{query:{pages:{}}}:{query:{pages:{'-1':{ns:0,title:'zxqv nonsense',missing:''}}}}});
const missing=await R.lookup('zxqv nonsense','Name a famous battle','history',missingMock);if(missing.status!=='uncertain'||missing.confidence!==0)throw Error('missing page accepted');
const prepared={pool:[{title:'Pencil'},{title:'Candle'},{title:'Soap'},{title:'Chalk'},{title:'Crayon'},{title:'Eraser'},{title:'Rare Wax Tablet'},{title:'Obscure Stylus'},{title:'Forgotten Implement'},{title:'Trench Relic'}]};
const basic=R.calibratedRank({confidence:.95,rarity:{views:100}},prepared,{title:'Pencil'});if(basic.rank.id!=='plankton'||basic.depth!==100)throw Error('basic answer overranked');
const seededRare=R.calibratedRank({confidence:.95,rarity:{views:300}},prepared,{title:'Rare Wax Tablet'});if(seededRare.rank.id!=='deepcut'||seededRare.depth!==850)throw Error('late rare answer misranked');
const extreme=R.calibratedRank({confidence:.9,rarity:{views:50}},{pool:[]},null);if(extreme.rank.id!=='krillion'||extreme.depth!==1000)throw Error('extreme answer misranked');
const screenPrompt='Think of a device that works without having a screen.';
const controllerFit=R.promptPlausibility('controler',screenPrompt);if(!controllerFit.accepted||controllerFit.canonical!=='controller'||controllerFit.correction!=='controller'||controllerFit.confidence<.65)throw Error('controler prompt fit failed');
const laserTimerFit=R.promptPlausibility('laser timer',screenPrompt);if(!laserTimerFit.accepted||laserTimerFit.canonical!=='laser timer'||laserTimerFit.confidence<.65)throw Error('laser timer prompt fit failed');
for(const bad of ['laser banana','smartphone','blue thought'])if(R.promptPlausibility(bad,screenPrompt).accepted)throw Error(`invalid screenless device accepted: ${bad}`);
const failSafePrompt='Name something engineered to fail safely.';
for(const [answer,canonical] of [['ski binding','ski binding'],['ski bindings','ski binding'],['skibinding','ski binding'],['fuse','fuse'],['crumple zone','crumple zone'],['rupture disc','rupture disc']]){const fit=R.promptPlausibility(answer,failSafePrompt);if(!fit.accepted||fit.canonical!==canonical||fit.confidence<.8)throw Error(`fail-safe relation failed: ${answer}`)}
for(const bad of ['ski pole','helmet','banana','brick'])if(R.promptPlausibility(bad,failSafePrompt).accepted)throw Error(`invalid fail-safe answer accepted: ${bad}`);
const polysemyPrompt='Name a word that can mean two unrelated things.';
for(const word of ['bow','bank','seal','spring']){const fit=R.promptPlausibility(word,polysemyPrompt);if(!fit.accepted||fit.confidence<.8)throw Error(`polysemy relation failed: ${word}`)}
for(const bad of ['cuttlefish','banana boat','qzxv'])if(R.promptPlausibility(bad,polysemyPrompt).accepted)throw Error(`invalid polysemy answer accepted: ${bad}`);
