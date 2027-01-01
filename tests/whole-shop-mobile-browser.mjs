// Browser check with synthetic household only; no external network or billing.
import assert from 'node:assert/strict';
import {readFileSync, mkdirSync} from 'node:fs';
import {chromium} from 'playwright';
const html=readFileSync(new URL('../app/index.html',import.meta.url),'utf8');
const raw=readFileSync(new URL('../app/app.js',import.meta.url),'utf8');
const app=raw.replace(/\bbootstrapFarefully\(\);\s*$/,'');
assert.notEqual(app,raw);
const browser=await chromium.launch({headless:true});
try{
 for(const width of [320,390,768,1280]){
  const page=await browser.newPage({viewport:{width,height:844},isMobile:width<500,deviceScaleFactor:1,hasTouch:width<500});
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.origin!=='http://farefully.test')return route.abort();
   if(u.pathname==='/app/')return route.fulfill({contentType:'text/html',body:html});
   if(u.pathname==='/app/app.js')return route.fulfill({contentType:'text/javascript',body:app});
   if(['/app/onboarding-polish.css','/app/onboarding-polish.js','/app/nutrition-data.js','/app/family-kitchen.css','/app/fridge-rescue.js','/app/fridge-rescue.css','/app/cook-once.mjs'].includes(u.pathname)){
     return route.fulfill({contentType:u.pathname.endsWith('.css')?'text/css':'text/javascript',body:readFileSync(new URL('..'+u.pathname,import.meta.url),'utf8')});
   }
   return route.abort();
  });
  await page.goto('http://farefully.test/app/',{waitUntil:'load'});
  await page.evaluate(()=>{
   state=def();active='synthetic_mobile_test';state.supermarket='Aldi';state.plan=[D.find(m=>!hardBlocked(m)).id];calc();state.budget=state.total+10;
   document.getElementById('cloudAccountGate').style.display='none';
   document.querySelectorAll('.overlay,.welcome').forEach(x=>x.classList.remove('show'));
   go('basket');renderWholeShopBudget(true);
  });
  const form=page.locator('#wholeShopBudgetForm');
  await form.locator('#extrasAllowance').fill('25');
  await form.getByRole('button',{name:'Save allowance'}).click();
  await page.waitForFunction(()=>document.getElementById('wholeShopBudgetResult').textContent.includes('£15.00 above target'));
  assert.ok((await form.innerText()).includes(await page.evaluate(()=>money(state.total+25))),'Combined estimate must include the real calculated recipe basket and reserve');
  assert.equal(await page.locator('#budgetRescuePanel').isVisible(),true);
  const bounds=await form.evaluate(el=>({left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,scroll:el.scrollWidth,client:el.clientWidth,viewport:document.documentElement.clientWidth}));
  assert.ok(bounds.left>=0&&bounds.right<=bounds.viewport+1&&bounds.scroll<=bounds.client+1,'Budget form overflows at width '+width+': '+JSON.stringify(bounds));
  assert.equal(await page.evaluate(()=>JSON.parse(store.get(sk(active))).extrasAllowance),25,'Allowance should persist in synthetic household');
  if(width===390){mkdirSync('test-results',{recursive:true});await form.screenshot({path:'test-results/whole-shop-mobile.png'});}
  // Exercise preview, explicit apply and restore on the actual mobile page.
  await page.evaluate(()=>{
   state.setupComplete=state.tasteComplete=state.dietComplete=true;
   state.checked={};state.plan=D.filter(m=>!hardBlocked(m)).slice(0,7).map(m=>m.id);state.days=7;state.budget=100;state.extrasAllowance=10;calc();renderPayday();
  });
  // The manual fridge/pantry rescue is actionable; AI must remain unavailable until launch gates pass.
  await page.evaluate(()=>{state.pantry.eggs=6;calc();render();go('home');});
  assert.match(await page.locator('#ffHomeFoodSummary').innerText(),/1 pantry ingredient saved/);
  await page.locator('#ffManualRescueHome').click();
  assert.equal(await page.locator('#cupboardMealPanel').isVisible(),true);
  assert.equal(await page.locator('#fridgeRescuePanel').isHidden(),true);
  await page.locator('#ffUseFirstIngredient').selectOption('eggs');
  assert.equal(await page.locator('#ffUseFirstIngredient').inputValue(),'eggs');
  await page.evaluate(()=>{delete state.pantry.eggs;calc();render();go('basket');renderPayday();});
  const regular=await page.evaluate(()=>JSON.stringify([state.plan,state.days,state.budget,state.extrasAllowance]));
  const payday=page.locator('#paydayPanel');
  await payday.locator('#paydayDays').selectOption('3');
  await payday.locator('#paydayCash').fill('0');
  await payday.locator('#paydayReserve').fill('0');
  await payday.locator('#previewPayday').click();
  await page.waitForFunction(()=>document.getElementById('paydayMessage').textContent.includes('above your cash target'));
  assert.equal(await payday.locator('#applyPayday').isHidden(),true);
  assert.equal(await page.evaluate(()=>JSON.stringify([state.plan,state.days,state.budget,state.extrasAllowance])),regular);
  await payday.locator('#paydayCash').fill('500');
  await payday.locator('#paydayReserve').fill('5');
  await payday.locator('#previewPayday').click();
  await page.waitForFunction(()=>document.getElementById('paydayMessage').textContent.includes('estimated for 3 day'));
  assert.equal(await page.evaluate(()=>JSON.stringify([state.plan,state.days,state.budget,state.extrasAllowance])),regular);
  const pb=await payday.evaluate(el=>({left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,scroll:el.scrollWidth,client:el.clientWidth,viewport:document.documentElement.clientWidth}));
  assert.ok(pb.left>=0&&pb.right<=pb.viewport+1&&pb.scroll<=pb.client+1,'Payday controls overflow at '+width);
  await payday.locator('#applyPayday').click();
  assert.deepEqual(await page.evaluate(()=>[state.plan.length,state.days,state.budget,state.extrasAllowance,!!state.paydayBackup]),[3,3,500,5,true]);
  await page.evaluate(()=>go('basket'));
  await payday.locator('#restoreRegularPlan').click();
  assert.equal(await page.evaluate(()=>JSON.stringify([state.plan,state.days,state.budget,state.extrasAllowance])),regular);
  assert.equal(await page.evaluate(()=>state.paydayBackup),null);
  // Exercise the new home shortcuts, household lunch mode and basket review.
  await page.evaluate(()=>{go('home');render();});
  // Verify the new stylesheet was loaded, and test the responsive layout itself.
  const layout=await page.evaluate(()=>{
   const nav=document.querySelector('.nav'),main=document.querySelector('main'),hero=document.querySelector('#home .hero'),budget=document.querySelector('#home .hello');
   const nr=nav.getBoundingClientRect(),mr=main.getBoundingClientRect(),hr=hero.getBoundingClientRect(),br=budget.getBoundingClientRect();
   return {navDirection:getComputedStyle(nav).flexDirection,navDisplay:getComputedStyle(nav).display,navLeft:nr.left,navRight:nr.right,mainLeft:mr.left,heroLeft:hr.left,heroRight:hr.right,budgetLeft:br.left,viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,primaryRadius:getComputedStyle(document.getElementById('heroAction')).borderRadius};
  });
  assert.equal(layout.primaryRadius,'10px','Family kitchen CSS must be served');
  assert.ok(layout.scroll<=layout.viewport+1,'Home has horizontal overflow: '+JSON.stringify(layout));
  if(width>=1000){
   assert.equal(layout.navDirection,'column');
   assert.ok(layout.navRight<=layout.mainLeft+1,'Desktop navigation overlaps main content');
   assert.ok(layout.heroRight<=layout.budgetLeft+1,'Dinner hero should sit left of budget');
  }else assert.equal(layout.navDisplay,'grid','Mobile and tablet must keep bottom navigation');
  if(width===390||width===1280){
   mkdirSync('test-results',{recursive:true});
   await page.screenshot({path:'test-results/family-kitchen-home-'+width+'.png',fullPage:true});
  }
  await page.locator('#ffQuickBasket').click();
  assert.equal(await page.locator('#basket').evaluate(el=>el.classList.contains('active')),true);
  await page.locator('#wholeShopBudgetForm #ffFamilyAllowance summary').click();
  await page.locator('#ffFamilyCost0').fill('12.50');
  await page.locator('#ffFamilyCost2').fill('5.25');
  await page.locator('#ffFamilyAllowanceUse').click();
  assert.equal(await page.locator('#extrasAllowance').inputValue(),'17.75');
  await form.getByRole('button',{name:'Save allowance'}).click();
  assert.equal(await page.evaluate(()=>state.extrasAllowance),17.75);
  await page.evaluate(()=>go('plan'));
  const planLayout=await page.evaluate(()=>({first:document.getElementById('plans').getBoundingClientRect().top,tools:document.querySelector('.ff-plan-tools').getBoundingClientRect().top,scroll:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
  assert.ok(planLayout.first<planLayout.tools,'Weekly meals should precede optional tools');
  assert.ok(planLayout.scroll<=planLayout.viewport+1,'Plan has horizontal overflow');
  if(width===390||width===1280) await page.screenshot({path:'test-results/family-kitchen-plan-'+width+'.png',fullPage:true});
  await page.locator('#ffPackedLunchMode').check();
  assert.equal(await page.evaluate(()=>state.packedLunchMode),true);
  assert.ok(await page.evaluate(()=>state.plan.every((_,i)=>{const m=slotFor(lunch,i);return !m||PACKED_LUNCH_NAMES.has(m.n)})));
  await page.evaluate(()=>go('basket'));
  const review=page.locator('#ffBasketReview');
  await review.locator('summary').first().click();
  assert.ok(await page.locator('#ffCostDrivers .ff-review-row').count()>0);
  assert.ok(await page.locator('#ffPackSurplus').innerText());
  assert.ok(await page.locator('#ffSurplusIdeas').innerText());
  const rb=await review.evaluate(el=>({left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,scroll:el.scrollWidth,client:el.clientWidth,viewport:document.documentElement.clientWidth}));
  assert.ok(rb.left>=0&&rb.right<=rb.viewport+1&&rb.scroll<=rb.client+1,'Smart review overflows at '+width+': '+JSON.stringify(rb));
  if(width===390){await review.screenshot({path:'test-results/smart-basket-mobile.png'});}
  // Household prices require explicit matching-pack confirmation and affect only this shop.
  const localPrices=page.locator('#ffPersonalPricePanel');
  await localPrices.locator('summary').click();
  await localPrices.locator('#ffPriceRetailer').selectOption('Aldi');
  const priceIngredient=await page.evaluate(()=>Object.keys(state.basket)[0]);
  await localPrices.locator('#ffPriceIngredient').selectOption(priceIngredient);
  await localPrices.locator('#ffPersonalPrice').fill('2.37');
  await localPrices.locator('#ffPricePackConfirm').check();
  await localPrices.locator('#ffSavePersonalPrice').click();
  assert.equal(await page.evaluate(id=>personalPackPrice(id,'Aldi'),priceIngredient),2.37);
  assert.equal(await page.evaluate(id=>JSON.parse(store.get(sk(active))).personalPrices.find(x=>x.id===id).pennies,priceIngredient),237);
  assert.match(await localPrices.locator('#ffPersonalPriceList').innerText(),/£2\.37/);
  const lp=await localPrices.evaluate(el=>({left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,scroll:el.scrollWidth,client:el.clientWidth,viewport:document.documentElement.clientWidth}));
  assert.ok(lp.left>=0&&lp.right<=lp.viewport+1&&lp.scroll<=lp.client+1,'Personal prices overflow at '+width);
  // Reuse an existing loved recipe without regenerating the full plan.
  const fav=await page.evaluate(()=>{const m=allDinners().find(x=>!hardBlocked(x)&&!state.plan.includes(x.id));state.ratings[m.id]='love';render();go('plan');return {id:m.id,name:m.n};});
  const favouritePanel=page.locator('#ffFavourites');
  await favouritePanel.locator('summary').click();
  await favouritePanel.locator('#ffFavouriteDay').selectOption('0');
  const planBefore=await page.evaluate(()=>state.plan.slice(1));
  page.once('dialog',d=>d.accept());
  await favouritePanel.locator('[data-ff-favourite-use="'+fav.id+'"]').click();
  assert.equal(await page.evaluate(()=>state.plan[0]),fav.id);
  assert.deepEqual(await page.evaluate(()=>state.plan.slice(1)),planBefore);
  assert.equal(await page.evaluate(()=>JSON.parse(store.get(sk(active))).plan[0]),fav.id);
  await page.evaluate(()=>go('basket'));
  // Actual trolley: edit a price, include an extra, record checkout total.
  page.on('dialog',d=>d.accept());
  await page.evaluate(()=>{state.shoppingExtras=[{id:'testsoap',name:'Soap'}];render();});
  const trolley=page.locator('#actualTrolleyPanel');
  await trolley.locator('#startActualTrolley').click();
  assert.equal(await localPrices.locator('#ffSavePersonalPrice').isDisabled(),true);
  const key=await page.evaluate(()=>Object.keys(state.basket)[0]);
  await trolley.locator('#actualItem').selectOption(key);
  await trolley.locator('#actualItemPrice').fill('4.49');
  await trolley.getByRole('button',{name:'Save item price'}).click();
  await trolley.locator('#actualItemPrice').fill('3.49');
  await trolley.getByRole('button',{name:'Save item price'}).click();
  await trolley.locator('#actualItem').selectOption('extra:testsoap');
  await trolley.locator('#actualItemPrice').fill('1.25');
  await trolley.getByRole('button',{name:'Save item price'}).click();
  assert.equal(await page.evaluate(()=>trolleyTotal()),474);
  assert.match(await trolley.locator('#actualTrolleySummary').innerText(),/£4\.74/);
  const tb=await trolley.evaluate(el=>({left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,scroll:el.scrollWidth,client:el.clientWidth,viewport:document.documentElement.clientWidth}));
  assert.ok(tb.left>=0&&tb.right<=tb.viewport+1&&tb.scroll<=tb.client+1,'Trolley controls overflow at '+width);
  await trolley.locator('#actualReceiptTotal').fill('5.10');
  await trolley.getByRole('button',{name:'Record final shop'}).click();
  assert.equal(await page.evaluate(()=>state.trolley),null);
  assert.equal(await page.evaluate(()=>JSON.parse(store.get(sk(active))).receiptHistory[0].actual),510);
  assert.match(await trolley.locator('#actualReceiptHistory').innerText(),/£5\.10/);
  assert.match(await trolley.locator('#ffReceiptComparison').innerText(),/£5\.10/);
  // Cupboard meals use exact quantities and open a recipe without replacing the plan.
  const cupboard=await page.evaluate(()=>{
   const m=allDinners().find(x=>!hardBlocked(x));state.pantry=Object.fromEntries(Object.entries(effectiveIngredients(m.i)).map(([id,q])=>[id,q*pf()]));render();go('pantry');return {id:m.id,name:m.n,plan:JSON.stringify(state.plan),pantry:JSON.stringify(state.pantry)};
  });
  const panel=page.locator('#cupboardMealPanel');
  await panel.locator('#cupboardMealLimit').fill('0');
  await page.waitForFunction(()=>document.getElementById('cupboardMealResults').textContent.includes('£0 estimated top-up'));
  const cb=await panel.evaluate(el=>({left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,scroll:el.scrollWidth,client:el.clientWidth,viewport:document.documentElement.clientWidth}));
  assert.ok(cb.left>=0&&cb.right<=cb.viewport+1&&cb.scroll<=cb.client+1,'Cupboard controls overflow at '+width);
  await panel.getByRole('button',{name:'View recipe'}).first().click();
  assert.equal(await page.locator('#recipe').evaluate(el=>el.classList.contains('active')),true);
  assert.equal(await page.evaluate(()=>JSON.stringify(state.plan)),cupboard.plan);
  assert.equal(await page.evaluate(()=>JSON.stringify(state.pantry)),cupboard.pantry);
  await page.locator('#recipe .recipeback').click();
  assert.equal(await page.locator('#pantry').evaluate(el=>el.classList.contains('active')),true);
  await page.close();
 }
}finally{await browser.close();}
console.log('Whole-shop budget browser checks passed at 320, 390, 768 and 1280px.');
