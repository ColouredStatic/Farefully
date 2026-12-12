import {planCookOnce} from './cook-once.mjs';
function runTests(plan){
  const results=[];const test=(name,f)=>{try{f();results.push({name,pass:true})}catch(e){results.push({name,pass:false,error:String(e)})}};
  const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify(a)+" != "+JSON.stringify(b));};
  const day=(id="soup", ingredients={lentils:200}, lunch={bread:4})=>({dinner:{id,ingredients},lunch:{ingredients:lunch},other:{oats:50}});
  const prices={lentils:[500,100],bread:[4,200],oats:[1000,100],rice:[1000,100]};
  const quote=(need,pantry)=>Object.entries(need).reduce((s,[k,v])=>s+Math.ceil(Math.max(0,v-(pantry[k]||0))/prices[k][0])*prices[k][1],0);
  const opts=(days,extra={})=>({days,quote,allowedSources:["soup"],...extra});
  test("next-day lunch is replaced, dinner doubled exactly",()=>{const x=plan(opts([day(),day()]));eq(x.links.length,1);eq(x.need,{oats:100,lentils:600,bread:4});eq(x.estimatedSavingPennies,100);});
  test("seven days, no duplicate lunch allocation and exact quantities",()=>{const x=plan(opts(Array.from({length:7},()=>day()),{maxLinks:7}));eq(x.links.length,6);eq(x.need.lentils,2600);eq(x.need.bread,4);eq(x.need.oats,350);});
  test("fourteen days, maximum seven links",()=>{const x=plan(opts(Array.from({length:14},()=>day()),{maxLinks:7}));eq(x.links.length,7);eq(x.need.bread,28);eq(x.need.lentils,4200);});
  test("packed lunches remain unchanged",()=>eq(plan(opts([day(),day()],{packedLunch:true})).links,[]));
  test("rice excluded even if recipe is marked eligible",()=>eq(plan(opts([day("soup",{rice:200}),day()])).links,[]));
  test("unreviewed or changed source restores original lunch",()=>eq(plan(opts([day("unknown"),day()])).links,[]));
  test("skipped source restores original lunch",()=>eq(plan(opts([{...day(),dinner:null},day()])).links,[]));
  test("missing lunch is not treated as savings",()=>eq(plan(opts([day(),{...day(),lunch:null}])).links,[]));
  test("blocked dates do not receive or supply leftovers",()=>eq(plan(opts([day(),day()],{blockedDays:[1]})).links,[]));
  test("pantry changes can remove savings",()=>eq(plan(opts([day(),day()],{pantry:{bread:8}})).links,[]));
  test("no savings means no automatic change",()=>eq(plan(opts([day(),day()],{quote:()=>100})).links,[]));
  test("input data remains unchanged",()=>{const d=[day(),day()];const before=JSON.stringify(d);plan(opts(d));eq(JSON.stringify(d),before);});
  test("negative quantity rejected",()=>{let threw=false;try{plan(opts([day("soup",{lentils:-1}),day()]))}catch(e){threw=true}eq(threw,true);});
  test("invalid quote rejected",()=>{let threw=false;try{plan(opts([day(),day()],{quote:()=>NaN}))}catch(e){threw=true}eq(threw,true);});
  return results;
}
const results=runTests(planCookOnce);for(const r of results)console.log(r.pass?'PASS':'FAIL',r.name,r.error||'');if(results.some(r=>!r.pass))process.exitCode=1;


import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const appSource=readFileSync(new URL('./app.js',import.meta.url),'utf8');
const appHtml=readFileSync(new URL('./index.html',import.meta.url),'utf8');
new Function(appSource);
const extract=(a,b)=>{const start=appSource.indexOf(a),end=appSource.indexOf(b,start+1);assert(start>=0&&end>start);return appSource.slice(start,end);};
const quoteTest=new Function(`const P={lentils:{pack:500},bread:{pack:4},oats:{pack:1000}};const state={need:{lentils:400,bread:8,oats:100},pantry:{}};const LIVE_RETAILERS=new Set();const personalPackPrice=()=>null;const retailerItemPrice=id=>({lentils:1,bread:2,oats:1})[id];${extract("function hybridQuote(","function quoteForRetailer(")}return {hybridQuote,state};`)();
const original=JSON.stringify(quoteTest.state);
assert.equal(quoteTest.hybridQuote("Aldi").total,6);
assert.equal(quoteTest.hybridQuote("Aldi",{lentils:600,bread:4,oats:100},{}).total,5);
assert.equal(quoteTest.hybridQuote("Aldi",{lentils:600,bread:4,oats:100},{bread:4}).total,3);
assert.equal(JSON.stringify(quoteTest.state),original);
const opt=extract("function reducePlanCost(","let budgetRescuePreview=null;");
const fixture=new Function(`const state={plan:['fav','exp'],ratings:{fav:'love'},total:12,need:{a:2,b:2},priority:'budget',novelty:'balanced'};
const pool=[{id:'fav',i:{a:2}},{id:'exp',i:{b:2}},{id:'cheap',i:{c:1}}],lookup=new Map(pool.map(m=>[m.id,m]));
const prices={fav:5,exp:7,cheap:1};const calc=()=>{state.total=state.plan.reduce((a,id)=>a+prices[id],0);state.need={a:2,b:2};};
const meal=i=>lookup.get(state.plan[i]),mealBudgetTarget=()=>15,fitScore=()=>10,effectiveIngredients=x=>x,pf=()=>1,selectedRetailer=()=> 'Aldi',modelPackIncrement=()=>1,weeklyVarietyPenalty=()=>0,excessiveRepeat=()=>false,recentExposure=()=>0;
${opt}
const old=reducePlanCost(pool,lookup,false);const improved=reducePlanCost(pool,lookup,true,0,true);return {old,improved,plan:state.plan,total:state.total};`)();
assert.deepEqual(fixture,{old:0,improved:1,plan:['fav','cheap'],total:6});
for(const id of ["ffCookOncePreview","ffCookOnceOutput","ffBudgetRealityOutput"])assert.equal(appHtml.split('id="'+id+'"').length,2);
const lines=appSource.split('\n');
const products=JSON.parse(lines.find(x=>x.startsWith("const P=")).slice(8,-1));
const additions=JSON.parse(lines.find(x=>x.startsWith("D.push(...")).slice(10,-2));
const ids=[...lines.find(x=>x.startsWith("const D=")).matchAll(/"id":"([^"]+)"/g)].map(m=>m[1]).concat(additions.map(m=>m.id));
assert.equal(ids.length,new Set(ids).size);
for(const recipe of additions){
  assert(recipe.steps.length>=4);
  for(const [id,q] of Object.entries(recipe.i)){
    assert(products[id]&&q>0&&Number.isFinite(q));
    if(['each','slice'].includes(products[id].u))assert(q<=20);
  }
  assert(Object.entries(recipe.i).reduce((sum,[id,q])=>sum+q/products[id].pack*products[id].p,0)<10);
}
console.log('PASS syntax, model quote isolation, below-budget swap protection, DOM hooks, catalogue and portion bounds');
