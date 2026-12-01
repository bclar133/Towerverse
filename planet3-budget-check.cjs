const fs=require('fs'),vm=require('vm'),assert=require('assert');
class El{constructor(){this.dataset={};this.style={};this.classList={toggle(){}};this.children=[];}set innerHTML(v){this.html=v;}get innerHTML(){return this.html||'';}append(e){this.children.push(e);}setAttribute(){}remove(){}focus(){}querySelector(){return new El();}getContext(){return new Proxy({createRadialGradient:()=>({addColorStop(){}})},{get:(o,p)=>o[p]||(()=>{})});}}
const els=new Map();const doc={querySelector:s=>{if(s==='.overlay')return null;if(!els.has(s))els.set(s,new El());return els.get(s);},querySelectorAll:()=>[],createElement:()=>new El(),body:new El(),addEventListener(){},activeElement:{tagName:'BODY'}};
const sandbox={document:doc,window:{addEventListener(){}},localStorage:{getItem:()=>null,setItem(){}},performance:{now:()=>0},requestAnimationFrame:()=>1,cancelAnimationFrame(){},setTimeout(){},console};vm.createContext(sandbox);vm.runInContext(fs.readFileSync('dist/art.js','utf8'),sandbox);sandbox.window.Art.navigation=JSON.parse(fs.readFileSync('dist/assets/navigation.json','utf8'));sandbox.window.Art.load=()=>({then:()=>({catch(){}})});vm.runInContext(fs.readFileSync('dist/game.js','utf8')+'\nthis.test={towerUnlocked,selectTool,upgradeCost,upgradeWave,canUpgrade,weaponStats,damageMultiplier,enemyIntel,start,act,tick,launch,valid,sample,remaining,finish,drawIllustrated,deployAPCAliens,hatchSpiders,handleKey,terrainValid,reactorBuildable,createBuildSites,spawn,hurt,fireTower,advanceAmmunition,targetPoint,towerMuzzle,towerPivot,aimTower,types,routes,enemyCatalog,waveRoster,isHeavyEnemy,enemyWaveStages,enemyGuide,seenEnemies,introduce,nextIntro,get g(){return g},get progress(){return progress}}',sandbox);const t=sandbox.test;
const markSeen=()=>{for(const id of [...Object.keys(t.enemyCatalog),'spiderling'])t.seenEnemies.add(id);};markSeen();


t.start(2);let g=t.g;
const value=(p,type)=>{let score=0;for(const route of g.routes){const length=t.remaining({route,d:0}),r=type===4?[route[0],route.at(-1)]:route,total=t.remaining({route:r,d:0});for(let d=0;d<total-60;d+=20){const q=t.sample(r,d);if(Math.hypot(q.x-p.x,q.y-p.y)<t.types[type].range)score+=1;}}return score;};
function buy(type){if(!t.towerUnlocked(type)||g.cash<t.types[type].cost)return false;const p=g.buildSites.filter(t.valid).sort((a,b)=>value(b,type)-value(a,type))[0];if(!p)return false;g.tool=type;t.act(p);return true;}
buy(0);buy(0);buy(0);
let steps=0;while(!g.ended&&steps++<200000){if(!g.running)t.launch();if(g.intro)t.nextIntro();if(steps%10===0){
if(g.wave>=5&&g.towers.filter(x=>x.type===4).length<2&&t.towerUnlocked(4))buy(4);
else if(!g.towers.some(x=>x.type===3))buy(3);
else if(!g.towers.some(x=>x.type===2))buy(2);
else if(g.towers.filter(x=>x.type===0).length<4)buy(0);
else {const u=g.towers.filter(t.canUpgrade).sort((a,b)=>a.level-b.level||b.type-a.type)[0];if(u){t.act(u);els.get('#upgrade').onclick();}else if(g.towers.length<10)buy(3);}
}t.tick(.05);}
console.log(JSON.stringify({ended:g.ended,wave:g.wave,hp:g.hp,kills:g.kills,cash:g.cash,towers:g.towers.map(x=>({type:t.types[x.type].name,level:x.level})),steps}));
assert(g.ended&&g.hp>0,'Planet 3 must be winnable using actual income and unlocked towers');
