/* =========================================================
   Trip planner
========================================================= */
const PLAN_ORDER={'Kampala & Central':0,'Western':1,'Northwestern':2,'Northern':3,'Eastern':4};
const REGION_SHORT={'Kampala & Central':'Kampala','Western':'the west','Northwestern':'Murchison','Northern':'the north','Eastern':'Jinja'};
const FREE_DAY_IDEAS={
 'Kampala & Central':'a rooftop sunset over Kabalagala, Owino market shopping, or a Mabira forest morning',
 'Western':'a Lake Bunyonyi boat trip, a Batwa village walk, or one more game drive in QE Park',
 'Northwestern':'a Paraa hot-springs soak, a Nile sunset cruise, or extra Murchison birding',
 'Northern':'a Moyo Island excursion, Nyia-kaire falls, or a second Kidepo game drive',
 'Eastern':'a Sipi Falls hike, one more rafting run, or a lazy Jinja beach afternoon'
};
const STARTER=['kampala','jinja','murchison'];
const distNum = s => parseInt(s.dist)||0;
let lastPlan=null;
let savedPlans=store.get('ugider_plans',[]);
let genTimer=null;

function currentSelection(){
  const box=$('plan-picks');
  if(!box || !box.children.length) return null;
  return SITES.filter(s=>{ const l=box.querySelector(`.pick[data-id="${s.id}"]`); return l && l.classList.contains('on'); }).map(s=>s.id);
}
function renderPlanPicks(){
  const groups={};
  SITES.forEach(s=>{ (groups[s.region]=groups[s.region]||[]).push(s); });
  const savedIds=[...favs].filter(k=>k.startsWith('site:')).map(k=>k.slice(5));
  const cur=currentSelection();
  const pre = cur ? new Set(cur) : new Set([...STARTER, ...savedIds]);
  let html='';
  Object.keys(groups).forEach(r=>{
    html+=`<div class="pick-region">${esc(r)}</div>`;
    html+=groups[r].map(s=>{
      const on=pre.has(s.id);
      return `<label class="pick ${on?'on':''}" data-id="${s.id}">
        <input type="checkbox" ${on?'checked':''}>
        <img loading="lazy" src="${PHOTOS[s.id]}" alt="" onerror="this.style.visibility='hidden'">
        <div><div class="pn">${esc(s.name)}</div><div class="pm">${s.fee?money(s.fee):'free entry'} · ${esc(s.dist)}</div></div>
        <span class="tick">✓</span>
      </label>`;
    }).join('');
  });
  $('plan-picks').innerHTML=html;
  $('plan-picks').querySelectorAll('.pick').forEach(l=>{
    l.onclick=e=>{ e.preventDefault(); l.classList.toggle('on'); l.querySelector('input').checked=l.classList.contains('on'); updatePlanSummary(); scheduleGen(); };
  });
  updatePlanSummary();
}
function selectedSites(){
  const box=$('plan-picks');
  return SITES.filter(s=>{ const l=box.querySelector(`.pick[data-id="${s.id}"]`); return l && l.classList.contains('on'); });
}
function updatePlanSummary(){
  const el=$('plan-summary'); if(!el) return;
  const n=selectedSites().length;
  el.innerHTML = n
    ? `<b>${n}</b> selected · ${$('plan-len').value} days · from ${fmtDate($('plan-start').value||todayStr())}`
    : 'select places to build your route';
  const c=$('plan-clear'); if(c) c.disabled=!n;
}
function scheduleGen(){ clearTimeout(genTimer); genTimer=setTimeout(()=>{ if(selectedSites().length) genPlan(); },300); }
function clearPicks(){
  $('plan-picks').querySelectorAll('.pick').forEach(l=>{ l.classList.remove('on'); l.querySelector('input').checked=false; });
  lastPlan=null;
  $('plan-out').innerHTML='<div class="empty">Pick a start date, a length and at least one place — then hit “Generate itinerary”.</div>';
  updatePlanSummary();
}
function planBudget(chosen,ndays){
  const entries=chosen.reduce((a,s)=>a+(s.fee||0),0);
  const stay=ndays*150, guide=ndays*90;
  const flight=chosen.some(s=>/fly/i.test(s.dist))?900:0;
  return {entries,stay,guide,flight,total:entries+stay+guide+flight};
}
function shortLabel(n){
  n=n.split(' — ')[0];
  const w=n.split(' ');
  return w.slice(0, w.length>2?2:w.length).join(' ');
}
function genPlan(){
  const start=$('plan-start').value||todayStr();
  const ndays=+$('plan-len').value;
  const chosen=selectedSites();
  if(!chosen.length){ toast('Select at least one place to plan'); return; }
  const central=chosen.filter(s=>s.region==='Kampala & Central');
  const others=chosen.filter(s=>s.region!=='Kampala & Central')
    .sort((a,b)=>(PLAN_ORDER[a.region]-PLAN_ORDER[b.region])||(distNum(a)-distNum(b)));
  const dateOf=i=>{ const d=new Date(start+'T00:00:00'); d.setDate(d.getDate()+i); return d.toISOString().slice(0,10); };
  const days=[];
  days.push({kind:'arrival',label:'Kampala',title:'Arrival in Kampala',sites:central,
    note: central.length ? 'Settle in — then '+central.map(s=>s.name).join(' and ')+' on your doorstep.'
                         : 'Airport pick-up, check in, and an easy first evening in the City of Flowers.'});
  let i=0, lastRegion='Kampala & Central';
  while(i<others.length && days.length<ndays){
    const s=others[i];
    const fly=/fly/i.test(s.dist), far=distNum(s)>=350;
    if(fly||far){
      days.push({kind:'travel',label:shortLabel(s.name),title:s.name,sites:[s],
        note: (fly ? 'Fly-in recommended (budget flights included in the estimate).'
                   : 'Long road day — '+s.dist+' from '+REGION_SHORT[lastRegion]+'; travel light.')});
      lastRegion=s.region; i++;
    } else {
      let pair=[s];
      if(i+1<others.length && others[i+1].region===s.region && !/fly/i.test(others[i+1].dist) && distNum(others[i+1])<350){
        pair=[s,others[i+1]]; i+=2;
      } else i++;
      days.push({kind:'visit',label:shortLabel(pair[0].name),title:pair.map(x=>x.name).join(' + '),sites:pair,
        note: pair.length>1 ? pair.map(x=>x.dist).join(' · ')+' — doable together in one day.'
                            : 'Around '+s.dist+' from '+REGION_SHORT[lastRegion]+'.'});
      lastRegion=s.region;
    }
  }
  let leftover='';
  if(i<others.length) leftover='Did not fit: '+others.slice(i).map(s=>s.name).join(', ')+'. Add a day or two to include them.';
  while(days.length<ndays){
    days.push({kind:'free',label:'Free day',title:'Free day near '+REGION_SHORT[lastRegion],sites:[],
      note:'Optional: '+FREE_DAY_IDEAS[lastRegion]+'.'});
  }
  const b=planBudget(chosen,ndays);
  lastPlan={start,ndays,spots:chosen.map(s=>s.id),days,b,leftover};
  $('plan-title').textContent=`${ndays} days · from ${fmtDate(start)} · ${chosen.length} places`;
  const route=days.map((d,x)=>`<span class="route-chip"><b>${x+1}</b>${esc(d.label)}</span>`).join('');
  let html=`<div class="route-strip">${route}</div>`;
  html+=days.map((d,ix)=>`
    <div class="plan-day">
      <div class="dn">Day<b>${ix+1}</b></div>
      <div style="flex:1">
        <div class="dt">${esc(d.title)}</div>
        <div class="dd">${fmtDate(dateOf(ix))}</div>
        <div class="di">${d.sites.length?d.sites.map(s=>`<span class="tag gold">${esc(s.name)}</span>`).join(''):`<span class="tag">${d.kind==='free'?'Flexible':'Kampala &amp; environs'}</span>`}</div>
        <div class="dz">↦ ${esc(d.note)}</div>
      </div>
    </div>`).join('');
  html+=`<div class="budget-grid">
    <div class="bc"><small>Entries &amp; permits</small><b>${money(b.entries)}</b></div>
    <div class="bc"><small>Stays (${ndays} × $150)</small><b>${money(b.stay)}</b></div>
    <div class="bc"><small>Guide (${ndays} × $90)</small><b>${money(b.guide)}</b></div>
    <div class="bc"><small>Flights${b.flight?' (fly-in)':''}</small><b>${b.flight?money(b.flight):'—'}</b></div>
    <div class="bc tot"><small>Estimated total</small><b>${money(b.total)}</b></div>
  </div>
  <p style="font-size:11.5px;color:var(--muted)">Mid-range estimates for one person. Entry fees are the real prices of the places you picked.</p>`;
  if(leftover) html+=`<div class="plan-warn">⚠ ${esc(leftover)}</div>`;
  $('plan-out').innerHTML=html;
}
function addDays(ds,n){ const d=new Date(ds+'T00:00:00'); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); }
function planText(){
  if(!lastPlan) return '';
  const L=['Uguider trip plan — '+lastPlan.ndays+' days from '+fmtDate(lastPlan.start),''];
  lastPlan.days.forEach((d,i)=>L.push('Day '+(i+1)+' · '+fmtDate(addDays(lastPlan.start,i))+' — '+d.title));
  L.push('');
  const b=lastPlan.b;
  L.push('Estimated budget: '+money(b.total)+' — entries '+money(b.entries)+', stays '+money(b.stay)+', guide '+money(b.guide)+(b.flight?', flights '+money(b.flight):''));
  L.push('Made with Uguider — the Pearl of Africa, your way.');
  return L.join('\n');
}
function copyPlan(){
  if(!lastPlan){ toast('Generate an itinerary first'); return; }
  copyText(planText(),'Itinerary copied — paste it anywhere');
}
function savePlan(){
  if(!lastPlan){ toast('Generate an itinerary first'); return; }
  const p={id:Date.now(),title:lastPlan.ndays+' days from '+fmtDate(lastPlan.start),start:lastPlan.start,days:lastPlan.ndays,spots:lastPlan.spots,budget:lastPlan.b.total,at:todayStr()};
  savedPlans.push(p); store.set('ugider_plans',savedPlans);
  renderSavedPlans(); toast('Plan saved');
}
function openSavedPlan(id){
  const p=savedPlans.find(x=>x.id===id); if(!p) return;
  $('plan-start').value=p.start; $('plan-len').value=p.days;
  const set=new Set(p.spots);
  $('plan-picks').querySelectorAll('.pick').forEach(l=>{
    const on=set.has(l.dataset.id);
    l.classList.toggle('on',on); l.querySelector('input').checked=on;
  });
  updatePlanSummary();
  genPlan();
}
function deletePlan(id){
  savedPlans=savedPlans.filter(x=>x.id!==id); store.set('ugider_plans',savedPlans);
  renderSavedPlans(); toast('Plan deleted');
}
function renderSavedPlans(){
  $('plan-saved').innerHTML=savedPlans.length?savedPlans.map(p=>`
    <div class="booking">
      <span class="ref">${p.days} days</span>
      <div><b>${esc(p.title)}</b></div>
      <span class="bmeta">${p.spots.length} places · est. ${money(p.budget)}</span>
      <button class="btn-ghost" onclick="openSavedPlan(${p.id})">Open</button>
      <button class="x" onclick="deletePlan(${p.id})">Delete</button>
    </div>`).join('')
    :`<div class="empty" style="padding:26px">No saved plans yet — generate one and hit “Save plan”.</div>`;
}
function renderPlan(){ renderPlanPicks(); renderSavedPlans(); if(selectedSites().length) genPlan(); }
