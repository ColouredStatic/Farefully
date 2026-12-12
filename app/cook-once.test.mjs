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
