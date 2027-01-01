// Farefully: experimental cooked-leftover basket engine, not wired to production.
// Quote must be a pure full-basket integer-pence calculation using the same retailer,
// pack sizes, pantry, and price provenance for baseline and alternatives.
// allowedSources must be reviewed against current household exclusions and ingredients.
// Food storage is not verified by the algorithm. Confirm freshly cooked portions,
// cool and refrigerate within two hours, consume within 48 hours, reheat only once
// until steaming throughout. If storage is uncertain, do not use. Rice excluded.
// https://www.food.gov.uk/safety-hygiene/cooking-your-food
export function planCookOnce({days, pantry={}, quote, packedLunch=false, maxLinks=1, allowedSources=[], blockedDays=[]}){
  // Each day's ingredients are already scaled to one complete household meal.
  // Eligibility must be supplied by the caller after dietary and recipe review.
  const validMap=m=>m&&typeof m==="object"&&!Array.isArray(m)&&Object.entries(m).every(([k,v])=>/^[a-z0-9_]+$/i.test(k)&&Number.isFinite(v)&&v>=0);
  const copy=m=>Object.assign(Object.create(null),m);
  const add=(out,m,f=1)=>{for(const [k,v] of Object.entries(m)){out[k]=(out[k]||0)+v*f;if(!Number.isFinite(out[k]))throw new RangeError("Ingredient overflow");}};
  if(!Array.isArray(days)||days.length<1||days.length>14||typeof quote!=="function"||!validMap(pantry)||!Number.isInteger(maxLinks)||maxLinks<0||maxLinks>7||!Array.isArray(allowedSources)||!Array.isArray(blockedDays))throw new TypeError("Invalid plan inputs");
  for(const d of days){if(!d||!validMap(d.other)||!(d.dinner===null||d.dinner&&typeof d.dinner.id==="string"&&validMap(d.dinner.ingredients))||!(d.lunch===null||d.lunch&&validMap(d.lunch.ingredients)))throw new TypeError("Invalid meal inputs");}
  const totalFor=links=>{
    const need=Object.create(null), destinations=new Set(links.map(l=>l.to)),sources=new Set(links.map(l=>l.from));
    days.forEach((d,i)=>{add(need,d.other);if(d.dinner)add(need,d.dinner.ingredients,sources.has(i)?2:1);if(d.lunch&&!destinations.has(i))add(need,d.lunch.ingredients);});
    const cents=quote(copy(need),copy(pantry));
    if(!Number.isSafeInteger(cents)||cents<0)throw new TypeError("Quote must return non-negative integer pennies");
    return {need:copy(need),cents};
  };
  const baseline=totalFor([]);let current=baseline,links=[];
  const eligible=new Set(allowedSources),blocked=new Set(blockedDays);
  // Whole-meal, next-day only. No assumptions about storage, reuse of previous
  // leftovers, component yields, takeaway, rice, or packed-lunch cold chains.
  if(!packedLunch)for(let n=0;n<maxLinks;n++){
    let best=null;
    for(let i=0;i<days.length-1;i++){
      const d=days[i], next=days[i+1];
      if(blocked.has(i)||blocked.has(i+1)||!d.dinner||!next.lunch||!eligible.has(d.dinner.id)||!Object.values(d.dinner.ingredients).some(v=>v>0)||!Object.values(next.lunch.ingredients).some(v=>v>0)||Object.keys(d.dinner.ingredients).some(k=>/rice/i.test(k)))continue;
      if(links.some(l=>l.from===i||l.to===i+1))continue;
      const link={from:i,to:i+1,recipeId:d.dinner.id,cookHouseholdMeals:2,serveHouseholdMeals:1,reserveHouseholdMeals:1};
      const candidate=totalFor([...links,link]);
      if(candidate.cents>=current.cents)continue;
      if(!best||candidate.cents<best.candidate.cents)best={link,candidate};
    }
    if(!best)break;
    links.push(best.link);current=best.candidate;
  }
  return {links,baselinePennies:baseline.cents,estimatedPennies:current.cents,estimatedSavingPennies:baseline.cents-current.cents,need:{...current.need}};
}
