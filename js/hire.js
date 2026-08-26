/* =========================================================
   Hiring: availability + bookings
========================================================= */
function slotHash(s){ let h=2166136261>>>0; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619)>>>0; } return h%10; }
function isAvailable(pid,date,slot){
  const need=slot==='fullday'?['morning','afternoon']:[slot];
  return need.every(s=>slotHash(pid+'|'+date+'|'+s)<7);
}
let bookings=store.get('ugider_bookings',[]);
function saveBookings(){ store.set('ugider_bookings',bookings); }
function cancelBooking(ref){
  bookings=bookings.filter(b=>b.ref!==ref); saveBookings(); renderBookings(); toast('Booking '+ref+' cancelled');
}
function openBook(pid){
  const p=PEOPLE.find(x=>x.id===pid); if(!p) return;
  const date=$('hire-date').value||todayStr(), slot=$('hire-slot').value;
  if(!isAvailable(pid,date,slot)){ toast('Sorry — '+p.name+' is booked for that time'); return; }
  const price=slot==='fullday'?p.rate:Math.round(p.rate*0.6);
  openModal(`
    <div class="modal-art">${scene(p.pro==='guide'?'savanna':'lake',hueOf(p.name)%4)}<button class="mclose" onclick="closeModal()">✕</button></div>
    <div class="mbody">
      <h2>Hire ${esc(p.name)}</h2>
      <div class="mmeta"><span class="tag ${p.pro==='guide'?'blue':'gold'}">${p.pro==='guide'?'Tour guide':'Photographer'}</span><span class="tag">${p.region}</span><span class="tag gold">${starsHTML(p.rating)} ${p.rating} (${p.reviews})</span></div>
      <div class="book-sum">
        <div><span>Service</span><b>${esc(p.spec)}</b></div>
        <div><span>Date</span><b>${fmtDate(date)}</b></div>
        <div><span>Time</span><b>${slotLabel(slot)}${slot==='fullday'?' (8:00–18:00)':slot==='morning'?' (8:00–12:00)':slot==='afternoon'?' (12:00–16:00)':' (16:00–20:00)'}</b></div>
        <div><span>Rate</span><b>${money(p.rate)}/day</b></div>
        <div class="tot"><span>Total for this booking</span><span>${money(price)}</span></div>
      </div>
      <div class="form-row"><label>Your name</label><input id="bk-who" type="text" placeholder="e.g. Alex Traveler"></div>
      <div class="form-row"><label>Email or phone</label><input id="bk-contact" type="text" placeholder="alex@example.com / +256 …"></div>
      <div class="form-row"><label>Anything we should know? (optional)</label><textarea id="bk-notes" rows="2" placeholder="Group size, mobility, itinerary…"></textarea></div>
      <div class="mactions">
        <button class="btn" style="padding:11px 22px" onclick="confirmBook('${p.id}','${date}','${slot}',${price})">Send booking request · ${money(price)}</button>
        <button class="btn-ghost" onclick="closeModal()">Back</button>
      </div>
      <p style="font-size:11.5px;color:var(--muted);margin-top:14px">This demo records the request locally — in the live product ${esc(p.name.split(' ')[0])} replies within 24 h.</p>
    </div>`);
}
function confirmBook(pid,date,slot,price){
  const p=PEOPLE.find(x=>x.id===pid);
  const who=$('bk-who').value.trim(), contact=$('bk-contact').value.trim();
  if(!who){ toast('Please add your name'); $('bk-who').focus(); return; }
  const ref='UGD-'+(1000+Math.floor(Math.random()*9000));
  bookings.push({ref,person:p.name,pro:p.pro,date,slot,price,who,contact,notes:$('bk-notes').value.trim(),at:todayStr()});
  saveBookings(); closeModal(); renderBookings();
  toast('Request sent to '+p.name+' · ref '+ref);
}

/* =========================================================
   Person availability calendar
========================================================= */
let calM=null, calPerson=null;
function calMonthDate(){ return calM || new Date(($('hire-date').value||todayStr())+'T00:00:00'); }
function personCalHTML(p){
  const d0=calMonthDate(); const y=d0.getFullYear(), m=d0.getMonth();
  const first=new Date(y,m,1).getDay(), dim=new Date(y,m+1,0).getDate();
  let cells=`<div class="cal-head"><button class="cal-nav" onclick="shiftCal(-1)">‹</button><b>${d0.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</b><button class="cal-nav" onclick="shiftCal(1)">›</button></div><div class="cal-grid">`;
  'SMTWTFS'.split('').forEach(w=>cells+=`<div class="cal-ww">${w}</div>`);
  for(let i=0;i<first;i++) cells+='<div class="cal-blank"></div>';
  const today=todayStr();
  for(let day=1;day<=dim;day++){
    const ds=`${y}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    const past=ds<today;
    const free=!past && (isAvailable(p.id,ds,'morning')||isAvailable(p.id,ds,'afternoon'));
    cells+=`<div class="cal-day ${past?'past':free?'free':'busy'}" ${past?'':`onclick="pickDay('${ds}')"`} title="${ds}">${day}</div>`;
  }
  cells+='</div><div class="cal-legend"><span><i class="free"></i>Available</span><span><i class="busy"></i>Fully booked</span><span><i class="past"></i>Past</span></div>';
  return cells;
}
function renderPersonCal(){ const el=$('cal-box'); if(!el) return; el.innerHTML=personCalHTML(calPerson); }
function shiftCal(d){ const c=new Date(calMonthDate()); c.setMonth(c.getMonth()+d); calM=c; renderPersonCal(); }
function pickDay(ds){ calM=null; closeModal(); $('hire-date').value=ds; renderHire(); toast('Date set to '+fmtDate(ds)); }

