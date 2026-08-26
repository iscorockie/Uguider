/* =========================================================
   Navigation + deep links
========================================================= */
const KIND_FROM_VIEW={sites:'site',stay:'stay',clubs:'club',events:'event',hire:'person'};
function go(v){ showView(v); }
function parseHash(){
  const parts=(location.hash.replace('#/','')||'home').split('/');
  return {view:parts[0]||'home',item:parts[1]||null};
}
function showView(v){
  if(!($('view-'+v))) v='home';
  S.view=v;
  document.querySelectorAll('.view').forEach(s=>s.classList.remove('active'));
  $('view-'+v).classList.add('active');
  document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('active',a.dataset.v===v));
  renderCurrent();
  window.scrollTo({top:0});
}
function renderCurrent(){
  ({home:renderHome,sites:renderSites,stay:renderStay,clubs:renderClubs,events:renderEvents,map:renderMap,plan:renderPlan,hire:renderHire,about:renderAbout})[S.view]();
}
function applyHash(){
  const {view,item}=parseHash();
  showView(view);
  if(item){
    const kind=KIND_FROM_VIEW[view];
    if(kind) setTimeout(()=>openDetail(kind,item),60);
  }
}
window.addEventListener('hashchange',applyHash);

