import {createRequire}from'module';const require=createRequire(import.meta.url),R=require('./research.js');
const page={title:'Chile',extract:'Chile is a country in western South America.',pageviews:{a:100,b:200}};
if(R.confidence('Chile','Name a country in South America',page)<.7)throw Error('confidence');
const rare=R.rarity(page,4);if(!(rare.oneIn>1&&rare.depth>0))throw Error('rarity');
const mock=async()=>({ok:true,json:async()=>({query:{pages:{1:{...page,index:1}},searchinfo:{totalhits:4}}})});
const hit=await R.lookup('Chile','Name a country in South America','geography',mock);if(hit.status!=='likely'||!hit.url)throw Error('lookup');
const offline=await R.lookup('Chile','Name a country','geography',async()=>{throw Error('offline')});if(offline.status!=='offline')throw Error('fallback');
console.log('research tests passed',{confidence:hit.confidence,oneIn:hit.rarity.oneIn,depth:hit.rarity.depth});
