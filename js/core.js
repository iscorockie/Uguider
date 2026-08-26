/* =========================================================
   Helpers
========================================================= */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const todayStr = () => new Date().toISOString().slice(0,10);
function fmtDate(d){ const dt=new Date(d+'T00:00:00'); return dt.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'}); }
function daysFrom(d){ return Math.round((new Date(d+'T00:00:00') - new Date(todayStr()+'T00:00:00'))/86400000); }
function slotLabel(s){ return {morning:'morning',afternoon:'afternoon',evening:'evening',fullday:'full day'}[s]; }
function hueOf(s){ let h=0; for(const c of s) h=(h*31+c.charCodeAt(0))%360; return h; }
const state={ currency:'USD' };
function money(n){ if(!n) return 'Free'; return state.currency==='UGX' ? 'USh '+(Math.round(n*UGX_RATE)).toLocaleString() : '$'+n; }
function starsHTML(r){ const f=Math.round(r); return '★★★★★'.slice(0,f)+'☆☆☆☆☆'.slice(0,5-f); }

function copyText(t, okMsg){
  const done=()=>toast(okMsg||'Copied to clipboard');
  const fallback=()=>{
    try{ const ta=document.createElement('textarea'); ta.value=t; ta.style.position='fixed'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); }
    catch(e){ openModal(`<div class="mbody"><h2>Copy this</h2><p class="mdesc" style="margin:8px 0 12px">Select the text below and copy it manually:</p>
      <textarea class="copybox" readonly>${esc(t)}</textarea>
      <div class="mactions"><button class="btn" onclick="const ta=document.querySelector('.copybox');ta.select();document.execCommand('copy');closeModal();toast('Copied!')">Select &amp; copy</button>
      <button class="btn-ghost" onclick="closeModal()">Close</button></div></div>`); }
  };
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(done).catch(fallback); }
  else fallback();
}
function toast(msg){
  const t=document.createElement('div'); t.className='toast'; t.innerHTML='<span class="tick">✓</span>'+msg;
  $('toast-root').appendChild(t); setTimeout(()=>{t.style.transition='opacity .4s';t.style.opacity='0';setTimeout(()=>t.remove(),420);},3200);
}

/* ---------- Safe storage (sandboxed iframes may block localStorage) ---------- */
const store={
  get(k,d){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }
};
/* ---------- Favourites ---------- */
let favs = new Set(store.get('ugider_favs',[]));
function saveFavs(){ store.set('ugider_favs',[...favs]); $('saved-count').textContent=favs.size; }
function heartSVG(){ return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8a7f70" stroke-width="2.2"><path d="M12 21s-7.5-4.9-10-9.2C.4 8.6 2 5 5.5 5c2 0 3.4 1.1 4.2 2.4L12 10l2.3-2.6C15.1 6.1 16.5 5 18.5 5 22 5 23.6 8.6 22 11.8 19.5 16.1 12 21 12 21z"/></svg>'; }
function toggleFav(kind,id){
  const key=kind+':'+id;
  if(favs.has(key)){ favs.delete(key); toast('Removed from saved'); }
  else { favs.add(key); toast('Saved to your list ♥'); }
  saveFavs(); renderCurrent();
}
function openSaved(){
  const items=[...favs].map(k=>k.split(':'));
  const find=(kind,id)=>({site:()=>SITES,stay:()=>STAYS,club:()=>CLUBS,event:()=>EVENTS,person:()=>PEOPLE}[kind]().find(x=>x.id===id));
  if(!items.length){ openModal(`<div class="mbody"><h2>Saved places</h2><p class="mdesc" style="margin-top:10px">Nothing saved yet. Tap the ♥ on any site, stay, club, event or pro to keep it here.</p></div>`); return; }
  let rows='';
  items.forEach(([kind,id])=>{ const it=find(kind,id); if(!it) return;
    rows+=`<div class="q-item" style="cursor:pointer;border-bottom:1px solid var(--line);border-radius:8px;margin-bottom:6px" onclick="openDetail('${kind}','${id}')">
      <span class="q-badge ${badgeColor(kind)}">${kind==='stay'?'Stay':kind==='event'?'Event':kind==='person'?'Pro':kind==='club'?'Venue':'Site'}</span>
      <div><div class="qn" style="color:var(--ink)">${esc(it.name||it.title)}</div><div class="qm" style="color:var(--muted)">${esc(it.region||'')}</div></div></div>`; });
  openModal(`<div class="mbody"><h2>Your saved list</h2><div style="margin-top:14px">${rows}</div></div>`);
}

/* ---------- Currency ---------- */
function toggleCur(){
  state.currency = state.currency==='USD' ? 'UGX' : 'USD';
  $('cur-usd').classList.toggle('on',state.currency==='USD');
  $('cur-ugx').classList.toggle('on',state.currency==='UGX');
  toast('Prices now shown in '+(state.currency==='USD'?'US dollars':'Ugandan shillings'));
  renderCurrent();
}

