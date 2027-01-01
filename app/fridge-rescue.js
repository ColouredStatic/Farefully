/* Farefully Fridge Rescue — photo recognition, never automatic inventory changes. */
(function () {
  'use strict';
  const byId = id => document.getElementById(id);
  const normalize = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const aliases = { 'cheddar cheese':'cheese','eggs':'eggs','egg':'eggs','chicken breasts':'chicken','beef mince':'beef','ground beef':'beef','bell peppers':'peppers' };
  function matchIngredient(name, catalogue) {
    const n = normalize(name);
    const alias = aliases[n];
    if (alias && Object.hasOwn(catalogue, alias)) return alias;
    const matches = Object.keys(catalogue).filter(k => normalize(catalogue[k].n) === n);
    return matches.length === 1 ? matches[0] : '';
  }
  function confirmedStock(rows, catalogue) {
    const stock = {};
    for (const row of rows) {
      if (!row.use) continue;
      if (!Object.hasOwn(catalogue,row.id)) throw Error('Select a Farefully ingredient for every included item.');
      const q = Number(row.quantity);
      if (!Number.isFinite(q) || q <= 0 || q > 100000 || String(row.quantity).trim() === '') throw Error('Enter a positive quantity for each included item.');
      if (Object.hasOwn(stock,row.id)) throw Error('Combine duplicate ingredients into one total quantity.');
      stock[row.id] = q;
    }
    if (!Object.keys(stock).length) throw Error('Choose at least one ingredient and confirm its quantity.');
    return stock;
  }
  // Exposed only for isolated regression tests; no account access.
  if (typeof module !== 'undefined' && module.exports) {module.exports = {matchIngredient, confirmedStock};return;}
  byId('ffManualRescueHome')?.addEventListener('click', () => {go('pantry');byId('cupboardMealPanel')?.scrollIntoView({behavior:'smooth',block:'start'});});
  const panel = byId('fridgeRescuePanel');
  if (!panel) return;
  const file = byId('fridgeRescuePhoto'), scan = byId('fridgeRescueScan');
  const status = byId('fridgeRescueStatus'), results = byId('fridgeRescueResults');
  const apply = byId('fridgeRescueApply'), consent = byId('fridgeRescueConsent');
  let busy = false, context = null, generation = 0;
  const say = text => { status.textContent = text; };
  function currentContext() { return CLOUD_READY && active && CLOUD_USER_ID ? CLOUD_USER_ID + ':' + active : null; }
  function clear() {
    generation++; context = null; results.replaceChildren(); apply.hidden = true;
    file.value = ''; consent.checked = false;
  }
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function addRow(name) {
    const row = element('div', '', 'fridge-rescue-row');
    const useLabel = element('label', '', 'fridge-rescue-choice');
    const use = element('input'); use.type = 'checkbox'; use.className = 'fridge-rescue-use';
    useLabel.append(use, document.createTextNode(' Include: ' + name));
    const ingredient = element('select'); ingredient.className = 'fridge-rescue-ingredient';
    ingredient.setAttribute('aria-label', 'Confirm ingredient: ' + name);
    ingredient.append(new Option('Choose an ingredient', ''));
    for (const item of pantryRows()) ingredient.append(new Option(item.name + ' (' + item.unit + ')', item.id));
    ingredient.value = matchIngredient(name, P);
    const quantity = element('input'); quantity.type='number'; quantity.min='0.1'; quantity.max='100000'; quantity.step='any';
    quantity.placeholder = 'Enter amount'; quantity.inputMode = 'decimal'; quantity.className = 'fridge-rescue-qty';
    quantity.setAttribute('aria-label', 'Confirmed total quantity: ' + name);
    const unit = element('small', '', 'small');
    const syncUnit = () => {unit.textContent = ingredient.value && P[ingredient.value] ? 'Total now in ' + P[ingredient.value].u : 'Choose ingredient first';};
    ingredient.addEventListener('change', syncUnit); syncUnit();
    const controls = element('div', '', 'fridge-rescue-fields'); controls.append(ingredient, quantity);
    row.append(useLabel, controls, unit); results.append(row);
  }
  async function compressImage(imageFile) {
    if (!imageFile || !/^image\/(jpeg|png|webp|heic|heif)$/.test(imageFile.type) || imageFile.size > 15*1024*1024) throw Error('Choose a JPEG, PNG or supported phone photo under 15 MB.');
    const blobUrl = URL.createObjectURL(imageFile);
    try {
      const img = new Image(); img.src=blobUrl;
      await img.decode();
      const scale=Math.min(1,1280/Math.max(img.naturalWidth,img.naturalHeight));
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(img.naturalWidth*scale)); canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
      const ctx=canvas.getContext('2d'); if(!ctx) throw Error('Image processing is unavailable.');
      ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
      const data=canvas.toDataURL('image/jpeg',0.78);
      if(data.length > 2000000) throw Error('Photo is too large after compression. Try a closer photo.');
      return data;
    } finally { URL.revokeObjectURL(blobUrl); }
  }
  scan.addEventListener('click', async () => {
    if(busy) return;
    if(!consent.checked) {say('Please confirm you want to send this food photo for AI analysis.');return;}
    if(!file.files[0]) {say('Take or select a photo first.');return;}
    const target=currentContext();
    if(!target) {say('Sign in and open your household first.');return;}
    busy=true;scan.disabled=true;apply.hidden=true;results.replaceChildren();context=null;
    const requestGeneration=++generation;
    say('Scanning your photo…');
    try {
      const image = await compressImage(file.files[0]);
      const {data,error}=await CLOUD_CLIENT.functions.invoke('farefully-fridge-rescue',{body:{image}});
      if(requestGeneration!==generation || currentContext()!==target) {say('Household changed. Start a new scan.');return;}
      if(error || !data || !Array.isArray(data.items)){
        let message='Photo scanning is not available right now. You can still add ingredients manually below.';
        try { const body=await error?.context?.json(); if(body?.code==='quota') message='Your scan allowance has been reached. Manual pantry entry remains free.'; if(body?.code==='disabled') message='AI photo scanning is not enabled yet. Manual pantry entry remains free.'; } catch {}
        say(message);return;
      }
      context=target;
      for(const item of data.items.slice(0,30)) if(typeof item==='string' && item.trim()) addRow(item.slice(0,100));
      apply.hidden=!results.children.length;
      say(results.children.length ? 'Check each item, choose its exact ingredient, and enter its total quantity. Nothing is saved until you confirm.' : 'No clear food items found. Try a closer photo or add ingredients manually.');
    } catch(err) {say('The photo could not be scanned. Try a different image or enter ingredients manually.');}
    finally {busy=false;scan.disabled=false;file.value='';}
  });
  apply.addEventListener('click', () => {
    if(!context || context!==currentContext()) {clear();say('Household changed. Start a new scan.');return;}
    try {
      const rows=Array.from(results.children).map(row=>({use:row.querySelector('.fridge-rescue-use').checked,id:row.querySelector('.fridge-rescue-ingredient').value,quantity:row.querySelector('.fridge-rescue-qty').value}));
      const updates=confirmedStock(rows,P);
      // Amounts are final stock, not increments: repeated scans cannot double existing inventory.
      Object.assign(state.pantry,updates);
      calc();render();clear();
      say('Confirmed pantry updated. See meals you can cook below.');
      byId('cupboardMealPanel')?.scrollIntoView({behavior:'smooth',block:'start'});
    } catch(error) {say(error.message || 'Please check your quantities.');}
  });
  byId('fridgeRescueReset').addEventListener('click',()=>{clear();say('Scan cleared. No photo or ingredients saved.');});
  byId('fridgeRescueHome').addEventListener('click',()=>{go('pantry');panel.scrollIntoView({behavior:'smooth',block:'start'});});
})();