/* =========================================================
   Scene art (inline SVG fallback when photos are unavailable)
========================================================= */
const PALS=[
 {sky:['#ffe9b8','#ffc46b'],h:['#3e6b4f','#2c4f3c','#1d382b'],sun:'#ff9d3b'},
 {sky:['#d8f0ee','#9fd8cf'],h:['#4a7a68','#35604f','#24463a'],sun:'#ffd166'},
 {sky:['#ffe3d0','#ff9e7a'],h:['#5a4a3a','#443729','#2f2519'],sun:'#ff7b54'},
 {sky:['#e9e4f8','#b9a7f2'],h:['#4a4468','#37325a','#241f45'],sun:'#ffd166'}
];
function scene(type,seed=0){
  const p=PALS[((seed||0)%4+4)%4];
  let v='';
  const water='#79bfc9', water2='#a9dbe2';
  switch(type){
    case 'waterfall':
      v=`<rect x="150" y="66" width="100" height="94" fill="#57503f"/>
         <rect x="172" y="96" width="13" height="56" rx="6" fill="#eef8fa"/><rect x="196" y="90" width="16" height="62" rx="8" fill="#fff"/>
         <ellipse cx="200" cy="160" rx="52" ry="11" fill="${water2}"/>
         <circle cx="160" cy="150" r="7" fill="#fff" opacity=".55"/><circle cx="243" cy="152" r="9" fill="#fff" opacity=".5"/>
         <circle cx="228" cy="143" r="5" fill="#fff" opacity=".65"/>`; break;
    case 'gorilla':
      v=`<path d="M146,180 C146,142 164,118 200,112 C236,118 254,142 254,180 Z" fill="#171412"/>
         <circle cx="200" cy="93" r="35" fill="#171412"/>
         <circle cx="166" cy="90" r="11" fill="#171412"/><circle cx="234" cy="90" r="11" fill="#171412"/>
         <path d="M178,84 q22,-10 44,0" stroke="#000" stroke-width="5" fill="none" opacity=".5"/>
         <circle cx="188" cy="96" r="3.2" fill="#8a8078"/><circle cx="212" cy="96" r="3.2" fill="#8a8078"/>`; break;
    case 'savanna':
      v=`<circle cx="316" cy="96" r="34" fill="${p.sun}" opacity=".95"/>
         <g fill="#171412"><path d="M96,166 L99,128 C96,124 94,118 94,111 L105,111 C105,118 103,124 99,128 L104,166 Z"/>
         <path d="M48,114 C66,96 92,88 124,90 C152,92 176,98 188,108 C158,101 126,99 98,102 C76,105 58,110 48,114 Z"/></g>
         <g stroke="#171412" stroke-width="2" opacity=".7"><path d="M240,172 q3,-12 0,-20"/><path d="M252,174 q4,-10 1,-18"/><path d="M230,175 q-2,-10 -5,-16"/></g>`; break;
    case 'lake':
      v=`<rect y="108" width="400" height="72" fill="${water}"/>
         <g stroke="${water2}" stroke-width="3" opacity=".8" stroke-linecap="round"><path d="M20,132 h56"/><path d="M120,150 h80"/><path d="M280,136 h70"/><path d="M340,158 h44"/></g>
         <path d="M238,138 c10,4 26,4 36,0 l-5,7 c-8,2.5 -18,2.5 -26,0 z" fill="#171412"/>
         <rect x="254" y="120" width="2.5" height="16" fill="#171412"/><path d="M256,120 l17,13 -17,1.5 z" fill="#f6efe0"/>`; break;
    case 'river':
      v=`<path d="M0,148 C90,136 150,162 235,148 C315,135 360,152 400,142 L400,180 L0,180 Z" fill="${water}"/>
         <path d="M0,156 C95,145 155,168 240,155 C318,143 362,158 400,150" stroke="${water2}" stroke-width="5" fill="none" opacity=".85"/>
         <ellipse cx="120" cy="150" rx="14" ry="5" fill="#57503f"/><ellipse cx="300" cy="158" rx="18" ry="6" fill="#57503f"/>
         <g stroke="#171412" stroke-width="2" opacity=".6"><path d="M60,142 q3,-10 0,-16"/><path d="M72,144 q4,-9 1,-15"/></g>`; break;
    case 'mountains':
      v=`<path d="M0,180 L120,58 L215,180 Z" fill="${p.h[1]}"/><path d="M120,58 L152,94 L136,88 L120,100 L104,86 L92,92 Z" fill="#fff"/>
         <path d="M130,180 L245,38 L355,180 Z" fill="${p.h[0]}"/><path d="M245,38 L278,80 L258,70 L245,84 L228,68 L214,78 Z" fill="#fff"/>
         <path d="M280,180 L365,84 L400,132 L400,180 Z" fill="${p.h[1]}"/>
         <rect y="120" width="400" height="14" fill="#fff" opacity=".28"/>`; break;
    case 'city':
      v=`<g fill="${p.h[2]}"><rect x="18" y="96" width="34" height="84"/><rect x="58" y="70" width="42" height="110"/><rect x="106" y="108" width="30" height="72"/><rect x="142" y="52" width="46" height="128"/><rect x="194" y="88" width="36" height="92"/><rect x="236" y="66" width="40" height="114"/><rect x="282" y="100" width="32" height="80"/><rect x="320" y="78" width="44" height="102"/><rect x="370" y="112" width="28" height="68"/></g>
         <g fill="${p.sun}">${[ [66,80],[74,92],[66,104],[74,116],[150,62],[162,74],[150,86],[162,98],[150,110],[244,76],[256,88],[244,100],[330,88],[342,100],[330,112],[342,124],[202,98],[214,110] ].map(w=>`<rect x="${w[0]}" y="${w[1]}" width="5" height="6" rx="1"/>`).join('')}`; break;
    case 'crater':
      v=`<ellipse cx="200" cy="150" rx="150" ry="42" fill="${p.h[0]}"/>
         <ellipse cx="200" cy="146" rx="104" ry="26" fill="${p.h[2]}"/>
         <path d="M120,142 q80,-26 160,0" stroke="#fff" stroke-width="5" fill="none" opacity=".4"/>
         <path d="M296,120 l26,-34 22,40 z" fill="${p.h[1]}"/>`; break;
    case 'forest':
      v=`<g fill="${p.h[2]}">${[30,70,112,154,196,238,282,326,368].map((x,i)=>`<path d="M${x},${176-i*4} l14,-${34+(i%3)*8} 14,${34+(i%3)*8} z"/>`).join('')}</g>
         <g fill="${p.h[1]}">${[52,132,212,292,348].map((x,i)=>`<path d="M${x},${150-(i%2)*10} l11,-${26+(i%2)*10} 11,${26+(i%2)*10} z"/>`).join('')}</g>
         <rect y="118" width="400" height="12" fill="#fff" opacity=".25"/>`; break;
    case 'islands':
      v=`<rect y="104" width="400" height="76" fill="${water}"/>
         <g stroke="${water2}" stroke-width="3" opacity=".8" stroke-linecap="round"><path d="M30,128 h52"/><path d="M300,150 h64"/><path d="M180,164 h46"/></g>
         <g fill="${p.h[0]}"><ellipse cx="90" cy="118" rx="44" ry="12"/><ellipse cx="230" cy="112" rx="30" ry="9"/><ellipse cx="330" cy="122" rx="52" ry="13"/></g>
         <g stroke="#171412" stroke-width="2.5" fill="none" stroke-linecap="round">
           <path d="M88,118 C87,104 90,98 88,92 M88,92 C80,86 74,88 68,84 M88,92 C94,84 102,86 108,82 M88,92 C88,82 92,80 90,74"/>
           <path d="M330,122 C329,110 332,104 330,98 M330,98 C323,93 317,95 312,92 M330,98 C336,91 344,93 350,90"/></g>`; break;
    case 'beach':
      v=`<rect y="118" width="400" height="34" fill="${water}"/>
         <g stroke="${water2}" stroke-width="3" opacity=".85" stroke-linecap="round"><path d="M40,130 h48"/><path d="M200,140 h60"/><path d="M320,128 h44"/></g>
         <path d="M0,152 C120,132 260,160 400,140 L400,180 L0,180 Z" fill="#e9d8a6"/>
         <g fill="none" stroke="#171412" stroke-linecap="round"><path d="M96,158 C92,132 100,116 96,104" stroke-width="5"/>
           <path d="M96,104 C82,96 72,100 62,94 M96,104 C108,94 120,98 130,92 M96,104 C92,90 98,84 104,78 M96,104 C88,92 78,90 72,82" stroke-width="3.5"/></g>`; break;
    case 'lodge':
      v=`<rect x="146" y="92" width="108" height="66" fill="#fbf3e2"/>
         <path d="M136,94 L200,56 L264,94 Z" fill="${p.h[2]}"/>
         <rect x="162" y="110" width="18" height="20" fill="${p.sun}" opacity=".85"/><rect x="220" y="110" width="18" height="20" fill="${p.sun}" opacity=".85"/>
         <rect x="192" y="124" width="18" height="34" fill="${p.h[2]}"/>
         <g fill="none" stroke="#171412" stroke-linecap="round"><path d="M120,158 C118,140 122,130 120,122" stroke-width="4"/><path d="M120,122 C112,116 106,118 100,114 M120,122 C128,114 136,116 142,112 M120,122 C120,112 124,108 122,104" stroke-width="2.5"/>
           <path d="M284,156 C282,140 286,130 284,122" stroke-width="4"/><path d="M284,122 C276,116 270,118 264,114 M284,122 C292,114 300,116 306,112" stroke-width="2.5"/></g>`; break;
    case 'club':
      v=`<rect width="400" height="180" fill="#1c1626"/>
         <g opacity=".5"><path d="M40,0 L96,120 L24,120 Z" fill="#f2b705"/><path d="M200,0 L256,120 L144,120 Z" fill="#d0342c"/><path d="M340,0 L396,120 L284,120 Z" fill="#2e7d4f"/></g>
         <g><rect x="42" y="132" width="14" height="28" rx="3" fill="#f2b705"/><rect x="70" y="120" width="14" height="40" rx="3" fill="#d0342c"/><rect x="98" y="140" width="14" height="20" rx="3" fill="#2e7d4f"/><rect x="126" y="112" width="14" height="48" rx="3" fill="#f2b705"/><rect x="154" y="136" width="14" height="24" rx="3" fill="#d0342c"/><rect x="182" y="122" width="14" height="38" rx="3" fill="#2e7d4f"/><rect x="210" y="142" width="14" height="18" rx="3" fill="#f2b705"/><rect x="238" y="116" width="14" height="44" rx="3" fill="#d0342c"/><rect x="266" y="134" width="14" height="26" rx="3" fill="#2e7d4f"/><rect x="294" y="124" width="14" height="36" rx="3" fill="#f2b705"/><rect x="322" y="140" width="14" height="20" rx="3" fill="#d0342c"/><rect x="350" y="128" width="14" height="32" rx="3" fill="#2e7d4f"/></g>
         <circle cx="200" cy="70" r="16" fill="#f2b705" opacity=".9"/><path d="M216,70 v-34" stroke="#f2b705" stroke-width="5"/><path d="M216,36 q18,2 22,14" stroke="#f2b705" stroke-width="5" fill="none"/>`; break;
    case 'festival':
      v=`<circle cx="322" cy="80" r="30" fill="${p.sun}"/>
         <g fill="${p.h[0]}"><path d="M48,114 C66,96 92,88 124,90 C152,92 176,98 188,108 C158,101 126,99 98,102 C76,105 58,110 48,114 Z"/><path d="M84,166 L87,128 C84,124 82,118 82,111 L93,111 C93,118 91,124 87,128 L92,166 Z" fill="#171412"/></g>
         <g>${[ [60,60,'#d0342c'],[96,40,'#f2b705'],[140,66,'#2e7d4f'],[180,44,'#d0342c'],[230,60,'#f2b705'],[270,38,'#2e7d4f'],[310,58,'#d0342c'],[352,42,'#f2b705'],[372,70,'#2e7d4f'],[120,26,'#2e7d4f'],[210,28,'#d0342c'] ].map(c=>`<rect x="${c[0]}" y="${c[1]}" width="7" height="12" rx="2" fill="${c[2]}" transform="rotate(${(c[0]*13)%40-20} ${c[0]} ${c[1]})"/>`).join('')}</g>`; break;
  }
  return `<svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sk${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient></defs>
    <rect width="400" height="180" fill="url(#sk${seed})"/>
    <circle cx="330" cy="52" r="26" fill="${p.sun}" opacity=".9"/>
    <path d="M0,118 C80,96 150,110 220,100 C300,88 360,104 400,94 L400,180 L0,180 Z" fill="${p.h[0]}" opacity=".8"/>
    <path d="M0,140 C90,120 170,138 260,126 C330,117 370,130 400,124 L400,180 L0,180 Z" fill="${p.h[1]}"/>
    <path d="M0,160 C100,146 200,164 300,152 C350,147 380,156 400,150 L400,180 L0,180 Z" fill="${p.h[2]}"/>
    ${v}</svg>`;
}

