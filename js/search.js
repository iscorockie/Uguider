/* =========================================================
   Search
========================================================= */
function allSearchable(){
  return [
    ...SITES.map(s=>({kind:'site',id:s.id,name:s.name,meta:s.region+' · '+s.type,q:(s.name+' '+s.blurb+' '+s.tags.join(' ')).toLowerCase()})),
    ...STAYS.map(h=>({kind:'stay',id:h.id,name:h.name,meta:h.area+' · '+money(h.price)+'/night',q:(h.name+' '+h.blurb+' '+h.perks.join(' ')).toLowerCase()})),
    ...CLUBS.map(c=>({kind:'club',id:c.id,name:c.name,meta:c.area+' · '+c.type,q:(c.name+' '+c.vibe+' '+c.music.join(' ')).toLowerCase()})),
    ...EVENTS.map(e=>({kind:'event',id:e.id,name:e.title,meta:e.place+' · '+fmtDate(e.date),q:(e.title+' '+e.blurb).toLowerCase()})),
    ...PEOPLE.map(p=>({kind:'person',id:p.id,name:p.name,meta:(p.pro==='guide'?'Guide':'Photographer')+' · '+p.region,q:(p.name+' '+p.spec+' '+(p.pro==='guide'?'guide':'photographer')).toLowerCase()}))
  ];
}
let qTimer=null;
function runSearch(q){
  const pop=$('q-pop');
  q=q.trim().toLowerCase();
  if(q.length<2){ pop.classList.remove('open'); return; }
  const hits=allSearchable().filter(x=>x.q.includes(q)).slice(0,9);
  pop.innerHTML=hits.length
    ?hits.map(h=>`<div class="q-item" data-k="${h.kind}" data-id="${h.id}">
        <span class="q-badge ${badgeColor(h.kind)}">${h.kind==='stay'?'Stay':h.kind==='event'?'Event':h.kind==='person'?'Pro':h.kind==='club'?'Venue':'Site'}</span>
        <div><div class="qn">${esc(h.name)}</div><div class="qm">${esc(h.meta)}</div></div></div>`).join('')
    :`<div class="q-empty">No matches for “${esc(q)}” — try “gorilla”, “lake” or “Kampala”.</div>`;
  pop.classList.add('open');
  pop.querySelectorAll('.q-item').forEach(el=>el.addEventListener('mousedown',ev=>{
    ev.preventDefault(); pop.classList.remove('open');
    if(el.dataset.k==='person') openPerson(el.dataset.id); else openDetail(el.dataset.k,el.dataset.id);
  }));
}
$('global-q').addEventListener('input',e=>{ clearTimeout(qTimer); qTimer=setTimeout(()=>runSearch(e.target.value),120); });
$('global-q').addEventListener('blur',()=>setTimeout(()=>$('q-pop').classList.remove('open'),150));
function heroQ(v){ $('hero-q').value=v; heroSearch(); }
function heroSearch(){
  const q=$('hero-q').value.trim();
  $('global-q').value=q;
  if(q.length<2){ toast('Type at least 2 characters to search'); return; }
  const hits=allSearchable().filter(x=>x.q.includes(q.toLowerCase()));
  if(hits.length){ openDetail(hits[0].kind,hits[0].id); $('hero-q').value=''; }
  else { go('sites'); toast('No match — browsing all tour sites instead'); }
}

