// Farefully recipe photography smoke tests: synthetic data, no external requests.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const app=readFileSync(new URL('../app/app.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../app/index.html',import.meta.url),'utf8');
new vm.Script(app);
const stripped=app.replace(/\bbootstrapFarefully\(\);\s*$/,'');
assert.notEqual(stripped,app,'App bootstrap missing');
const noop=()=>{};
const shared={style:{},dataset:{},classList:{add:noop,remove:noop,toggle:noop},
  setAttribute:noop,addEventListener:noop,querySelector:()=>null,querySelectorAll:()=>[],
  innerHTML:'',textContent:'',hidden:false};
const context=vm.createContext({
  document:{documentElement:{dataset:{},style:{}},body:shared,
    getElementById:()=>shared,querySelector:()=>shared,querySelectorAll:()=>[],
    addEventListener:noop},
  window:{addEventListener:noop,location:{reload:noop}},
  localStorage:{getItem:()=>null,setItem:noop,removeItem:noop},
  navigator:{},console:{log:noop,warn:noop,error:noop},
  setTimeout:()=>0,clearTimeout:noop,fetch:async()=>{throw Error('No network')}
});
vm.runInContext(stripped,context,{timeout:15000});
const run=code=>vm.runInContext(code,context,{timeout:15000});
const curated=JSON.parse(run('JSON.stringify(RECIPE_PHOTOS)'));
const photos=Object.entries(curated);
const batch5Ids=["pizza","beefpastabake","chilli","stroganoff","mincehash","pestopasta","tomatochickenpasta","friedrice","chickenwraps","porknoodles","hampasta","gammonroast","tomatofish","fishwraps","lentilbolo","beanwraps","chickpeacouscous","vegnoodles","soychicken","chickencouscous","bbqchicken","chickenricebake","sausagepasta","sausagefriedrice","sausagehotpot","porkmeatballs","porktacos","tomatocheesepasta","beanpotatobake","broccolipasta","chickenhotpot","chickenmushroom","chickentomatobake","chickensweetcornpasta","chickenbroccoli","chickenbeanwraps","beefstewmash","beeflasagne2","meatloafmash","steakwedges","codchipspeas2","salmonwedgesbeans","cauliflowercheeseroast","lentildhal2","vegbeanminestrone","tofuteriyakirice","tofuvegnoodles","tofuncurry","falafelbowls","falafelwraps","blackbeantacos","blackbeanrice","lentilshepherd","halloumibowls"];
assert.equal(new Set(batch5Ids).size,54,'54 distinct recipe image additions');
const batch6Ids=["chickenmushroomrice","chickenpea_pasta","chickencouscous2","chickenpizzawraps","chickennuggetstyle","chickenbbqrice","chickencheesewrap","chickenvegsoup","chickenpotatocurry","chickenham_bake","beefcottagepots","beefrice","beefwrapbake","beefmushroompasta","beeftomatorice","beefcheesypasta","beefpotatoonepan","beefquesadilla","beefmeatballrice","sausagebeanpasta","sausagecheesybake","sausagecurry","sausagenoodles","sausagewraps","sausagepotatohash","porkfriedrice","porkpasta","porkrice","porkbeanwrap","baconpeapasta","baconcheeserice","hamfriedrice","tunapasta2","tunatomatopasta","tunarice","fishwedges","salmonpasta","salmontomato","tunawraps","fishfingerbuns","fishpasta","tunaquesadilla","salmonfriedrice","lentilcurry","beanrice","chickpearice"];
assert.equal(new Set(batch6Ids).size,46,'Distinct next-batch image additions');
assert.equal(photos.length,43+batch5Ids.length+batch6Ids.length,'All quality-checked recipe imagery must be mapped');
for(const id of [...batch5Ids,...batch6Ids]){
  assert.equal(curated[id]?.provider,'Farefully');
  assert.equal(curated[id]?.src,'/app/recipe-images/'+id+'.webp');
  assert.equal(curated[id]?.by,'Farefully');
}
assert.equal(new Set(photos.map(([,p])=>p.src)).size,photos.length,'Each curated meal needs a distinct image');
const ids=JSON.parse(run('JSON.stringify(D.map(m=>m.id))'));
assert.equal(new Set(ids).size,ids.length,'Dishes need distinct IDs');
for(const [id,photo] of photos){
  assert.ok(ids.includes(id),'Photo references missing dinner '+id);
  const provider=photo.provider||'Unsplash';
  if(provider==='Unsplash'){
    assert.match(photo.src,/^https:\/\/images\.unsplash\.com\/photo-[\w-]+\?/);
    assert.match(photo.source,/^https:\/\/unsplash\.com\/photos\//);
  }else if(provider==='Pexels'){
    assert.match(photo.src,/^https:\/\/images\.pexels\.com\/photos\/\d+\/pexels-photo-\d+\.jpeg\?/);
    assert.match(photo.source,/^https:\/\/www\.pexels\.com\/photo\//);
  }else if(provider==='Wikimedia Commons'){
    assert.match(photo.src,/^https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\//);
    assert.match(photo.source,/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    assert.match(photo.licenseUrl,/^https:\/\/creativecommons\.org\//);
  }else if(provider==='Farefully'){
    assert.equal(photo.generated,true,'Farefully-hosted images must be labelled as generated');
    if(photo.src.startsWith('/app/recipe-images/')){
      assert.equal(photo.src,'/app/recipe-images/'+id+'.webp');
      const asset=readFileSync(new URL('..'+photo.src,import.meta.url));
      assert.equal(asset.subarray(0,4).toString(),'RIFF');
      assert.equal(asset.subarray(8,12).toString(),'WEBP');
      assert.ok(asset.length<100000,'Recipe illustration should stay below 100 KB: '+id);
    }else assert.match(photo.src,/^https:\/\/static\.wixstatic\.com\/media\/[\w~-]+\.jpg$/);
    assert.equal(photo.source,photo.src,'Store the authoritative owned-media image URL');
    assert.match(photo.note,/AI-generated recipe illustration/);
  }else assert.fail('Unrecognised photo provider '+provider);
  assert.ok(photo.by.length>=3,'Photographer/creator attribution missing for '+id);
  if(provider!=='Farefully')assert.match(photo.src,/(?:w=1100|width=1100)/,'Stock photo should request a resized version');
  assert.equal(run("image(allDinners().find(m=>m.id==="+JSON.stringify(id)+"))"),photo.src);
}
assert.equal(run("image(allDinners().find(m=>m.id==='curry'))").includes('wixstatic.com'),true,
  'Existing recipe image must remain untouched');
assert.match(run("image(allDinners().find(m=>m.id==='beefnoodles'))"),/^data:image\/svg\+xml/,
  'Unphotographed recipes must keep the illustrated placeholder');
assert.match(run("photoBackground(allDinners().find(m=>m.id==='roast'))"),/data:image\/svg\+xml/,
  'Photo backgrounds need an illustrated fallback layer');
assert.ok(html.includes('id="recipePhotoCredit"'),'Photo attribution field absent');
assert.ok(app.includes('Photo is illustrative'),'Photo context missing');
assert.ok(app.includes("el.dataset.ffPhotoFallback='1'"),'Image loading fallback absent');
assert.match(app,/loading="lazy" decoding="async"/,'Card photos should lazy-load');
assert.deepEqual(
  JSON.parse(run("JSON.stringify(['pasta','chickenbacon','sausagecass','sausagetray','burgers','chickenburgers','fishpie','tunapasta','jacket','tunajackets','vegpastabake','chickpeacurry'].filter(id=>!RECIPE_PHOTOS[id]))")),
  [],'Every approved Batch 2 recipe must have a photograph'
);
assert.equal(run("RECIPE_PHOTOS.fishpie.license"),'CC BY-SA 3.0');
assert.equal(run("RECIPE_PHOTOS.tunajackets.license"),'CC0 1.0');
assert.equal(run("RECIPE_PHOTOS.chickpeacurry.provider"),'Pexels');
assert.match(app,/photo\.provider\|\|'Unsplash'/,'Credit renderer should support multiple libraries');
const batch3Ids=['omelette','fishrice','eggchipspeas2','tunafishcakeshome','baconeggskillet','breakfastdinner','roastchickenleft','beefshepherdwraps','eggchickpeacurry','porkchopsmash','beefburgerbowl','chillijackets2'];
assert.equal(new Set(batch3Ids).size,12,'Batch 3 recipe mapping must contain 12 distinct dishes');
assert.deepEqual(
  JSON.parse(run('JSON.stringify('+JSON.stringify(batch3Ids)+'.filter(id=>!RECIPE_PHOTOS[id]))')),
  [],'All 12 Batch 3 plan-prioritised dishes must have photos'
);
for(const id of batch3Ids){
  const photo=curated[id];
  assert.ok(photo.note?.length>40,'Photo mismatch/representation note required for '+id);
  assert.ok(photo.source.startsWith('https://'),'Source page required for '+id);
}
assert.equal(curated.chillijackets2.provider,'Unsplash','Chilli jacket meal uses original licensed Unsplash photograph');
assert.equal(curated.baconeggskillet.provider,'Pexels');
for(const id of ['beefshepherdwraps','beefburgerbowl']){
 assert.equal(curated[id].provider,'Farefully');
 assert.equal(curated[id].generated,true);
 assert.equal(curated[id].by,'Farefully');
}
assert.match(app,/photo\.generated\?'AI-generated Farefully recipe illustration/,'Generated photo disclosure must render without stock attribution');

const batch4Ids=['toad','chickenpie','traychicken','salmonpotatoes','chickennoodles','enchiladas','fishtacos','gammonegg'];
assert.equal(new Set(batch4Ids).size,8,'Batch 4 recipe entries must be distinct');
assert.deepEqual(JSON.parse(run('JSON.stringify('+JSON.stringify(batch4Ids)+'.filter(id=>!RECIPE_PHOTOS[id]))')),[],
  'All eight approved quality-first photographs must be mapped');
for(const id of batch4Ids) {
  assert.ok(curated[id].note.length>=70,'Every Batch 4 photograph needs a detailed recipe-match note');
  assert.equal(curated[id].generated,undefined,'Stock photography must not be labelled AI-generated');
}
assert.equal(curated.toad.license,'CC BY 2.0');
assert.equal(curated.gammonegg.license,'CC BY-SA 4.0');
assert.equal(curated.enchiladas.provider,'Pexels');
assert.equal(curated.fishtacos.provider,'Pexels');
for(const id of ['lentilbolo','broccolipasta']){
  assert.equal(curated[id].generated,true,'Previously deferred meal requires a recipe-matched original illustration');
}
// Listed existing gaps are temporary. New built-in recipes must carry dedicated imagery.
const temporarilyPending=["beefnoodles","beefbeanrice","lentilpasta","cheesebeanquesadilla","chickpeawraps","vegtraybake","mushroompasta","mushroomrice","broccolirice","vegcouscous","beanpasta","spinachpasta","tomatorice","eggjacket","cheesepotatopie","vegpizza","beanwedges","lentilpie","chickpeapasta","roastgammon2","chickenroasttray","sausageroast","chickenpie2","beefpotpie","sausagepie","roastfish","vegroast","hamcheesepie","tempehrice","tempehwraps","puytray","cannellinipasta","butterbeancurry","edamamefriedrice","halloumiwraps","eggbeanrice","tofupeanutrice","chickenkorma2","chickentikkabowls","chickenlemonrice","chickenwedgescorn","chickenleekmashpie","chickenmeatballrice","chickenpolenta","chickenquinoatray","chickencorntacos","chickengravyMash","beefpolenta","beeftacobowl","beefsweetpotatohash","porkapplewedges","porkpepperrice","bbqporkwedges","porkburgerswedges","sausagechipsbeans2","gammonpineapplerice","prawntomatorice","mackerelpotatosalad","sardinetomatopasta","pollockpotatotray","salmonquinoa","veggieburgerswedges","vegansausagemash","sweetpotatochickpeacurry2","butterbeanpotstew","vegfrittatawedges","falafelwedges2","blackbeanloadedwedges","mushroomstroganoff2","tofusweetpotatocurry","chickendrumroast","porkchoproast","haddocklemonroast","rootveglentilroast","lemonchickenricesoup","tomatofishbeanstew","smokychickpeaskillet","porkapplecasserole","creamyricelentils","prawnlemoncouscous","blackbeansweetjackets","beeflentilstuffedpepper"];
const missingDedicated=JSON.parse(run('JSON.stringify(D.filter(m=>image(m).startsWith("data:image/svg+xml")).map(m=>m.id))'));
assert.deepEqual(missingDedicated.sort(),temporarilyPending.sort(),'New built-in dinner must have dedicated recipe image');
for(const id of temporarilyPending){
  assert.equal(curated[id],undefined,'Unphotographed recipe must not be assigned an incorrect image: '+id);
  assert.ok(run('image(allDinners().find(m=>m.id==='+JSON.stringify(id)+'))').startsWith('data:image/svg+xml'),
    'Remaining unphotographed meal must keep illustrated fallback');
}
console.log('Recipe photography checks passed: '+photos.length+' mapped images, including '+(batch5Ids.length+batch6Ids.length)+' new local, labelled WebP illustrations; remaining gaps explicitly tracked.');

