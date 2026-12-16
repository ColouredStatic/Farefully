// Read-only public deployment smoke test. No sign-in, secrets, or customer data.
const base=new URL('https://farefully.co.uk/app/');
async function read(url,kind){
 const response=await fetch(url,{headers:{'User-Agent':'Farefully-Public-Release-Check/1.0','Cache-Control':'no-cache','Accept':kind},signal:AbortSignal.timeout(20000)});
 if(!response.ok)throw Error(url.pathname+' returned HTTP '+response.status);
 if(new URL(response.url).hostname!==base.hostname)throw Error('Unexpected redirect away from Farefully');
 return response.text();
}
const html=await read(base,'text/html');
const asset=html.match(/src=["'](?:\.\/)?(?:\/app\/)?app\.js\?v=(\d+(?:-[a-zA-Z0-9-]+)?)["']/);
if(!asset)throw Error('Versioned app JavaScript not found on public planner');
const assetVersion=asset[1];
const version=Number(assetVersion.split('-')[0]);
console.log('Public planner JavaScript version: '+assetVersion);
if(version<1205||!html.includes('id="ffPersonalPriceForm"'))throw Error('Household price release not present in public HTML');
const js=await read(new URL('app.js?v='+encodeURIComponent(assetVersion),base),'application/javascript');
if(!js.includes('function personalPackPrice')||!js.includes('function bootstrapFarefully'))throw Error('Public JavaScript does not contain expected planner functions');
if(assetVersion.includes('budgetlock')||assetVersion.includes('integrated')){
 if(!html.includes('id="ffPlanBPreview"')||!html.includes('id="ffRecordedSpend"')||!js.includes('function planBRemaining')||!js.includes('function paydayWithinBudget'))throw Error('Budget recovery release not present in public planner');
}
if(assetVersion.includes('integrated')&&(!html.includes('id="ffCookOncePreview"')||!js.includes('function ffFreezerValidDinners')))throw Error('Integrated leftover release not present in public planner');
const rows=JSON.parse(await read(new URL('live-prices.json',base),'application/json'));
if(!Array.isArray(rows)||rows.some(r=>r.verificationStatus!=='verified'||r.sourceType!=='retailer-product'||!r.evidenceRef||!r.observedAt))throw Error('Unreviewed price record in public feed');
console.log('Public grocery snapshot records: '+rows.length);
console.log('Public HTML, versioned script and price snapshot verified. Authentication and signed-in flows not checked.');

for(const route of ['/', '/family-meal-planner/', '/budget-meal-planner/', '/packed-lunch-planner/', '/dietary-meal-planner/']){
 const page=await read(new URL(route,base),'text/html');
 if(!page.includes('/assets/brand/wordmark.svg')||!page.includes('/app/account.html'))throw Error('Brand or customer journey missing on '+route);
 console.log('Verified public campaign landing page: '+route);
}
const logo=await read(new URL('/assets/brand/wordmark.svg',base),'image/svg+xml');if(!logo.includes('#073B29')||!logo.includes('M12 202'))throw Error('Foodie F vector missing');
