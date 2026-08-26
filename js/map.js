/* =========================================================
   Map (SVG of Uganda)
========================================================= */
const MAP={lon0:29.3,lat1:4.40,scale:85,m:8};
function mx(lon){ return MAP.m+(lon-MAP.lon0)*MAP.scale; }
function my(lat){ return MAP.m+(MAP.lat1-lat)*MAP.scale; }
function poly(pts){ return pts.map(p=>`${mx(p[0]).toFixed(1)},${my(p[1]).toFixed(1)}`).join(' '); }
const BORDERS=[[31.05,3.62],[31.60,3.85],[32.20,3.70],[32.90,3.80],[33.50,3.95],[34.20,4.05],[35.00,4.22],[34.90,3.60],[34.75,3.05],[34.55,2.45],[34.30,1.90],[34.05,1.30],[33.95,0.75],[33.90,0.20],[33.95,-0.35],[33.60,-0.55],[33.20,-0.95],[32.85,-1.45],[32.50,-1.85],[32.20,-2.25],[31.95,-2.50],[31.60,-2.30],[31.20,-1.90],[30.90,-1.50],[30.55,-1.05],[30.25,-0.55],[29.95,-0.30],[29.55,-0.38],[29.85,-0.15],[30.20,0.05],[30.55,0.10],[30.75,0.15],[30.90,0.45],[30.80,0.90],[30.55,1.25],[30.30,1.55],[30.35,1.85],[30.45,2.20],[30.70,2.60],[30.85,3.10]];
const LAKES=[
 [[33.85,-0.50],[33.45,-0.95],[33.05,-1.35],[32.65,-1.75],[32.35,-2.05],[32.15,-2.30],[32.55,-2.15],[32.95,-1.85],[33.35,-1.50],[33.65,-1.05],[33.85,-0.50]],
 [[31.38,3.08],[31.28,2.65],[31.18,2.25],[31.12,1.88],[31.22,1.68],[31.32,1.95],[31.38,2.40],[31.46,2.80],[31.42,3.05]],
 [[30.38,1.68],[30.55,1.75],[30.52,1.92],[30.35,1.85]],
 [[29.70,-0.18],[30.10,-0.30],[30.50,-0.28],[30.72,-0.12],[30.35,-0.08],[29.95,-0.02]]
];
const W=Math.ceil(MAP.m+(35.25-MAP.lon0)*MAP.scale), H=Math.ceil(MAP.m+(MAP.lat1+2.65)*MAP.scale);
const PINCOLORS={site:'#d0342c',stay:'#2e7d4f',club:'#8e44ad',event:'#e8890c'};
function buildMap(){
  const oldsvg=$('map-svg'); if(oldsvg) oldsvg.remove();
  const grid=[];
  for(let lon=30;lon<=35;lon++) grid.push(`<line x1="${mx(lon)}" y1="${my(4.4)}" x2="${mx(lon)}" y2="${my(-2.6)}" stroke="#201c17" stroke-width=".4" opacity=".08"/>`);
  for(let lat=-2;lat<=4;lat++) grid.push(`<line x1="${mx(29.3)}" y1="${my(lat)}" x2="${mx(35.25)}" y2="${my(lat)}" stroke="#201c17" stroke-width=".4" opacity=".08"/>`);
  let pins='';
  const cats=[['site','Site'],['stay','Stay'],['club','Venue'],['event','Event']];
  cats.forEach(([k,label])=>{
    if(!S.map[k]) return;
    mapItems(k).forEach(it=>{
      pins+=`<g class="pin" data-k="${k}" data-id="${it.id}" transform="translate(${mx(it.lon)},${my(it.lat)})">
        <circle r="10" fill="${PINCOLORS[k]}" opacity=".18"/>
        <circle r="5.5" fill="${PINCOLORS[k]}" stroke="#fff" stroke-width="1.8"><title>${esc(it.name||it.title)}</title></circle></g>`;
    });
  });
  const cities=[[32.58,0.35,'Kampala',1],[33.20,0.43,'Jinja',0],[32.43,-0.05,'Entebbe',0],[30.65,-0.65,'Mbarara',0]];
  const citySVG=cities.map(c=>c[3]
    ?`<g transform="translate(${mx(c[0])},${my(c[1])})"><path d="M0,-9 L2.6,-2.6 9,-2.6 3.9,1.6 6,8 0,4.2 -6,8 -3.9,1.6 -9,-2.6 -2.6,-2.6 Z" fill="#f2b705" stroke="#201c17" stroke-width="1"/><text x="12" y="4" font-size="11" font-weight="800" fill="#201c17">${c[2]}</text></g>`
    :`<g transform="translate(${mx(c[0])},${my(c[1])})"><circle r="3.2" fill="#201c17"/><text x="7" y="3.5" font-size="9.5" font-weight="700" fill="#4a4238">${c[2]}</text></g>`).join('');
  $('map-wrap').insertAdjacentHTML('afterbegin',`
  <svg viewBox="0 0 ${W} ${H}" id="map-svg" role="img" aria-label="Map of Uganda">
    <rect width="${W}" height="${H}" fill="#dcecec" rx="14"/>
    ${grid.join('')}
    <polygon points="${poly(BORDERS)}" fill="#f3ecd8" stroke="#b7a98a" stroke-width="2"/>
    ${LAKES.map(l=>`<polygon points="${poly(l)}" fill="#a8d8d8" stroke="#7fb5b5" stroke-width="1"/>`).join('')}
    <text x="${mx(32.9)}" y="${my(-1.15)}" font-size="10.5" font-style="italic" fill="#4d8a94" text-anchor="middle">Lake Victoria</text>
    <text x="${mx(31.28)}" y="${my(2.5)}" font-size="9" font-style="italic" fill="#4d8a94" text-anchor="end">Lake Albert</text>
    <text x="${mx(30.2)}" y="${my(-0.02)}" font-size="8" font-style="italic" fill="#4d8a94" text-anchor="middle">Kivu</text>
    <text x="${mx(32.0)}" y="${my(3.45)}" font-size="9" fill="#8a7f70" text-anchor="middle" letter-spacing="2">NORTH</text>
    <text x="${mx(30.2)}" y="${my(1.3)}" font-size="9" fill="#8a7f70" text-anchor="middle" letter-spacing="2">WEST</text>
    <text x="${mx(33.6)}" y="${my(1.6)}" font-size="9" fill="#8a7f70" text-anchor="middle" letter-spacing="2">EAST</text>
    <text x="${mx(31.6)}" y="${my(-0.35)}" font-size="9" fill="#8a7f70" text-anchor="middle" letter-spacing="2">CENTRAL</text>
    ${citySVG}
    ${pins}
  </svg>`);
  const svg=$('map-svg'), tip=$('map-tip');
  svg.querySelectorAll('.pin').forEach(g=>{
    g.addEventListener('mousemove',ev=>{
      const it=mapItems(g.dataset.k).find(x=>x.id===g.dataset.id); if(!it) return;
      const r=$('map-wrap').getBoundingClientRect();
      tip.style.display='block'; tip.style.left=(ev.clientX-r.left+14)+'px'; tip.style.top=(ev.clientY-r.top-10)+'px';
      tip.innerHTML=`<small>${g.dataset.k==='stay'?'Stay':g.dataset.k==='club'?'Venue':g.dataset.k==='event'?'Event':'Site'}</small>${esc(it.name||it.title)}`;
    });
    g.addEventListener('mouseleave',()=>tip.style.display='none');
    g.addEventListener('click',()=>openDetail(g.dataset.k,g.dataset.id));
  });
}
function locatePin(k,id){
  const g=$('map-svg').querySelector(`.pin[data-k="${k}"][data-id="${id}"]`);
  if(!g) return;
  document.querySelectorAll('.pin.pulse').forEach(p=>p.classList.remove('pulse'));
  g.classList.add('pulse');
  setTimeout(()=>g.classList.remove('pulse'),3500);
}

