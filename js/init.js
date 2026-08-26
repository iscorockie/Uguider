/* =========================================================
   Init
========================================================= */
(function init(){
  saveFavs();
  buildRegionSelect('site-region',v=>S.site.region=v);
  buildRegionSelect('stay-region',v=>S.stay.region=v);
  buildRegionSelect('club-region',v=>S.club.region=v);
  buildRegionSelect('hire-region',v=>{ S.hire.region=v; renderHire(); });
  $('stay-price').oninput=e=>{ S.stay.price=+e.target.value; $('stay-priceval').textContent=S.stay.price>=500?'$500+':'$'+S.stay.price; renderStay(); };
  $('stay-sort').onchange=e=>{ S.stay.sort=e.target.value; renderStay(); };
  $('hire-sort').onchange=e=>{ S.hire.sort=e.target.value; renderHire(); };
  $('hire-slot').onchange=renderHire;
  $('ev-month').onchange=e=>{ S.ev.month=e.target.value; renderEvents(); };
  const d=new Date(); d.setDate(d.getDate()+1);
  const ds=d.toISOString().slice(0,10);
  const hd=$('hire-date'); hd.min=todayStr(); hd.max=new Date(Date.now()+120*86400000).toISOString().slice(0,10); hd.value=ds;
  hd.onchange=renderHire;
  const ps=$('plan-start'); ps.min=todayStr(); ps.value=ds;
  ps.onchange=()=>{ updatePlanSummary(); scheduleGen(); };
  $('plan-len').innerHTML=Array.from({length:9},(_,i)=>`<option value="${i+2}">${i+2} days</option>`).join('');
  $('plan-len').value='5';
  $('plan-len').onchange=()=>{ updatePlanSummary(); scheduleGen(); };
  const toTop=$('toTop');
  window.addEventListener('scroll',()=>toTop.classList.toggle('show',window.scrollY>600),{passive:true});
  applyHash();
})();
