/* =========================================================
   About / Join the team
========================================================= */
let joinRole=null;
function renderAbout(){
  $('join-roles').querySelectorAll('.jrole').forEach(b=>{
    b.classList.toggle('active',b.dataset.r===joinRole);
    b.onclick=()=>{ joinRole=b.dataset.r; $('join-roles').querySelectorAll('.jrole').forEach(x=>x.classList.toggle('active',x===b)); };
  });
}
function joinSubmit(){
  const name=$('jn-name').value.trim(), contact=$('jn-contact').value.trim(), msg=$('jn-msg').value.trim();
  if(!joinRole){ toast('Pick how you’d like to join first'); return; }
  if(!name){ toast('Please add your name'); $('jn-name').focus(); return; }
  if(!contact){ toast('Please add an email or phone'); $('jn-contact').focus(); return; }
  const text=[
    'Hello Uguider! 👋',
    'I’d like to join the team as: '+joinRole,
    '',
    'Name: '+name,
    'Contact: '+contact,
    msg?('Message: '+msg):'',
    '',
    '— sent from the Uguider website'
  ].filter(Boolean).join('\n');
  const url='https://wa.me/256780844098?text='+encodeURIComponent(text);
  window.open(url,'_blank');
  toast('Opening WhatsApp with your message to +256 780 844 098…');
  $('jn-name').value=''; $('jn-contact').value=''; $('jn-msg').value=''; joinRole=null;
  $('join-roles').querySelectorAll('.jrole').forEach(x=>x.classList.remove('active'));
}
