/* =========================================================
   Detail modals
========================================================= */
function openModal(html){ $('modal').innerHTML=html; $('mback').classList.add('open'); document.body.style.overflow='hidden'; }
function closeModal(){ $('mback').classList.remove('open'); document.body.style.overflow=''; }
$('mback').addEventListener('click',e=>{ if(e.target===$('mback')) closeModal(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); });

function infoCell(small,big){ return `<div class="info-cell"><small>${small}</small><b>${big}</b></div>`; }
function mapsLink(lat,lon){ return `<a class="btn" style="text-decoration:none;display:inline-block" target="_blank" rel="noopener" href="https://www.google.com/maps?q=${lat},${lon}">Open in Google Maps</a>`; }
function shareLink(kind,id){ return `<button class="btn-ghost" onclick="shareItem('${kind}','${id}')">Copy link</button>`; }
function viewForKind(kind){ return {site:'sites',stay:'stay',club:'clubs',event:'events',person:'hire'}[kind]; }
function shareItem(kind,id){
  const h=viewForKind(kind)+'/'+id;
  try{ history.replaceState(null,'','#/'+h); }catch(e){ location.hash='#/'+h; }
  copyText(location.href,'Link copied — share it with your travel group');
}

function openDetail(kind,id){
  if(kind==='person'){ openPerson(id); return; }
  if(kind==='site'){
    const s=SITES.find(x=>x.id===id); if(!s) return;
    openModal(`
      <div class="modal-art">${scene(s.scene,1)}${photoTag(s.id,s.name)}<button class="mclose" onclick="closeModal()">✕</button></div>
      <div class="mbody">
        <h2>${esc(s.name)}</h2>
        <div class="mmeta"><span class="tag gold">${s.type}</span><span class="tag">${s.region}</span><span class="tag green">${esc(s.dist)}</span></div>
        <p class="mdesc">${esc(s.blurb)}</p>
        <div class="info-grid">
          ${infoCell('Entry fee',s.fee?money(s.fee)+' (per person)':'Free')}
          ${infoCell('Best time',esc(s.best))}
          ${infoCell('From Kampala',esc(s.dist))}
          ${infoCell('Coordinates',s.lat.toFixed(2)+'°, '+s.lon.toFixed(2)+'°')}
        </div>
        <small style="font-size:10.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:var(--muted)">Highlights</small>
        <ul class="hl">${s.tags.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
        <div class="mactions">
          ${mapsLink(s.lat,s.lon)}
          ${shareLink('site',s.id)}
          <button class="btn-ghost" onclick="goHire('guide','${s.region}')">Find guides in ${esc(s.region)}</button>
          <button class="btn-ghost" onclick="toggleFav('site','${s.id}')">${favs.has('site:'+s.id)?'♥ Saved':'♡ Save'}</button>
        </div>
      </div>`);
  }
  if(kind==='stay'){
    const h=STAYS.find(x=>x.id===id); if(!h) return;
    openModal(`
      <div class="modal-art">${scene(h.scene,2)}${photoTag(h.id,h.name)}<button class="mclose" onclick="closeModal()">✕</button></div>
      <div class="mbody">
        <h2>${esc(h.name)}</h2>
        <div class="mmeta"><span class="tag green">${h.type}</span><span class="tag">${esc(h.area)}</span><span class="tag gold">${starsHTML(h.rating)} ${h.rating}</span></div>
        <p class="mdesc">${esc(h.blurb)}</p>
        <div class="info-grid">
          ${infoCell('Per night',money(h.price))}
          ${infoCell('Category','★'.repeat(h.stars)+' ('+h.stars+')')}
          ${infoCell('Region',h.region)}
          ${infoCell('Rating',h.rating+' / 5')}
        </div>
        <small style="font-size:10.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:var(--muted)">Good to know</small>
        <ul class="hl">${h.perks.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
        <div class="mactions">${mapsLink(h.lat,h.lon)}${shareLink('stay',h.id)}<button class="btn-ghost" onclick="toggleFav('stay','${h.id}')">${favs.has('stay:'+h.id)?'♥ Saved':'♡ Save'}</button></div>
      </div>`);
  }
  if(kind==='club'){
    const c=CLUBS.find(x=>x.id===id); if(!c) return;
    openModal(`
      <div class="modal-art">${scene('club',3)}${photoTag(c.id,c.name)}<button class="mclose" onclick="closeModal()">✕</button></div>
      <div class="mbody">
        <h2>${esc(c.name)}</h2>
        <div class="mmeta"><span class="tag purple">${c.type}</span><span class="tag">${esc(c.area)}</span><span class="tag gold">${'$'.repeat(c.pl)}</span></div>
        <p class="mdesc">${esc(c.vibe)}</p>
        <div class="info-grid">
          ${infoCell('Hours',esc(c.hours))}
          ${infoCell('Price level','$'.repeat(c.pl)+' ('+['bites & pints','cocktails & small plates','premium'][c.pl-1]+')')}
          ${infoCell('Region',c.region)}
          ${infoCell('Vibe rating','Worth staying up for')}
        </div>
        <small style="font-size:10.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:var(--muted)">Music</small>
        <ul class="hl">${c.music.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
        <div class="mactions">${mapsLink(c.lat,c.lon)}${shareLink('club',c.id)}<button class="btn-ghost" onclick="toggleFav('club','${c.id}')">${favs.has('club:'+c.id)?'♥ Saved':'♡ Save'}</button></div>
      </div>`);
  }
  if(kind==='event'){
    const e=EVENTS.find(x=>x.id===id); if(!e) return;
    openModal(`
      <div class="modal-art">${scene(e.scene,2)}${photoTag(e.id,e.title)}<button class="mclose" onclick="closeModal()">✕</button></div>
      <div class="mbody">
        <h2>${esc(e.title)}</h2>
        <div class="mmeta"><span class="tag orange">${e.cat}</span><span class="tag">${esc(e.place)}</span><span class="tag gold">${fmtDate(e.date)}</span></div>
        <p class="mdesc">${esc(e.blurb)}</p>
        <div class="info-grid">
          ${infoCell('Date',fmtDate(e.date))}
          ${infoCell('Tickets',e.price?'From '+money(e.price):'Free entry')}
          ${infoCell('Region',e.region)}
          ${infoCell('Venue',esc(e.place))}
        </div>
        <div class="mactions">${mapsLink(e.lat,e.lon)}${shareLink('event',e.id)}<button class="btn-ghost" onclick="toggleFav('event','${e.id}')">${favs.has('event:'+e.id)?'♥ Saved':'♡ Save'}</button></div>
      </div>`);
  }
}
function openPerson(id){
  const p=PEOPLE.find(x=>x.id===id); if(!p) return;
  const date=$('hire-date').value||todayStr(), slot=$('hire-slot').value;
  calM=null; calPerson=p;
  const slots=['morning','afternoon','evening'];
  let a3='<div class="cal-grid" style="display:grid;grid-template-columns:64px repeat(3,1fr);gap:5px"><div></div>'+slots.map(s=>`<div class="cal-ww" style="text-align:center">${s[0].toUpperCase()+s.slice(1,4)}</div>`).join('')+'</div>';
  for(let i=1;i<=3;i++){
    const d=new Date(); d.setDate(d.getDate()+i); const ds=d.toISOString().slice(0,10);
    a3+='<div class="cal-grid" style="display:grid;grid-template-columns:64px repeat(3,1fr);gap:5px"><div class="cal-ww" style="text-align:left;padding-left:2px">'+d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})+'</div>'
      +slots.map(s=>{const ok=isAvailable(p.id,ds,s);return `<div style="border-radius:7px;height:32px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;${ok?'background:#e2f2e9;color:var(--green)':'background:#fbe6e4;color:#b96a66'}">${ok?'✓':'✕'}</div>`;}).join('')+'</div>';
  }
  openModal(`
    <div class="modal-art" style="display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,hsl(${hueOf(p.name)},65%,45%),hsl(${(hueOf(p.name)+40)%360},60%,35%))">
      <div style="width:84px;height:84px;border-radius:50%;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center;font-family:var(--serif);font-size:30px;font-weight:800;color:var(--ink)">${p.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
      <button class="mclose" onclick="closeModal()">✕</button>
    </div>
    <div class="mbody">
      <h2>${esc(p.name)} <span class="tag ${p.pro==='guide'?'blue':'gold'}" style="vertical-align:6px">${p.pro==='guide'?'Tour guide':'Photographer'}</span></h2>
      <div class="mmeta"><span class="tag gold">${starsHTML(p.rating)} ${p.rating} (${p.reviews} reviews)</span><span class="tag">${p.region}</span><span class="tag green">${money(p.rate)}/day</span></div>
      <p class="mdesc"><b>${esc(p.spec)}.</b> ${esc(p.bio)}</p>
      <div class="info-grid">
        ${infoCell('Languages',p.langs.join(', '))}
        ${infoCell('Experience',p.years+' years')}
        ${infoCell('Home region',p.region)}
        ${infoCell('Rate', money(p.rate)+' / day · '+money(Math.round(p.rate*0.6))+' / half-day slot')}
      </div>
      <small style="font-size:10.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:var(--muted)">Next 3 days</small>
      ${a3}
      <small style="font-size:10.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:var(--muted);display:block;margin-top:14px">Full-month availability — tap a green day</small>
      <div id="cal-box" data-p="${p.id}" style="margin-top:8px">${personCalHTML(p)}</div>
      <div class="mactions" style="margin-top:16px">
        <button class="btn" onclick="closeModal();openBook('${p.id}')">Hire for ${fmtDate(date)} · ${slotLabel(slot)}</button>
        ${shareLink('person',p.id)}
      </div>
    </div>`);
}
function goHire(pro,region){
  S.hire.pro=pro; S.hire.region=REGIONS.includes(region)?region:'any';
  go('hire');
}

