// Curated family dinner coverage, dietary filters and planner priority.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const app=readFileSync(new URL('../app/app.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../app/index.html',import.meta.url),'utf8');
const noop=()=>{};
const el={style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop},dataset:{},value:'',checked:false,innerHTML:'',textContent:'',addEventListener:noop,setAttribute:noop,querySelectorAll:()=>[],querySelector:()=>null};
const ctx=vm.createContext({document:{documentElement:el,body:el,getElementById:()=>el,querySelectorAll:()=>[],querySelector:()=>el,addEventListener:noop},window:{addEventListener:noop,location:{reload:noop}},localStorage:{getItem:()=>null,setItem:noop,removeItem:noop},navigator:{},console:{warn:noop,error:noop,log:noop},setTimeout:()=>0,clearTimeout:noop,fetch:async()=>{throw Error('Network blocked')}});
vm.runInContext(app.replace(/\bbootstrapFarefully\(\);\s*$/,''),ctx);
const run=code=>vm.runInContext(code,ctx,{timeout:25000});
const ids=["shepherdclassic","chickenleekpastrypie","beefstewdumplings","lambhotpotclassic","roastporkloin","chickenescalopemash","minceonionmash","broccolimacaroni","leekpotatosoup"];
for(const id of ids){
 const m=JSON.parse(run('JSON.stringify(D.find(m=>m.id==='+JSON.stringify(id)+'))'));
 assert.ok(m.family&&m.t>0&&m.t<=240);
 assert.ok(Object.entries(m.i).every(([k,v])=>v>0&&run('!!P['+JSON.stringify(k)+']&&!!CANONICAL['+JSON.stringify(k)+']')));
 assert.ok(run('METHODS['+JSON.stringify(id)+'].length>=4'));
 assert.equal(run('RECIPE_PHOTOS['+JSON.stringify(id)+'].generated'),true);
 const asset=readFileSync(new URL('../app/recipe-images/'+id+'.webp',import.meta.url));
 assert.equal(asset.subarray(8,12).toString(),'WEBP');
 assert.ok(asset.length<100000);
}
assert.match(html,/data-key="Lamb"/);
run("state=def();state.supermarket='Aldi';state.useWeeklyOffers=false;state.budget=200;state.days=7;");
assert.equal(run("mealProtein(D.find(m=>m.id==='shepherdclassic'))"),'Lamb');
run("state.taste.proteins.Lamb=-2");
assert.equal(run("hardBlocked(D.find(m=>m.id==='shepherdclassic'))"),true);
run("state.taste.proteins.Lamb=0;state.ratings.shepherdclassic='never'");
assert.equal(run("hardBlocked(D.find(m=>m.id==='shepherdclassic'))"),true);
run("state.ratings={};state.dietPattern='vegetarian'");
assert.equal(run("hardBlocked(D.find(m=>m.id==='shepherdclassic'))"),true);
run("state.dietPattern='omnivore';state.avoidGroups=['pork']");
assert.equal(run("hardBlocked(D.find(m=>m.id==='roastporkloin'))"),true);
run("state=def();state.supermarket='Aldi';state.useWeeklyOffers=false;state.budget=200;state.days=7;state.novelty='balanced';");
assert.equal(run("preferredDinnerPool(D.filter(m=>!hardBlocked(m))).some(m=>m.id==='beefshepherdwraps')"),false);
run("state.ratings.beefshepherdwraps='love'");
assert.equal(run("preferredDinnerPool(D.filter(m=>!hardBlocked(m))).some(m=>m.id==='beefshepherdwraps')"),true);
run("state.ratings={};state.novelty='adventurous'");
assert.equal(run("preferredDinnerPool(D.filter(m=>!hardBlocked(m))).some(m=>m.id==='beefshepherdwraps')"),true);
for(const priority of ['balance','family','budget','quick','variety']){
 run("state=def();state.supermarket='Aldi';state.budget=200;state.days=7;state.priority="+JSON.stringify(priority)+";state.useWeeklyOffers=false;");
 for(let n=0;n<2;n++){
  run("build()");
  const meals=JSON.parse(run("JSON.stringify(state.plan.map((id,i)=>({name:meal(i).n,tier:familyDinnerTier(meal(i)),blocked:hardBlocked(meal(i)),time:meal(i).t})))"));
  assert.equal(meals.length,7);
  assert.ok(meals.every(m=>!m.blocked&&m.tier>0),JSON.stringify(meals));
  if(priority==='balance'||priority==='family')assert.ok(meals.filter(m=>m.tier===3).length>=4,JSON.stringify(meals));
  console.log(priority,meals.map(m=>m.name).join(' | '));
 }
}
console.log('Family dinner checks passed: nine illustrated recipes, known ingredients, exclusions, familiar selection, opt-in novelty and plan coverage.');
