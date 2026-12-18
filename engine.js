(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.TrainerEngine=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const CATS=['geography','history','science','sports','nature','culture','entertainment','food','language','technology','arts','everyday'];
 function fresh(){return{version:1,totalDepth:0,dives:0,answered:0,recent:[],concepts:{},categories:Object.fromEntries(CATS.map(c=>[c,{nailed:0,struggled:0,blank:0,seen:0,skill:.5}]))}}
 function weakness(s,c){const x=s.categories[c]||fresh().categories[c],miss=x.seen?((x.struggled*.55+x.blank)/x.seen):.5;return Math.max(.08,Math.min(.95,.62*(1-x.skill)+.38*miss))}
 function weights(s,mode='adaptive'){return CATS.map(c=>{const w=weakness(s,c),max=Math.max(...CATS.map(k=>weakness(s,k)));return[c,mode==='mixed'?1:mode==='weak'?(w>=max-.08?5:.05):.35+w*3.65]})}
 function pickCategory(s,mode='adaptive',rng=Math.random){const a=weights(s,mode),sum=a.reduce((n,x)=>n+x[1],0);let r=rng()*sum;for(const[c,w]of a){r-=w;if(r<=0)return c}return a.at(-1)[0]}
 function update(s,c,rating){const x=s.categories[c];x.seen++;x[rating]++;const target=rating==='nailed'?1:rating==='struggled'?.35:0;x.skill=+(x.skill*.78+target*.22).toFixed(4);s.answered++;const depth=rating==='nailed'?100:rating==='struggled'?45:10;s.totalDepth+=depth;return depth}
 function conceptWeakness(s,key){const x=s.concepts?.[key];if(!x)return.5;const miss=x.seen?((x.struggled*.55+x.blank)/x.seen):.5;return Math.max(.08,Math.min(.95,.62*(1-x.skill)+.38*miss))}
 function updateConcept(s,key,rating){s.concepts||={};const x=s.concepts[key]||={nailed:0,struggled:0,blank:0,seen:0,skill:.5};x.seen++;x[rating]++;const target=rating==='nailed'?1:rating==='struggled'?.35:0;x.skill=+(x.skill*.76+target*.24).toFixed(4);return x}
 function focus(s,n=3){return CATS.map(c=>[c,weakness(s,c)]).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0])}
 return{CATS,fresh,weakness,conceptWeakness,weights,pickCategory,update,updateConcept,focus}
});
