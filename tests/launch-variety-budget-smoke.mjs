// Launch-ready guardrails: weekly dinner variety and honest price estimates.
// Synthetic households only; no customer data, billing changes or external price requests.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../app/index.html',import.meta.url),'utf8');
const raw=readFileSync(new URL('../app/app.js',import.meta.url),'utf8');
const stripped=raw.replace(/\bbootstrapFarefully\(\);\s*$/,'');
assert.notEqual(stripped,raw,'Test should run without network login');
const el={style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},dataset:{},
 value:'',checked:false,innerHTML:'',textContent:'',addEventListener(){},setAttribute(){},querySelector(){return null},querySelectorAll(){return []}};
const store=new Map();
const ctx=vm.createContext({
 document:{documentElement:el,body:el,getElementById:()=>el,querySelectorAll:()=>[],querySelector:()=>el,addEventListener(){}},
 window:{addEventListener(){},location:{reload(){}}},
 localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},
 navigator:{},console:{warn(){},error(){},log(){}},setTimeout:()=>0,clearTimeout(){},
 fetch:async()=>{throw Error('Network requests blocked in regression test')}
});
vm.runInContext(stripped,ctx);
const run=code=>vm.runInContext(code,ctx,{timeout:20000});
run("FAREFULLY_FEATURES={plus:true,may_generate_14_day:true,paid_plan_limits_live:true,available:true}");
assert.match(html,/id="basketBudgetInsights"/,'Basket should explain how estimates are assembled');
assert.match(html,/app\.js\?v=1214-integrated1/,'Release must invalidate the cached planner JavaScript');
assert.match(raw,/Model difference/,'Retailer model comparisons must not claim real savings');
assert.match(raw,/x\.q\.matched>0/,'No recent-match badge without matched ingredient lines');
assert.match(raw,/No current supermarket price matches/,'No real-time pricing claims from stale data');
assert.match(raw,/function weeklyVarietyPenalty/,'Weekly staple/protein diversity needs to be scored');
assert.equal(run("liveRowFresh({fetchedAt:new Date(Date.now()+86400000).toISOString()})"),false,'Future-dated records cannot count as current');
assert.equal(run("liveRowFresh({fetchedAt:new Date(Date.now()-3600000).toISOString()})"),true,'Recent records count as fresh');
assert.match(html,/id="ffPersonalPriceForm"/);
run("state=def();state.supermarket='Aldi';LIVE_ROWS=[]");
const originalRicePrice=run("retailerItemPrice('rice','Aldi')");
assert.equal(run("savePersonalPackPrice('Aldi','rice',87)"),true);
assert.equal(run("retailerItemPrice('rice','Aldi')"),.87);
assert.notEqual(run("retailerItemPrice('rice','Tesco')"),.87,'Personal prices must be supermarket-specific');
assert.equal(run("savePersonalPackPrice('Aldi','rice',99)"),true);
assert.equal(run("state.personalPrices.length"),1);
assert.equal(run("retailerItemPrice('rice','Aldi')"),.99);
assert.equal(run("savePersonalPackPrice('Aldi','rice',-1)"),false);
assert.equal(run("savePersonalPackPrice('Unknown','rice',99)"),false);
assert.equal(run("savePersonalPackPrice('Aldi','rice',99,new Date(Date.now()+86400000).toISOString())"),false);
run("state.personalPrices[0].date=new Date(Date.now()-31*86400000).toISOString()");
assert.equal(run("retailerItemPrice('rice','Aldi')"),originalRicePrice);
run("state=def();state.supermarket='Aldi';state.need={rice:P.rice.pack};savePersonalPackPrice('Aldi','rice',99);LIVE_ROWS=[{retailer:'Aldi',canonicalIngredientId:'rice',productName:'Plain rice',packSize:'1kg',price:.25,fetchedAt:new Date().toISOString()}]");
assert.equal(run("hybridQuote('Aldi').total"),.99,'Explicit personal price takes precedence over public snapshot');
assert.equal(run("hybridQuote('Aldi').matched"),0);
run("state.personalPrices[0].pack=1;normalizeState()");
assert.equal(run("state.personalPrices.length"),0,'Changed model pack sizes invalidate old entries');
run("state=def();LIVE_ROWS=[]");
// A selected shop's actual pack count cannot leak into another shop's benchmark.
run("state=def();state.supermarket='Aldi';state.need={rice:1500};state.basket={rice:{packs:6,line:3,live:true}};LIVE_ROWS=[{retailer:'Aldi',canonicalIngredientId:'rice',productName:'Plain rice 250g',packSize:'250g',price:.50,fetchedAt:new Date().toISOString()}]");
assert.equal(run("quoteForRetailer('Aldi').total"),3);
assert.equal(run("quoteForRetailer('Lidl').total"),run("2*retailerItemPrice('rice','Lidl')"));
assert.equal(run("quoteForRetailer('Aldi').matched"),1);
assert.equal(run("quoteForRetailer('Lidl').modelled"),1);
run("savePersonalPackPrice('Lidl','rice',99)");
assert.equal(run("quoteForRetailer('Lidl').total"),1.98);
assert.equal(run("quoteForRetailer('Lidl').personal"),1);
assert.equal(run("quoteForRetailer('Lidl').modelled"),0);
run("state.pantry.rice=1000");
assert.equal(run("quoteForRetailer('Lidl').total"),.99);
run("state.pantry.rice=1500");
assert.equal(run("quoteForRetailer('Lidl').eligible"),0);
run("state=def();LIVE_ROWS=[{retailer:'Aldi',canonicalIngredientId:'rice',productName:'Plain rice',packSize:'1kg',price:1,available:false,fetchedAt:new Date().toISOString()}]");
assert.equal(run("hasFreshRetailerRows('Aldi')"),false);
run("state=def();LIVE_ROWS=[]");
assert.match(html,/id="ffFavourites"/);
run("state=def();state.plan=['curry'];state.ratings={cottage:'love',curry:'good'}");
assert.equal(run("householdFavourites().map(m=>m.id).join(',')"),'cottage');
run("state.ratings.cottage='never'");
assert.equal(run("householdFavourites().length"),0);
run("state=def();state.plan=['curry'];state.ratings={cottage:'love'};state.checked={rice:true}");
assert.equal(run("replaceWithFavourite('cottage',0)"),false);
assert.equal(run("state.plan[0]"),'curry');
run("state=def();LIVE_ROWS=[]");
const stale=run("hasFreshRetailerRows('Aldi')");assert.equal(stale,false);
run("LIVE_ROWS=[{retailer:'Aldi',fetchedAt:'2026-10-08T19:35:00Z',price:1,productName:'Test product',packSize:'500g'}]");
assert.equal(run("hasFreshRetailerRows('Aldi')"),false,'October product prices cannot be shown as fresh for a November launch');
const snapshot=JSON.parse(readFileSync(new URL('../app/live-prices.json',import.meta.url),'utf8'));
assert.ok(Array.isArray(snapshot),'Public feed must be a list');
assert.ok(snapshot.every(row=>run("reviewedPriceObservation("+JSON.stringify(row)+")")),'Unverified records must never enter the public feed');
for(const row of snapshot){const id=run('ingredientForLive('+JSON.stringify(row)+')');assert.equal(id,row.canonicalIngredientId,'Incorrect ingredient mapping: '+row.productName);assert.ok(run('parsePackQuantity('+JSON.stringify(row.packSize)+',P['+JSON.stringify(id)+'].u,'+JSON.stringify(row.productName)+')')>0,'Unusable pack: '+row.productName);assert.ok(row.stockConfirmed===false,'Listing must not claim local stock');}
const fixture={retailer:'Aldi',productName:'Plain rice',packSize:'1kg',canonicalIngredientId:'rice',price:1,sourceUrl:'https://example.invalid/rice',sourceType:'retailer-product',verificationStatus:'verified',evidenceRef:'synthetic-test-only',observedAt:new Date().toISOString()};
const old={...fixture,verificationStatus:undefined,sourceType:'retailer-listing',fetchedAt:new Date().toISOString()};
assert.equal(run("latestRows("+JSON.stringify([old]) +").length"),0,'A fresh listing without verified observation must be rejected');
assert.equal(run("latestRows("+JSON.stringify([fixture]) +").length"),1,'Reviewed synthetic fixture should enter the feed');
assert.equal(run("latestRows("+JSON.stringify([{...fixture,observedAt:new Date(Date.now()+86400000).toISOString()}]) +").length"),0,'Future evidence is invalid');
assert.equal(run("latestRows("+JSON.stringify([{...fixture,evidenceRef:''}]) +").length"),0,'Missing evidence reference is invalid');
const expired={...fixture,observedAt:'2026-10-08T19:35:00Z',offerText:'Was £2',promoPrice:.8};
run('state=def();LIVE_ROWS='+JSON.stringify([expired])+';OFFER_CACHE.key=""');
assert.equal(run("weeklyOffers('Aldi').length"),0,'Expired observations must not be promoted');
run("LIVE_ROWS=[];state=def()");
const local=JSON.parse(run("JSON.stringify({rice:D.find(m=>mealStaple(m)==='rice'&&mealProtein(m)==='Chicken')?.id,alternative:D.find(m=>mealStaple(m)!=='rice'&&mealProtein(m)==='Beef')?.id})"));
assert.ok(local.rice&&local.alternative,'Expected different staple/protein test dinners');
const repeated=run("weeklyVarietyPenalty(D.find(m=>m.id==="+JSON.stringify(local.rice)+"),1,["+JSON.stringify(local.rice)+","+JSON.stringify(local.rice)+"],new Map(D.map(x=>[x.id,x])))");
const alternative=run("weeklyVarietyPenalty(D.find(m=>m.id==="+JSON.stringify(local.alternative)+"),1,["+JSON.stringify(local.rice)+","+JSON.stringify(local.alternative)+"],new Map(D.map(x=>[x.id,x])))");
assert.ok(repeated>alternative,'Consecutive matching protein/staple should receive a stronger penalty');
for(const days of [7,14]){
 for(const priority of ['variety','budget','balance']){
  run("state=def();state.days="+days+";state.adults=2;state.children=3;state.supermarket='Aldi';state.budget=10000;state.useWeeklyOffers=false;state.priority="+JSON.stringify(priority)+";state.taste.ingredients.polenta=-2;build()");
  const meals=JSON.parse(run("JSON.stringify(state.plan.map((id,i)=>({id,protein:mealProtein(meal(i)),staple:mealStaple(meal(i)),styles:mealStyles(meal(i)),blocked:hardBlocked(meal(i))})))"));
  assert.equal(meals.length,days,'Plan should fill '+days+' days for '+priority);
  assert.equal(new Set(meals.map(x=>x.id)).size,days,'Avoid identical dinners for '+priority);
  assert.ok(meals.every(m=>!m.blocked),'Strict exclusions were bypassed');
  for(let w=0;w<days/7;w++){
   const week=meals.slice(w*7,w*7+7);
   for(const side of ['wedges','chips']){
    assert.ok(week.filter(m=>m.styles.includes(side)).length<=1,'Repeat '+side+' week '+w);
   }
  }
 }
}
// Budget swaps rank whole-basket estimated reductions ahead of cost increases.
assert.equal(run("compareSwapOptions({delta:-4,fit:60},{delta:2,fit:99},true)"),-1);
assert.ok(run("compareSwapOptions({delta:-4,fit:60},{delta:-1,fit:99},true)")<0);
assert.ok(run("compareSwapOptions({delta:-4,fit:60},{delta:2,fit:99},false)")>0);
assert.match(raw,/Estimated whole basket:/);
assert.match(html,/id="wholeShopBudgetForm"/);
assert.deepEqual(JSON.parse(run("JSON.stringify(wholeShopBudgetEstimate(83.42,25,100))")),{combined:108.42,remaining:-8.42});
assert.deepEqual(JSON.parse(run("JSON.stringify(wholeShopBudgetEstimate(83.42,10,100))")),{combined:93.42,remaining:6.58});
assert.match(html,/id="ffSurplusIdeas"/);
assert.match(html,/id="ffReceiptComparison"/);
assert.deepEqual(JSON.parse(run("JSON.stringify(receiptComparison({actual:8300,budget:10000,estimate:8000}))")),{actual:8300,budget:10000,estimate:8000,budgetDifference:1700,estimateDifference:-300});
assert.equal(run("receiptComparison({actual:-1,budget:100,estimate:100})"),null);
run("state=def();state.supermarket='Aldi';state.pantry={rice:900};globalThis.reuseMeal=allDinners().find(m=>!hardBlocked(m)&&Object.keys(effectiveIngredients(m.i)).length>1)");
const reuseBefore=run("JSON.stringify(state)");
run("globalThis.reuseRows=Object.entries(effectiveIngredients(reuseMeal.i)).map(([id,q])=>({id,surplus:q*pf()}))");
assert.ok(run("surplusMealOptions(reuseRows).some(x=>x.total===0)"));
assert.equal(run("JSON.stringify(state)"),reuseBefore,'Reuse preview must not consume pantry stock or edit the plan');
assert.equal(run("surplusMealOptions([]).length"),0);
run("state.ratings[reuseMeal.id]='never'");
assert.ok(run("surplusMealOptions(reuseRows).every(x=>x.id!==reuseMeal.id)"));
assert.match(html,/id="ffBasketReview"/);
run("state=def();state.plan=[]");
const review=JSON.parse(run("JSON.stringify(basketReviewRows({rice:{line:2,packs:2},bread:{line:1,packs:1}},{rice:P.rice.pack*1.5,bread:P.bread.pack/2},{rice:P.rice.pack/4}))"));
assert.equal(review.length,2);assert.equal(review[0].id,'rice');
assert.equal(review[0].surplus,run("P.rice.pack*.75"));
assert.equal(review[0].unusedValue,.75);
assert.equal(run("basketReviewRows({rice:{line:2,packs:1}},{rice:P.rice.pack*2},{})[0].surplus"),null);
assert.equal(run("basketReviewRows({rice:{line:2,packs:1,live:true,liveQuote:{items:[{packs:2,row:{_qty:250}},{packs:1,row:{_qty:100}}]}}},{rice:450},{})[0].surplus"),150);
assert.equal(run("state.checked={rice:true};basketReviewLocked()"),true);
assert.equal(run("state.checked={};state.trolley={};basketReviewLocked()"),true);
assert.equal(run("state.trolley=null;basketReviewLocked()"),false);
assert.match(html,/id="ffPackedLunchMode"/);
run("state=def();state.supermarket='Aldi';state.budget=100;build();state.packedLunchMode=true;calc()");
assert.equal(run("state.plan.length"),7);
assert.ok(run("Array.from({length:7},(_,i)=>slotFor(lunch,i)).every(m=>m&&PACKED_LUNCH_NAMES.has(m.n)&&!objectBlocked(m.i,m.n))"));
assert.ok(run("state.need.bread>0||state.need.wraps>0"));
run("state.dietPattern='vegan';state.allergens=['gluten','sesame'];state.taste.ingredients.cheese=-2");
assert.ok(run("Array.from({length:7},(_,i)=>slotFor(lunch,i)).every(m=>!m||!objectBlocked(m.i,m.n))"));
run("state=def();delete state.packedLunchMode;normalizeState()");
assert.equal(run("state.packedLunchMode"),false);
assert.match(html,/id="ffFamilyAllowance"/);
assert.equal(run("familyAllowanceTotal(['12.50','10','15','4','8.25',''])"),49.75);
assert.equal(run("familyAllowanceTotal(['0.10','0.20','','','',''])"),0.30);
assert.equal(run("familyAllowanceTotal(['-1','','','','',''])"),null);
assert.equal(run("familyAllowanceTotal(['0.001','','','','',''])"),null);
assert.equal(run("familyAllowanceTotal(['4000','2000','','','',''])"),null);
assert.equal(run("normaliseExtrasAllowance(-10)"),0);
assert.equal(run("normaliseExtrasAllowance(Infinity)"),0);
assert.equal(run("state=def();delete state.extrasAllowance;normalizeState();state.extrasAllowance"),0);
assert.equal(run("state=def();state.budget=25;state.extrasAllowance=10;mealBudgetTarget()"),15);
assert.equal(run("state.budget=0;mealBudgetTarget()"),0);
assert.equal(run("state=def();state.supermarket='Aldi';state.pantry={rice:P.rice.pack};modelPackIncrement({}, {rice:P.rice.pack/pf()}, 'Aldi')"),0,'Owned pack should cover the ingredient');
assert.equal(run("state.pantry={};modelPackIncrement({rice:P.rice.pack/2},{rice:P.rice.pack/(2*pf())},'Aldi')"),0,'Shared pack should cover both meals without a second purchase');
run("state=def();state.supermarket='Aldi';state.budget=10000;state.priority='balance';state.taste.ingredients.polenta=-2;build();state.budget=0;calc()");
const beforePlan=run("JSON.stringify(state.plan)"), beforeCost=run("state.total");
run("previewBudgetRescue()");
assert.equal(run("JSON.stringify(state.plan)"),beforePlan,'Preview cannot change the saved plan');
assert.equal(run("state.total"),beforeCost,'Preview must restore the full basket');
if(run("!!budgetRescuePreview")){
 assert.ok(run("budgetRescuePreview.after<budgetRescuePreview.before"));
 assert.ok(run("budgetRescuePreview.candidate.every(id=>!hardBlocked(allDinners().find(m=>m.id===id)))"));
 run("state.checked={rice:true};applyBudgetRescue()");
 assert.equal(run("JSON.stringify(state.plan)"),beforePlan,'Reject stale preview once shopping has started');
}
run("state=def();state.setupComplete=state.tasteComplete=state.dietComplete=true;state.supermarket='Aldi';state.budget=100;state.taste.ingredients.polenta=-2;build()");
const usual=run("JSON.stringify(state)");
for(const days of [1,3,6,7]){
 const p=JSON.parse(run("JSON.stringify(createPaydayPreview("+days+",25,5))"));
 assert.equal(p.plan.length,days);
 assert.equal(p.cash,25);assert.equal(p.reserve,5);
 assert.equal(run("JSON.stringify(state)"),usual,'Preview cannot mutate usual plan or budget');
 assert.ok(p.plan.every(id=>run("!hardBlocked(allDinners().find(m=>m.id==="+JSON.stringify(id)+"))")));
}
assert.equal(run("createPaydayPreview(3,10,20)"),null);
assert.equal(run("createPaydayPreview(8,25,0)"),null);
assert.equal(run("planBRemaining('75','32.50')"),42.5);
assert.equal(run("planBRemaining('20','25')"),0);
assert.equal(run("planBRemaining('','25')"),null);
assert.equal(run("planBRemaining('25','-1')"),null);
assert.equal(run("planBRemaining('25.001','1')"),null);
assert.match(html,/id="ffPlanBPreview"/);
assert.match(html,/id="ffRecordedSpend"/);
assert.deepEqual(JSON.parse(run("JSON.stringify(recordedSpendSummary([{date:'2026-12-10',budget:8000,estimate:7500,actual:7000},{date:'2026-11-10',budget:8000,estimate:7500,actual:6000},{date:'2027-01-01',budget:8000,estimate:7500,actual:5000}],Date.parse('2026-12-16')))")), {current:{count:1,total:7000},previous:{count:1,total:6000}});
assert.equal(run("paydayWithinBudget({combined:25,cash:25,missingSlots:[]})"),true);
assert.equal(run("paydayWithinBudget({combined:25.01,cash:25,missingSlots:[]})"),false);
assert.equal(run("paydayWithinBudget({combined:20,cash:25,missingSlots:['lunch']})"),false);
run("paydayPreview=createPaydayPreview(3,0,0);applyPaydayPreview()");
assert.equal(run("JSON.stringify(state)"),usual,"Over-budget preview must never replace the saved plan");
run("state.checked={rice:true}");
assert.equal(run("createPaydayPreview(3,25,0)"),null);
run("state.checked={};state.paydayBackup={days:7,budget:100,extrasAllowance:0,priority:'balance',plan:state.plan.slice()};state.days=3;normalizeState()");
assert.equal(run("state.days"),3,'Saved short plan survives normalisation');
assert.match(html,/id="paydayPanel"/);
assert.equal(run("actualPennies('2.49')"),249);
assert.equal(run("actualPennies('0')"),0);
assert.equal(run("actualPennies('')"),null);
assert.equal(run("actualPennies('-1')"),null);
assert.equal(run("actualPennies('2.499')"),null);
run("state=def();state.basket={rice:{line:1}};state.shoppingExtras=[{id:'soap',name:'Soap'}];state.trolley={budget:2500,estimate:2300,retailer:'Aldi',lines:[]}");
assert.equal(run("setActualLine('rice',249)"),true);
assert.equal(run("setActualLine('rice',199)"),true);
assert.equal(run("setActualLine('extra:soap',150)"),true);
assert.equal(run("trolleyTotal()"),349,'Edit replaces price; extras count in actual total');
assert.equal(run("setActualLine('unknown',200)"),false);
assert.equal(run("recordActualReceipt(420,'2026-11-25T12:00:00Z')"),true);
assert.equal(run("state.trolley"),null);
assert.equal(run("state.receiptHistory[0].actual"),420);
assert.equal(run("state.receiptHistory[0].budget"),2500);
assert.equal(run("state.receiptHistory[0].estimate"),2300);
assert.match(html,/id="actualTrolleyPanel"/);
run("state=def();state.supermarket='Aldi';state.pantry={};state.taste.ingredients.polenta=-2;globalThis.cupTest=allDinners().find(m=>!hardBlocked(m)&&Object.keys(effectiveIngredients(m.i)).length>1)");
assert.ok(run("cupboardMealQuote(cupTest).total>0"));
run("state.pantry=Object.fromEntries(Object.entries(effectiveIngredients(cupTest.i)).map(([id,q])=>[id,q*pf()]))");
assert.equal(run("cupboardMealQuote(cupTest).total"),0,'Exact pantry stock covers all listed ingredients');
assert.ok(run("cupboardMealOptions(0).some(x=>x.id===cupTest.id)"));
const pantryBefore=run("JSON.stringify(state.pantry)");
run("cupboardMealOptions(500)");
assert.equal(run("JSON.stringify(state.pantry)"),pantryBefore,'Browsing alternatives cannot deduct stock');
run("globalThis.shortKey=Object.keys(effectiveIngredients(cupTest.i))[0];state.pantry[shortKey]=0");
assert.ok(run("cupboardMealQuote(cupTest).total>0"));
assert.ok(run("cupboardMealQuote(cupTest).missing.some(x=>x.id===shortKey&&x.packs>=1)"));
run("state.ratings[cupTest.id]='never'");
assert.equal(run("cupboardMealQuote(cupTest)"),null);
assert.match(html,/id="cupboardMealPanel"/);
assert.match(raw,/Average planned grocery cost per day/);
assert.match(raw,/function chooseSwap\(id\)\{const candidate=allDinners\(\).find\(m=>m.id===id\);if\(!candidate\|\|hardBlocked\(candidate\)/);
console.log('Farefully launch variety/budget checks passed: 7/14-day choices, strict exclusions, stale-price labels, model explanations, budget swap ranking.');

const benchmark=JSON.parse(readFileSync(new URL('../docs/grocery-evidence/benchmark-2026-11-29.json',import.meta.url),'utf8'));
assert.ok(benchmark.items.length>=74,'Expected broad benchmark audit');
assert.equal(new Set(benchmark.items.map(r=>r.ingredient)).size,benchmark.items.length);
for(const row of benchmark.items){
 const actual=JSON.parse(run('JSON.stringify(P['+JSON.stringify(row.ingredient)+'])'));
 assert.equal(actual.pack,row.modelPack,'Preserve household pack sizes');
 assert.equal(actual.u,row.unit);
 assert.equal(actual.p,row.benchmark,'Benchmark audit must match planner');
 assert.ok(row.source.startsWith('https://')&&row.sourcePrice>0&&row.sourcePack>0);
 assert.ok(row.benchmark+1e-9>=row.sourcePrice*row.modelPack/row.sourcePack,'No optimistic pack normalisation');
}
assert.ok(run('P.chicken.p')>=7,'Fresh chicken fallback must not use the obsolete £4.25/kg value');

const fullAudit=JSON.parse(readFileSync(new URL('../docs/grocery-evidence/full-catalogue-2026-11-29.json',import.meta.url),'utf8'));
assert.equal(fullAudit.items.length,250);
assert.equal(new Set(fullAudit.items.map(x=>x.id)).size,250);
assert.deepEqual(fullAudit.items.map(x=>x.id).sort(),JSON.parse(run('JSON.stringify(Object.keys(P))')).sort());
for(const item of fullAudit.items){const model=JSON.parse(run('JSON.stringify(P['+JSON.stringify(item.id)+'])'));assert.equal(item.price,model.p);assert.equal(item.pack,model.pack);assert.equal(item.unit,model.u);assert.ok(model.p>0&&Number.isFinite(model.p));if(item.status==='historical-or-approximate-reference')assert.ok(item.price>=item.previousPrice,'Historical references must not reduce the budget');if(item.status==='unresolved-retained-estimate')assert.ok(!item.referenceUrl,'Unresolved entries must not pretend to have sources');}

// Actual planner context: linked lunch must count source ingredients twice, not buy original lunch.
run("state=def();state.supermarket='Aldi';state.plan=['lentilbolo','cottage'];state.planGeneration=5;state.packedLunchMode=false;calc()");
const originalNeed=JSON.parse(run("JSON.stringify(state.need)"));
const extraDinner=JSON.parse(run("JSON.stringify(effectiveIngredients(meal(0).i))"));
const removedLunch=JSON.parse(run("JSON.stringify(effectiveIngredients(slotFor(lunch,1).i))"));
const factor=run("pf()");
run("state.cookOnceLink=ffCookOnceMakeLink({from:0,to:1});calc()");
assert.equal(run("!!ffCookOnceValidLink()"),true);
const linkedNeed=JSON.parse(run("JSON.stringify(state.need)"));
for(const id of new Set([...Object.keys(originalNeed),...Object.keys(extraDinner),...Object.keys(removedLunch)]))assert.ok(Math.abs((linkedNeed[id]||0)-((originalNeed[id]||0)+factor*((extraDinner[id]||0)-(removedLunch[id]||0))))<1e-7,'Incorrect linked ingredient '+id);
assert.equal(run("ffCookOnceLunch(1).id"),'lentilbolo');
run("state.plan[0]='cottage';calc()");assert.equal(run("ffCookOnceValidLink()===null"),true);
run("state.plan[0]='lentilbolo';calc()");assert.equal(run("!!ffCookOnceValidLink()"),true,'Hypothetical swap must not permanently remove a saved link');
run("state.ratings.lentilbolo='never';calc()");assert.equal(run("ffCookOnceValidLink()===null"),true);
run("delete state.ratings.lentilbolo;state.adults++;calc()");assert.equal(run("ffCookOnceValidLink()===null"),true);
run("state.adults--;state.cookOnceLink=null;calc()");
assert.deepEqual(JSON.parse(run("JSON.stringify(state.need)")),originalNeed);
console.log('Linked meal accounting, dietary and portion changes, hypothetical swaps, and undo passed');

run("state=def();state.supermarket='Aldi';state.pantry={carrots:500};LIVE_ROWS=[]");
const useFirstBefore=run("JSON.stringify(state.pantry)");
assert.ok(run("cupboardMealOptions(10000,'carrots').length")>0);
assert.ok(run("cupboardMealOptions(10000,'carrots').every(x=>Number(effectiveIngredients(allDinners().find(m=>m.id===x.id).i).carrots)>0)"));
assert.equal(run("cupboardMealOptions(10000,'rice').length"),0);
assert.equal(run("JSON.stringify(state.pantry)"),useFirstBefore);
console.log('Use-first pantry ingredient filter passed');

// Frozen cooked meals are separate from the pantry; invalid quantities never deplete stock.
run("state=def();state.supermarket='Aldi';state.plan=['lentilbolo','cottage'];calc()");
const freezerBasketBefore=run("JSON.stringify(state.need)");
run("state.freezerMeals=ffNormalizeFreezer([{id:'a',name:'Soup',portions:4,frozen:'2026-12-01',review:'2026-12-10'}],'2026-12-12');calc()");
assert.equal(run("JSON.stringify(state.need)"),freezerBasketBefore);
assert.equal(run("ffFreezerConsume(state.freezerMeals,'a',1,'2026-12-12')[0].portions"),3);
assert.equal(run("ffFreezerConsume(state.freezerMeals,'a',5,'2026-12-12')===null"),true);
assert.equal(run("ffFreezerConsume(state.freezerMeals,'a',4,'2026-12-12').length"),0);
assert.equal(run("state.freezerMeals[0].portions"),4);
assert.equal(run("ffDateKey('2026-02-30')===null"),true);
assert.equal(run("ffNormalizeFreezer([{id:'x',name:'Soup',portions:1,frozen:'2026-12-13'}],'2026-12-12').length"),0);
const receiptFixture=[{date:'2026-12-12',actual:8000,budget:10000,estimate:8500},{date:'2026-11-13',actual:12000,budget:10000,estimate:11000},{date:'2026-11-12',actual:4000,budget:6000,estimate:5000},{date:'2026-12-13',actual:1,budget:100,estimate:100}];
assert.deepEqual(JSON.parse(run("JSON.stringify(ffReceiptPeriod("+JSON.stringify(receiptFixture)+",30,'2026-12-12'))")),{actual:20000,budget:20000,estimate:19500,count:2,budgetDifference:0,estimateDifference:-500,mean:10000});
assert.equal(run("ffReceiptPeriod("+JSON.stringify(receiptFixture)+",90,'2026-12-12').count"),3);
console.log('Freezer ledger separation and spending-period checks passed');

// Freezer allocation: same-dinner replacement, separate stock, and invalidation.
run("state=def();active='freezer-test';state.supermarket='Aldi';state.plan=['lentilbolo','cottage'];state.planGeneration=7;state.freezerMeals=[{id:'a',name:'Lentils',portions:5,frozen:'2026-12-01'}];calc()");
const freezerOriginal=JSON.parse(run("JSON.stringify(state.need)"));
const freezerIngredients=JSON.parse(run("JSON.stringify(effectiveIngredients(meal(0).i))"));
const freezerFactor=run("pf()");
assert.equal(run("!!ffFreezerMakeDinner(0,'a')"),true);
run("state.freezerDinner=ffFreezerMakeDinner(0,'a');calc()");
assert.equal(run("!!ffFreezerDinnerValid()"),true);
assert.equal(run("state.freezerMeals[0].portions"),5);
assert.equal(run("ffFreezerMakeDinner(1,'a')===null"),true);
const freezerLinked=JSON.parse(run("JSON.stringify(state.need)"));
for(const id of Object.keys(freezerOriginal))assert.ok(Math.abs((freezerLinked[id]||0)-(freezerOriginal[id]-(freezerIngredients[id]||0)*freezerFactor))<1e-7,'Incorrect freezer quantity '+id);
run("state.children++;calc()");assert.equal(run("ffFreezerDinnerValid()===null"),true);
run("state.children--;state.ratings.lentilbolo='never';calc()");assert.equal(run("ffFreezerDinnerValid()===null"),true);
run("delete state.ratings.lentilbolo;state.freezerMeals[0].portions=4;calc()");assert.equal(run("ffFreezerDinnerValid()===null"),true);
run("state.freezerMeals[0].portions=5;state.freezerMeals=ffFreezerConsume(state.freezerMeals,'a',5);state.freezerDinner.eaten=true;calc()");
assert.equal(run("!!ffFreezerDinnerValid()&&state.freezerMeals.length===0"),true);
assert.deepEqual(JSON.parse(run("JSON.stringify(state.need)")),freezerLinked);
run("state.freezerDinner=null;calc()");assert.deepEqual(JSON.parse(run("JSON.stringify(state.need)")),freezerOriginal);
run("state=null;active=null;farefullyUpdatePaidControls()");
console.log('Freezer dinner allocation, stock and startup checks passed');

// Multiple leftover allocations share one basket; membership limits new proposals only.
run("state=def();active='multi-test';state.supermarket='Aldi';state.plan=['lentilbolo','lentilpie','cottage'];state.planGeneration=8;calc()");
const multiBase=JSON.parse(run("JSON.stringify(state.need)"));
const multiDinners=JSON.parse(run("JSON.stringify([effectiveIngredients(meal(0).i),effectiveIngredients(meal(1).i)])"));
const multiLunches=JSON.parse(run("JSON.stringify([effectiveIngredients(slotFor(lunch,1).i),effectiveIngredients(slotFor(lunch,2).i)])"));
const multiFactor=run("pf()");
run("state.cookOnceLink=[ffCookOnceMakeLink({from:0,to:1}),ffCookOnceMakeLink({from:1,to:2})];calc()");
assert.equal(run("ffCookOnceValidLinks().length"),2);
const multiNeed=JSON.parse(run("JSON.stringify(state.need)"));
for(const id of new Set([...Object.keys(multiBase),...Object.keys(multiNeed)]))assert.ok(Math.abs((multiNeed[id]||0)-((multiBase[id]||0)+multiFactor*(multiDinners.reduce((s,m)=>s+(m[id]||0),0)-multiLunches.reduce((s,m)=>s+(m[id]||0),0))))<1e-7,'Incorrect multi-link quantity '+id);
assert.equal(run("ffCookOnceValidLinks([...state.cookOnceLink,state.cookOnceLink[0]]).length"),2);
run("FAREFULLY_FEATURES={available:true,plus:false};");assert.equal(run("ffCookOnceLimit()"),1);assert.equal(run("ffCookOnceValidLinks().length"),2);
run("FAREFULLY_FEATURES={available:true,plus:true};");assert.equal(run("ffCookOnceLimit()"),2);
run("state.ratings.lentilbolo='never';calc()");assert.equal(run("ffCookOnceValidLinks().length"),1);assert.equal(run("ffCookOnceLunch(2).id"),'lentilpie');
run("delete state.ratings.lentilbolo;state.cookOnceLink=null;calc()");assert.deepEqual(JSON.parse(run("JSON.stringify(state.need)")),multiBase);
console.log('Multiple leftover allocations, membership and independent invalidation passed');

// Coordinated freezer dinners and fresh-cooked leftovers may share a plan, not a source dinner.
run("state=def();active='combined-test';state.supermarket='Aldi';state.plan=['lentilbolo','lentilpie','cottage'];state.planGeneration=9;state.freezerMeals=[{id:'a',name:'Pie',portions:5,frozen:'2026-12-01'}];calc()");
const combinedOriginal=JSON.parse(run("JSON.stringify(state.need)"));
const combinedSource=JSON.parse(run("JSON.stringify(effectiveIngredients(meal(0).i))"));
const combinedFrozen=JSON.parse(run("JSON.stringify(effectiveIngredients(meal(1).i))"));
const combinedLunch=JSON.parse(run("JSON.stringify(effectiveIngredients(slotFor(lunch,1).i))"));
const combinedFactor=run("pf()");
run("state.cookOnceLink=ffCookOnceMakeLink({from:0,to:1});calc()");
assert.equal(run("ffFreezerMakeDinner(0,'a')===null"),true);
run("state.freezerDinner=ffFreezerMakeDinner(1,'a');calc()");
assert.equal(run("!!ffFreezerDinnerValid()&&ffCookOnceValidLinks().length===1"),true);
const combinedNeed=JSON.parse(run("JSON.stringify(state.need)"));
for(const id of new Set([...Object.keys(combinedOriginal),...Object.keys(combinedNeed)]))assert.ok(Math.abs((combinedNeed[id]||0)-((combinedOriginal[id]||0)+combinedFactor*((combinedSource[id]||0)-(combinedFrozen[id]||0)-(combinedLunch[id]||0))))<1e-7,'Incorrect combined quantity '+id);
assert.equal(run("state.freezerMeals[0].portions"),5);
assert.equal(run("ffCookOnceValidLinks([state.cookOnceLink,ffCookOnceMakeLink({from:1,to:2})]).length"),1);
run("globalThis.savedCombinedLink=state.cookOnceLink;state.cookOnceLink=null;calc()");
assert.equal(run("ffCookOnceAvailable()&&ffCookOnceDays()[1].dinner===null&&!!ffCookOnceDays()[1].lunch"),true);
run("state.cookOnceLink=savedCombinedLink;state.freezerMeals[0].portions=4;calc()");
assert.equal(run("ffFreezerDinnerValid()===null&&ffCookOnceValidLinks().length===1"),true);
run("state.freezerDinner=null;state.cookOnceLink=null;calc()");assert.deepEqual(JSON.parse(run("JSON.stringify(state.need)")),combinedOriginal);
console.log('Combined freezer and leftover accounting, conflicts, stock and undo passed');

// Catalogue growth: all additions resolve to valid product quantities and explicit methods.
assert.ok(run("D.length")>=261);
assert.equal(run("new Set(D.map(m=>m.id)).size"),run("D.length"));
assert.equal(run("D.filter(m=>m.id.startsWith('ff')).every(m=>Array.isArray(m.steps)&&m.steps.length>=4&&Object.entries(m.i).every(([id,q])=>P[id]&&Number.isFinite(q)&&q>0&&(!['each','slice'].includes(P[id].u)||q<=20)))"),true);
console.log('Expanded recipe catalogue identifiers, methods and quantity checks passed');

// Multiple freezer reservations: stock is cumulative, consumed stock is not reserved twice.
run("state=def();active='multi-freezer-test';state.supermarket='Aldi';state.plan=['lentilbolo','lentilpie','lentilpie','cottage','lentilpie'];state.planGeneration=10;state.freezerMeals=[{id:'a',name:'Pie',portions:10,frozen:'2026-12-01'},{id:'b',name:'Cottage',portions:5,frozen:'2026-12-01'}];calc()");
const multiFrozenBase=JSON.parse(run("JSON.stringify(state.need)"));
const multiFrozenMeals=JSON.parse(run("JSON.stringify([effectiveIngredients(meal(1).i),effectiveIngredients(meal(2).i),effectiveIngredients(meal(3).i)])"));
const multiFrozenFactor=run("pf()");
run("state.freezerDinner=ffFreezerMakeDinner(1,'a');calc()");
assert.equal(run("ffFreezerReserved('a')"),5);
assert.equal(run("ffFreezerMakeDinner(3,'a')===null"),true);
run("ffFreezerSaveDinners([...ffFreezerValidDinners(),ffFreezerMakeDinner(2,'a')]);calc()");
assert.equal(run("ffFreezerReserved('a')"),10);
assert.equal(run("ffFreezerMakeDinner(4,'a')===null"),true);
run("ffFreezerSaveDinners([...ffFreezerValidDinners(),ffFreezerMakeDinner(3,'b')]);calc()");
assert.equal(run("ffFreezerValidDinners().length"),3);
const multiFrozenNeed=JSON.parse(run("JSON.stringify(state.need)"));
for(const id of Object.keys(multiFrozenBase))assert.ok(Math.abs((multiFrozenNeed[id]||0)-(multiFrozenBase[id]-multiFrozenMeals.reduce((s,m)=>s+(m[id]||0),0)*multiFrozenFactor))<1e-7,'Incorrect multi-freezer quantity '+id);
assert.equal(run("state.freezerMeals.find(x=>x.id==='a').portions"),10);
run("globalThis.frozenRows=ffFreezerValidDinners();state.freezerMeals=ffFreezerConsume(state.freezerMeals,'a',5);ffFreezerSaveDinners(frozenRows.map(x=>x.day===1?{...x,eaten:true}:x));calc()");
assert.equal(run("ffFreezerReserved('a')"),5);
assert.equal(run("ffFreezerValidDinners().length"),3);
assert.deepEqual(JSON.parse(run("JSON.stringify(state.need)")),multiFrozenNeed);
run("state.freezerMeals.find(x=>x.id==='a').portions=4;calc()");
assert.equal(run("ffFreezerValidDinners().map(x=>x.day).join(',')"),'1,3');
console.log('Multiple freezer reservations, cumulative stock and consumption passed');

// Plan B cannot replace a plan with reserved leftovers or freezer dinners.
run("state.cookOnceLink={from:0,to:1};state.freezerDinner=null");
assert.equal(run("paydayCanChange()"),false);
run("state.cookOnceLink=null;state.freezerDinner={day:0}");
assert.equal(run("paydayCanChange()"),false);
run("state.freezerDinner=null");
