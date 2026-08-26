/* =========================================================
   Card builders
========================================================= */
const BADGE={site:['gold','Site'],stay:['green','Stay'],club:['purple','Venue'],event:['orange','Event'],person:['blue','Pro']};
function badgeColor(kind){ return BADGE[kind][0]; }
function photoTag(id,alt){ const p=PHOTOS[id]; return p?`<img loading="lazy" src="${p}" alt="${esc(alt||'')}" onerror="this.remove()">`:''; }
function heartBtn(kind,id){ return `<button class="heart ${favs.has(kind+':'+id)?'on':''}" onclick="event.stopPropagation();toggleFav('${kind}','${id}')" aria-label="Save">${heartSVG()}</button>`; }
function cardArt(kind,it,i){ const seed=(i%4); return scene(it.scene||{site:'savanna',stay:'lodge',club:'club',event:'festival',person:'lake'}[kind],seed); }

function siteCard(s,i){ return `<div class="card" onclick="openDetail('site','${s.id}')">
  <div class="card-art">${cardArt('site',s,i)}${photoTag(s.id,s.name)}</div>
  <div class="card-body">
    <div class="card-top"><div><h3>${esc(s.name)}</h3><div class="meta">${s.region} · ${s.type}</div></div>${heartBtn('site',s.id)}</div>
    <p class="desc">${esc(s.blurb)}</p>
  </div>
  <div class="card-foot"><span class="price">${s.fee?'Entry '+money(s.fee):'Free entry'}</span><span class="tag">${s.type}</span></div>
</div>`; }
function stayCard(h,i){ return `<div class="card" onclick="openDetail('stay','${h.id}')">
  <div class="card-art">${cardArt('stay',h,i)}${photoTag(h.id,h.name)}</div>
  <div class="card-body">
    <div class="card-top"><div><h3>${esc(h.name)}</h3><div class="meta">${esc(h.area)} · ★${h.stars}</div></div>${heartBtn('stay',h.id)}</div>
    <p class="desc">${esc(h.blurb)}</p>
  </div>
  <div class="card-foot"><span class="price">${money(h.price)}<small>/ night</small></span><span class="tag green">${h.type}</span></div>
</div>`; }
function clubCard(c,i){ return `<div class="card" onclick="openDetail('club','${c.id}')">
  <div class="card-art">${cardArt('club',c,i)}${photoTag(c.id,c.name)}</div>
  <div class="card-body">
    <div class="card-top"><div><h3>${esc(c.name)}</h3><div class="meta">${esc(c.area)}</div></div>${heartBtn('club',c.id)}</div>
    <p class="desc">${esc(c.vibe)}</p>
  </div>
  <div class="card-foot"><span class="price">${'$'.repeat(c.pl)}<small> · ${esc(c.hours)}</small></span><span class="tag purple">${c.type}</span></div>
</div>`; }
function eventCard(e,i){ const d=daysFrom(e.date);
  return `<div class="card" onclick="openDetail('event','${e.id}')">
  <div class="card-art">${cardArt('event',e,i)}${photoTag(e.id,e.title)}<div class="date-badge"><span>${new Date(e.date+'T00:00:00').toLocaleDateString('en-GB',{month:'short'})}</span><b>${new Date(e.date+'T00:00:00').getDate()}</b></div></div>
  <div class="card-body">
    <div class="card-top"><div><h3>${esc(e.title)}</h3><div class="meta">${esc(e.place)} · ${e.cat}</div></div>${heartBtn('event',e.id)}</div>
    <p class="desc">${esc(e.blurb)}</p>
  </div>
  <div class="card-foot"><span class="price">${e.price?'From '+money(e.price):'Free'}</span>${d>=0?`<span class="inchip">${d===0?'Today':d===1?'Tomorrow':'In '+d+' days'}</span>`:''}</div>
</div>`; }

/* =========================================================
   View state + filters
========================================================= */
const state2={
  view:'home',
  site:{cat:'All',region:'any'},
  stay:{cat:'All',region:'any',price:500,sort:'rec'},
  club:{cat:'All',region:'any'},
  ev:{cat:'All',month:'any'},
  hire:{pro:'guide',region:'any',sort:'rt'},
  map:{site:true,stay:true,club:true,event:false}
};
const S = state2;
function buildRegionSelect(id,cb){
  const el=$(id);
  el.innerHTML=`<option value="any">All regions</option>`+REGIONS.map(r=>`<option value="${r}">${r}</option>`).join('');
  el.onchange=()=>{cb(el.value); renderCurrent();};
}
function wireChips(id,items,cur,setter){
  const el=$(id);
  el.innerHTML=items.map(c=>`<button class="chip ${c===cur?'active':''}" data-c="${c}">${c}</button>`).join('');
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{ el.querySelectorAll('button').forEach(x=>x.classList.remove('active')); b.classList.add('active'); setter(b.dataset.c); renderCurrent(); });
}

/* =========================================================
   Renderers
========================================================= */
function renderHome(){
  $('stats').innerHTML=[
    [SITES.length,'Tour sites'],[STAYS.length,'Hotels & lodges'],[CLUBS.length,'Clubs & bars'],[PEOPLE.length,'Guides & photographers']
  ].map(s=>`<div class="stat"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
  const chips=['🦍 Gorillas','🌊 Source of the Nile','🏔 Rwenzori','🎷 Jazz festival','🌴 Ssese Islands'];
  $('home-chips').innerHTML=chips.map(c=>`<button class="chip" onclick="heroQ('${c.replace('🦍 ','gorillas').replace('🌊 ','Nile').replace('🏔 ','rwenzori').replace('🎷 ','jazz').replace('🌴 ','ssese')}')">${c}</button>`).join('');
  const upcoming=[...EVENTS].filter(e=>daysFrom(e.date)>=0).sort((a,b)=>a.date<b.date?-1:1).slice(0,3);
  $('home-events').innerHTML=upcoming.map((e,i)=>eventCard(e,i)).join('');
  const feat=['bwindi','murchison','jinja','rwenzori'].map(id=>SITES.find(s=>s.id===id));
  $('home-featured').innerHTML=feat.map((s,i)=>siteCard(s,i)).join('');
}
function renderSites(){
  const cats=['All','Wildlife','Nature','Adventure','Hiking','Lake','City'];
  wireChips('site-cats',cats,S.site.cat,c=>S.site.cat=c);
  const list=SITES.filter(s=>(S.site.cat==='All'||s.type===S.site.cat)&&(S.site.region==='any'||s.region===S.site.region));
  $('site-grid').innerHTML=list.length?list.map((s,i)=>siteCard(s,i)).join(''):`<div class="empty">No sites match those filters — try another region or type.</div>`;
}
function renderStay(){
  const cats=['All','Hotel','Lodge','Resort'];
  wireChips('stay-cats',cats,S.stay.cat,c=>S.stay.cat=c);
  $('stay-priceval').textContent=S.stay.price>=500?'$500+':'$'+S.stay.price;
  let list=STAYS.filter(h=>(S.stay.cat==='All'||h.type===S.stay.cat)&&(S.stay.region==='any'||h.region===S.stay.region)&&(S.stay.price>=500||h.price<=S.stay.price));
  if(S.stay.sort==='lo') list=[...list].sort((a,b)=>a.price-b.price);
  if(S.stay.sort==='hi') list=[...list].sort((a,b)=>b.price-a.price);
  if(S.stay.sort==='rt') list=[...list].sort((a,b)=>b.rating-a.rating);
  $('stay-grid').innerHTML=list.length?list.map((h,i)=>stayCard(h,i)).join(''):`<div class="empty">No stays match — raise the budget or clear the region filter.</div>`;
}
function renderClubs(){
  const cats=['All','Club','Bar','Live music'];
  wireChips('club-cats',cats,S.club.cat,c=>S.club.cat=c);
  const list=CLUBS.filter(c=>(S.club.cat==='All'||c.type===S.club.cat)&&(S.club.region==='any'||c.region===S.club.region));
  $('club-grid').innerHTML=list.length?list.map((c,i)=>clubCard(c,i)).join(''):`<div class="empty">No venues in that region yet — Kampala has the most! 🎶</div>`;
}
function renderEvents(){
  const cats=['All','Music','Culture','Sport'];
  wireChips('ev-cats',cats,S.ev.cat,c=>S.ev.cat=c);
  const months=[...new Set(EVENTS.map(e=>e.date.slice(0,7)))];
  const sel=$('ev-month');
  sel.innerHTML=`<option value="any">All months</option>`+months.map(m=>`<option value="${m}" ${S.ev.month===m?'selected':''}>${new Date(m+'-01T00:00:00').toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</option>`).join('');
  let list=EVENTS.filter(e=>(S.ev.cat==='All'||e.cat===S.ev.cat)&&(S.ev.month==='any'||e.date.slice(0,7)===S.ev.month));
  list=[...list].sort((a,b)=>a.date<b.date?-1:1);
  $('ev-grid').innerHTML=list.length?list.map((e,i)=>eventCard(e,i)).join(''):`<div class="empty">No events in that month — check another month in 2026.</div>`;
}
function renderHire(){
  $('pt-guide').classList.toggle('active',S.hire.pro==='guide');
  $('pt-photo').classList.toggle('active',S.hire.pro==='photo');
  const date=$('hire-date').value||todayStr();
  const slot=$('hire-slot').value;
  let list=PEOPLE.filter(p=>p.pro===S.hire.pro&&(S.hire.region==='any'||p.region===S.hire.region));
  list=list.map(p=>({p,ok:isAvailable(p.id,date,slot)}));
  if(S.hire.sort==='rt') list.sort((a,b)=>b.p.rating-a.p.rating);
  if(S.hire.sort==='lo') list.sort((a,b)=>a.p.rate-b.p.rate);
  if(S.hire.sort==='hi') list.sort((a,b)=>b.p.rate-a.p.rate);
  $('hire-grid').innerHTML=list.length?list.map(({p,ok})=>personCard(p,date,slot,ok)).join('')
    :`<div class="empty">No ${S.hire.pro==='guide'?'guides':'photographers'} in that region — try “All regions”.</div>`;
  renderBookings();
}
function personCard(p,date,slot,ok){
  const price=slot==='fullday'?p.rate:Math.round(p.rate*0.6);
  return `<div class="person" onclick="openPerson('${p.id}')">
    <div class="avatar" style="background:linear-gradient(135deg,hsl(${hueOf(p.name)},65%,45%),hsl(${(hueOf(p.name)+40)%360},60%,35%))">${p.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
    <div class="person-main">
      <h3>${esc(p.name)} <span class="tag ${p.pro==='guide'?'blue':'gold'}" style="vertical-align:2px">${p.pro==='guide'?'Guide':'Photographer'}</span></h3>
      <div class="stars">${starsHTML(p.rating)} <b>${p.rating} (${p.reviews})</b></div>
      <div class="spec">${esc(p.spec)}</div>
      <div class="langs">${p.region} · ${p.langs.join(', ')}</div>
    </div>
    <div class="person-side">
      <span class="avail ${ok?'ok':'no'}">${ok?'✓ Available':'✗ Booked'}</span>
      <span class="price">${money(price)}<small>/${slot==='fullday'?'day':'slot'}</small></span>
      <button class="btn" ${ok?'':'disabled'} onclick="event.stopPropagation();openBook('${p.id}')">Book</button>
    </div>
  </div>`;
}
function renderBookings(){
  const list=bookings.slice().reverse();
  $('bookings-list').innerHTML=list.length?list.map(b=>`
    <div class="booking">
      <span class="ref">${b.ref}</span>
      <div><b>${esc(b.person)}</b> <span class="tag ${b.pro==='guide'?'blue':'gold'}">${b.pro==='guide'?'Guide':'Photographer'}</span></div>
      <span class="bmeta">${fmtDate(b.date)} · ${slotLabel(b.slot)} · ${money(b.price)} · requested by ${esc(b.who)}</span>
      <button class="x" onclick="cancelBooking('${b.ref}')">Cancel</button>
    </div>`).join('')
    :`<div class="empty" style="padding:26px">No booking requests yet — pick a date and time above and hit “Book” on any pro.</div>`;
}
function renderMap(){
  const cats=[['site','Sites','#d0342c'],['stay','Stays','#2e7d4f'],['club','Clubs','#8e44ad'],['event','Events','#e8890c']];
  $('map-cats').innerHTML=cats.map(([k,l,c])=>`<button class="mcat ${S.map[k]?'':'off'}" onclick="toggleMapLayer('${k}')"><i style="background:${c}"></i>${l} <b>${mapCount(k)}</b></button>`).join('');
  buildMap();
  let html='';
  const groups=[['site','Tour sites'],['stay','Hotels & lodges'],['club','Clubs & bars'],['event','Events']];
  groups.forEach(([k,label])=>{
    if(!S.map[k]) return;
    const items=mapItems(k);
    if(!items.length) return;
    html+=`<div class="ml-group">${label}</div>`+items.map(it=>`<div class="ml-item" onclick="locatePin('${k}','${it.id}')"><i style="background:${cats.find(c=>c[0]===k)[2]}"></i><b>${esc(it.name||it.title)}</b><span>${esc(it.region)}</span></div>`).join('');
  });
  $('map-list').innerHTML=html||'<div class="ml-group">All layers off</div>';
}
function mapCount(k){ return mapItems(k).length; }
function mapItems(k){
  if(k==='site') return SITES; if(k==='stay') return STAYS; if(k==='club') return CLUBS; return EVENTS;
}
function toggleMapLayer(k){ S.map[k]=!S.map[k]; renderMap(); }

