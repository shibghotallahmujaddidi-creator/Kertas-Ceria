/* ===== Inti: suara, simpanan, panggung ===== */
const $=(s,r)=>(r||document).querySelector(s),app=$('#app');
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const acak=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
const jar=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const ic=(n,x,y,s,kl)=>`<g class="ic ${kl||''}" transform="translate(${x-s/2} ${y-s/2}) scale(${s/200})">${ART[n]}</g>`;
const svgIc=(n,kl)=>`<svg viewBox="-6 -6 212 212" aria-hidden="true"><g class="ic ${kl||''}">${ART[n]}</g></svg>`;
const KUNCI='kertas-ceria-1';
let D={anak:[],aktif:0,suara:true,efek:true,batas:0,sandi:'',kunci:true,salah:0,tunggu:0};
try{const s=JSON.parse(localStorage.getItem(KUNCI));if(s&&Array.isArray(s.anak))D=Object.assign(D,s)}catch(e){}
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(D))}catch(e){}};
const A=()=>D.anak[D.aktif]||{nama:'',hewan:'kucing',umur:4,ok:{},hari:{}};
const DR=window.Droid;
/* Suara anak: rekaman pendek di suara.js, disambung per kalimat. Tanda | = sambung tanpa jeda */
const rapi=t=>t.toLowerCase().replace(/[’']/g,'').replace(/-/g,' ').replace(/\s+/g,' ').trim();
let AC,akhir='',giliran=0,bunyiKini=[];const simpanSuara=new Map(),hilang=new Set();
function ac(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}
function potong(t){const h=[],S0=window.SUARA||{};t.split(/([.!?|])/).forEach((k0,i,a)=>{if(i%2)return;const s=rapi(k0);if(!s)return;const jd=a[i+1]==='|'?.02:.24;if(S0[s])return h.push([s,jd]);const c=s.split(',').map(x=>x.trim()).filter(Boolean);c.forEach((x,j)=>{if(S0[x])h.push([x,j<c.length-1?.12:jd]);else{const w=x.split(' ');let p0=0;while(p0<w.length){let q=w.length;while(q>p0&&!S0[w.slice(p0,q).join(' ')])q--;if(q===p0){hilang.add(w[p0]+' ('+x+')');p0++}else{h.push([w.slice(p0,q).join(' '),q<w.length?.02:j<c.length-1?.12:jd]);p0=q}}}})});return h}
function muat(n){if(!simpanSuara.has(n)){const b=atob(window.SUARA[n]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);simpanSuara.set(n,new Promise((ok,no)=>ac().decodeAudioData(u.buffer,ok,no)));if(simpanSuara.size>120)simpanSuara.delete(simpanSuara.keys().next().value)}return simpanSuara.get(n)}
function diam(){giliran++;bunyiKini.forEach(x=>{try{x.stop()}catch(e){}});bunyiKini=[]}
function ucap(t,ingat){if(ingat)akhir=t;if(!D.suara)return;diam();if(!window.SUARA){tunda=t;return}
  const g=giliran,a=potong(t);if(!a.length)return;try{Promise.all(a.map(x=>muat(x[0]))).then(bf=>{if(g!==giliran)return;let w=ac().currentTime+.03;bf.forEach((q,i)=>{const o=AC.createBufferSource();o.buffer=q;o.connect(AC.destination);o.start(w);bunyiKini.push(o);w+=q.duration+a[i][1]})}).catch(()=>{})}catch(e){}}
let tunda=null;window.suaraSiap=()=>{if(tunda){const t=tunda;tunda=null;ucap(t)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)diam()});
function nada(f,t,d,tp,v){if(!D.efek)return;try{ac();
  const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+(t||0);o.type=tp||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v||.16,s+.015);g.gain.exponentialRampToValueAtTime(.001,s+(d||.2));o.connect(g).connect(AC.destination);o.start(s);o.stop(s+(d||.2)+.03)}catch(e){}}
const bunyi={ketuk:()=>nada(660,0,.12),benar:()=>{nada(660,0,.14);nada(990,.09,.22)},coba:()=>nada(240,0,.18,'triangle',.12),gunting:()=>nada(1500+rnd(500),0,.04,'square',.02),menang:()=>[523,659,784,1047,1319].forEach((f,i)=>nada(f,i*.1,.32,'triangle',.18))};
const PUJI=['Hebat!','Masya Allah, bagus!','Pintar sekali!','Keren!','Alhamdulillah, selesai!','Wah, rapi sekali!'];

/* ===== Panggung permainan ===== */
let S=null,waktu=[];
const nanti=(f,ms)=>{const t=setTimeout(f,ms);waktu.push(t);return t};
function bersih(){waktu.forEach(clearTimeout);waktu=[];if(S)S.mati=true;S=null}
let main=null; /* {g,l,rencana} */
function mulai(g,l,rencana){
  bersih();main={g,l,rencana:rencana||null};
  const G=GAME[g];
  app.className='main';app.style.setProperty('--t',C[G.w]);
  app.innerHTML=`<div class="alat"><button class="bt" id="balik" aria-label="Kembali">${IK.balik}</button><button class="bt" id="ulangi" aria-label="Ulangi">${IK.ulang}</button><button class="bt" id="dengar" aria-label="Dengarkan perintah">${IK.suara}</button></div>
  <div class="kata"><span class="maskot">${svgIc(A().hewan)}</span><p id="perintah"></p></div>
  <div class="arena" id="arena"></div><div class="palet" id="palet" hidden></div>`;
  $('#balik').onclick=()=>{bunyi.ketuk();pilih(g)};$('#ulangi').onclick=()=>{bunyi.ketuk();mulai(g,l,rencana)};$('#dengar').onclick=()=>{ucap(akhir)};
  if(G.palet)$('#palet').hidden=false;
  const ar=$('#arena'),q=ar.clientWidth/ar.clientHeight;
  let W=1000,H=1000;if(q<1)H=Math.min(1750,1000/q);else W=Math.min(1700,1000*q);
  W=Math.round(W);H=Math.round(H);
  ar.innerHTML=`<svg id="svg" viewBox="0 0 ${W} ${H}"></svg>`;
  const svg=$('#svg');
  S={svg,W,H,l,umur:A().umur,mati:false,on:{},tip:null,terakhir:Date.now()};
  const me=S,pt=ev=>{const m=svg.getScreenCTM();return[(ev.clientX-m.e)/m.a,(ev.clientY-m.f)/m.d]};
  let id=null;
  svg.onpointerdown=ev=>{if(id!==null&&ev.isPrimary===false)return;ev.preventDefault();id=ev.pointerId;try{svg.setPointerCapture(id)}catch(e){}me.terakhir=Date.now();sembunyiTip();me.on.turun&&me.on.turun(pt(ev),ev)};
  svg.onpointermove=ev=>{if(ev.pointerId!==id)return;me.terakhir=Date.now();const L=ev.getCoalescedEvents?ev.getCoalescedEvents():[];(L.length?L:[ev]).forEach(v=>me.on.gerak&&me.on.gerak(pt(v)))};
  const lepas=ev=>{if(ev.pointerId!==id)return;id=null;me.on.naik&&me.on.naik(pt(ev))};
  svg.onpointerup=lepas;svg.onpointercancel=lepas;
  G.jalan(l);
  const cek=()=>{if(me.mati||me.menang)return;if(me.tip&&Date.now()-me.terakhir>5000){me.terakhir=Date.now();tunjuk(me.tip())}nanti(cek,1000)};nanti(cek,1500);
}
function perintah(t,u){$('#perintah').textContent=t;ucap(u||t,true)}
const gambar=(h)=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=h;S.svg.appendChild(g);return g};
const jalur=a=>'M'+a.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');
let pUkur;
function contoh(d,s,ox,oy,jrk){pUkur=pUkur||document.createElementNS('http://www.w3.org/2000/svg','path');pUkur.setAttribute('d',d);const L=pUkur.getTotalLength(),n=Math.max(2,Math.ceil(L*s/(jrk||8))),r=[];for(let i=0;i<=n;i++){const q=pUkur.getPointAtLength(L*i/n);r.push([q.x*s+ox,q.y*s+oy])}return r}
/* tangan penunjuk saat anak diam */
let gTip=null;
function sembunyiTip(){if(gTip){gTip.remove();gTip=null}}
function tunjuk(a){sembunyiTip();if(!a||!a.length||!S)return;const me=S,g=gTip=gambar(IK.tangan);g.setAttribute('class','tip');let i=0,mul=0;const lama=a.length>1?1700:1300;
  const f=t=>{if(gTip!==g||me.mati)return;mul=mul||t;const u=Math.min(1,(t-mul)/lama),x=u*(a.length-1),j=Math.floor(x),q=a[j],r=a[Math.min(j+1,a.length-1)],w=x-j,s=a.length>1?1:1+.15*Math.sin(u*12);
    g.setAttribute('transform',`translate(${q[0]+(r[0]-q[0])*w} ${q[1]+(r[1]-q[1])*w}) scale(${s})`);if(u<1)requestAnimationFrame(f);else sembunyiTip()};requestAnimationFrame(f)}
function percik(x,y,n){if(!S||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const w=['merah','kuning','biru','pink','hijau','ungu'];const g=gambar(Array.from({length:n||10},(_,i)=>{const a=Math.random()*6.3,r=60+rnd(130);return`<rect class="pcr" x="${x-9}" y="${y-9}" width="18" height="18" rx="3" fill="${C[w[i%6]]}" style="--dx:${Math.cos(a)*r|0}px;--dy:${Math.sin(a)*r|0}px"/>`}).join(''));g.setAttribute('pointer-events','none');nanti(()=>g.remove(),900)}

/* Penelusur garis: dipakai huruf, angka, gunting, menggambar */
function telusur(o){
  let si=0,i=0,aktif=false,gp=null,gr=null;
  const g=gambar(''),tol=o.tol||(S.umur<=2?120:S.umur===3?95:S.umur===4?78:66);
  const siap=()=>{const a=o.garis[si];gp=document.createElementNS('http://www.w3.org/2000/svg','path');gp.setAttribute('class','jejak');gp.setAttribute('stroke',o.warna);gp.setAttribute('stroke-width',o.tebal);g.appendChild(gp);
    if(gr)gr.remove();gr=document.createElementNS('http://www.w3.org/2000/svg','g');gr.innerHTML=(o.panah===false?'':`<path class="putus" d="${jalur(a)}"/>${O(a[a.length-1][0],a[a.length-1][1],15,'merah')}`)+`<g class="pj">${o.pemain||`<circle r="30" fill="${C.kuning}" class="denyut"/><text y="12" class="ang" font-size="34">${si+1}</text>`}</g>`;S.svg.appendChild(gr);i=0;letak()};
  const letak=()=>{const a=o.garis[si],q=a[i],r=a[Math.min(i+2,a.length-1)],z=a[Math.max(0,i-2)],s=Math.atan2(r[1]-z[1],r[0]-z[0])*180/Math.PI;$('.pj',gr).setAttribute('transform',`translate(${q[0]} ${q[1]})`+(o.putar?` rotate(${s})`:''));gp.setAttribute('d',jalur(a.slice(0,i+1)))};
  const maju=q=>{const a=o.garis[si];let n=0;for(let u=0;u<30;u++){let b=-1,bd=1e9;for(let j=i+1;j<=Math.min(i+14,a.length-1);j++){const d=jar(q,a[j]);if(d<bd){bd=d;b=j}}if(b<0||bd>tol||(b<=i+1&&jar(q,a[i])<=bd))break;i=b;n++;if(o.bunyi&&i%6===0)bunyi.gunting()}
    if(n)letak();if(i>=a.length-4||(a.length<8&&aktif)){i=a.length-1;letak();aktif=false;selesai()}};
  const selesai=()=>{const s=si;bunyi.benar();percik(...o.garis[s][o.garis[s].length-1],6);si++;o.tiap&&o.tiap(s,gp);if(si<o.garis.length)siap();else{gr.remove();S.on={};S.tip=null;o.usai(g)}};
  S.on={turun:q=>{if(jar(q,o.garis[si][i])<tol*1.7){aktif=true;maju(q)}},gerak:q=>{if(aktif)maju(q);else if(jar(q,o.garis[si][i])<tol*.7)aktif=true},naik:()=>{aktif=false}};
  S.tip=()=>{const a=o.garis[si].slice(i,i+60);return a.filter((_,j)=>j%4===0||j===a.length-1)};
  siap();return g}

/* Seret potongan ke tempatnya */
function seret(bh,o){let x=null,dx,dy;
  const pas=(b,q)=>b.g.setAttribute('transform',`translate(${q[0]} ${q[1]})`);
  bh.forEach(b=>{b.q=b.asal.slice();pas(b,b.q)});
  S.on={turun:q=>{let m=null,md=o.raih||120;bh.forEach(b=>{if(b.jadi)return;const d=jar(q,b.q);if(d<md){md=d;m=b}});if(m){x=m;dx=m.q[0]-q[0];dy=m.q[1]-q[1];S.svg.appendChild(m.g);bunyi.ketuk();o.ambil&&o.ambil(m)}},
    gerak:q=>{if(x){x.q=[q[0]+dx,q[1]+dy];pas(x,x.q)}},
    naik:()=>{if(!x)return;const b=x;x=null;const t=o.tuju(b,b.q);if(t){b.q=t.slice();pas(b,t);b.jadi=true;bunyi.benar();percik(t[0],t[1],6);o.pas&&o.pas(b);if(bh.every(y=>y.jadi||y.kecoh)){S.on={};S.tip=null;nanti(o.usai,500)}}else{b.q=b.asal.slice();b.g.classList.add('pulang');pas(b,b.q);nanti(()=>b.g.classList.remove('pulang'),300)}}};
  S.tip=()=>{const b=bh.find(y=>!y.jadi&&!y.kecoh);return b?[b.asal,b.contoh||b.target]:null}}

function menang(teks){if(!S||S.menang)return;S.menang=true;S.on={};S.tip=null;sembunyiTip();
  const a=A(),kk=main.g+':'+main.l,stLama=stiker();const baru=!a.ok[kk];a.ok[kk]=(a.ok[kk]||0)+1;const t=tgl();a.hari=a.hari||{};a.hari[t]=(a.hari[t]||0)+1;simpan();
  const dapat=stiker()>stLama?STIKER[stiker()-1]:null;
  bunyi.menang();for(let i=0;i<4;i++)nanti(()=>percik(S?S.W*(.2+.2*i):0,S?S.H*.4:0,12),i*160);
  const puji=pick(PUJI);nanti(()=>ucap((teks?teks+'. ':'')+puji),350);
  nanti(()=>{const v=document.createElement('div');v.className='menang';
    v.innerHTML=`<div class="kartu">${dapat?`<p class="kecil">Stiker baru!</p><div class="bes lem">${svgIc(dapat)}</div>`:`<div class="bes">${svgIc('bintang')}</div>`}<h2>${esc(puji)}</h2><div class="dua"><button class="bt" id="lagi" aria-label="Main lagi">${IK.ulang}</button><button class="lanjut" id="lanjut" aria-label="Lanjut">${IK.lanjut}</button></div></div>`;
    app.appendChild(v);const{g,l,rencana}=main;
    $('#lagi').onclick=()=>{bunyi.ketuk();mulai(g,l,rencana)};
    $('#lanjut').onclick=()=>{bunyi.ketuk();if(habis())return;if(rencana){const r=rencana.slice(1);r.length?mulai(r[0][0],r[0][1],r):(ucap('Horee! Main hari ini sudah selesai!'),rumah());return}const L=level(g),i=L.indexOf(l);i>=0&&i+1<L.length?mulai(g,L[i+1]):pilih(g)}},teks?2300:1500)}

/* ===== Layar ===== */
const IK={
balik:'<svg viewBox="0 0 24 24"><path d="M14 5L7 12L14 19"/></svg>',lanjut:'<svg viewBox="0 0 24 24"><path d="M4 12H19M13 5L20 12L13 19"/></svg>',
ulang:'<svg viewBox="0 0 24 24"><path d="M19 12A7 7 0 1 1 16.5 6.6M17 2.8V7H12.8"/></svg>',
suara:'<svg viewBox="0 0 24 24"><path d="M4 9.5V14.5H8L13 19V5L8 9.5ZM16.5 9Q18.5 12 16.5 15M19 6.5Q22.5 12 19 17.5"/></svg>',
ortu:'<svg viewBox="0 0 24 24"><path d="M7 11V8A5 5 0 0 1 17 8V11M5 11H19V20H5ZM12 14.5V16.5"/></svg>',
buku:'<svg viewBox="0 0 24 24"><path d="M4 5Q8 3.5 12 6Q16 3.5 20 5V19Q16 17.5 12 20Q8 17.5 4 19ZM12 6V20"/></svg>',
tangan:`<g pointer-events="none"><path d="M0 0C10 -6 20 0 22 12L30 52C38 44 48 46 52 54C60 48 70 52 72 60C82 56 90 62 92 72L98 112C100 142 82 164 52 166C28 168 14 152 4 132L-22 92C-28 80 -14 70 -4 80L10 94L-8 14C-9 6 -6 2 0 0Z" fill="#fff" stroke="${C.hitam}" stroke-width="7" stroke-linejoin="round"/></g>`};
const STIKER=acakTetap(SEMUA1).concat(HEWAN2,BUAH2,BENDA2);
function acakTetap(a){a=a.slice();let s=7;for(let i=a.length-1;i>0;i--){s=(s*131+17)%9973;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const jmlOk=()=>Object.keys(A().ok).length,stiker=()=>Math.min(STIKER.length,Math.floor(jmlOk()/3));
const tgl=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let layar='anak';
function siapa(){bersih();main=null;layar='anak';app.className='siapa';
  app.innerHTML=`<h1>Siapa yang main?</h1><div class="anak">${D.anak.map((a,i)=>`<button data-i="${i}"><span>${svgIc(a.hewan)}</span><b>${esc(a.nama||nm(a.hewan))}</b><small>${a.umur} tahun</small></button>`).join('')}${D.anak.length<6?`<button data-i="baru" class="tambah"><span><svg viewBox="0 0 24 24"><path d="M12 5V19M5 12H19"/></svg></span><b>Tambah anak</b></button>`:''}</div>${DR?`<button class="polos pintu" id="pintu">Orang tua: keluar</button>`:''}`;if(DR)$('#pintu').onclick=mintaKeluar;
  app.querySelectorAll('.anak button').forEach(x=>x.onclick=()=>{bunyi.ketuk();if(x.dataset.i==='baru')return D.anak.length?gerbang(()=>formAnak(-1)):formAnak(-1);D.aktif=+x.dataset.i;tab=0;simpan();ucap('Halo! Ayo main!');rumah()})}
function formAnak(i){const a=i<0?{nama:'',hewan:'kucing',umur:4,ok:{},hari:{}}:D.anak[i];let h=a.hewan,u=a.umur;layar='form';app.className='form';
  app.innerHTML=`<h1>${i<0?'Kenalan dulu':'Ubah data anak'}</h1><label for="nama">Nama panggilan</label><input id="nama" maxlength="14" autocomplete="off" value="${esc(a.nama)}"><p>Umur</p><div class="umur">${[2,3,4,5].map(n=>`<button data-u="${n}">${n}</button>`).join('')}</div><p>Pilih teman bermain</p><div class="teman">${HEWAN.map(n=>`<button data-h="${n}" aria-label="${nm(n)}">${svgIc(n)}</button>`).join('')}</div><button class="besar" id="jadi">Mulai bermain</button>`;
  const seg=()=>{app.querySelectorAll('[data-u]').forEach(x=>x.classList.toggle('on',+x.dataset.u===u));app.querySelectorAll('[data-h]').forEach(x=>x.classList.toggle('on',x.dataset.h===h))};seg();
  app.querySelectorAll('[data-u]').forEach(x=>x.onclick=()=>{u=+x.dataset.u;bunyi.ketuk();seg()});app.querySelectorAll('[data-h]').forEach(x=>x.onclick=()=>{h=x.dataset.h;bunyi.ketuk();ucap(nm(h));seg()});
  $('#jadi').onclick=()=>{a.nama=$('#nama').value.trim();a.hewan=h;a.umur=u;tab=0;if(i<0){D.anak.push(a);D.aktif=D.anak.length-1}simpan();bunyi.benar();ucap('Halo! Ayo main!');rumah()}}
let tab=0;const jenjang=()=>tab||A().umur,level=g=>JENJANG[jenjang()][g]||rg(0,GAME[g].n-1);
function rencanaHari(){const a=A(),J=JENJANG[a.umur];tab=a.umur;return acak(Object.keys(J)).slice(0,3).map(g=>{const b=J[g].filter(l=>!a.ok[g+':'+l]);return[g,b.length?b[0]:pick(J[g])]})}
function rumah(){bersih();main=null;layar='rumah';const a=A();app.className='rumah';
  app.innerHTML=`<header><button class="saya" id="ganti" aria-label="Ganti anak">${svgIc(a.hewan)}<b>${esc(a.nama||nm(a.hewan))}</b></button><button class="bt lb" id="stk">${IK.buku}<b>${stiker()}</b></button><button class="bt" id="ortu" aria-label="Orang tua">${IK.ortu}</button></header>
  <button class="hariini" id="hari"><span class="tiga">${svgIc('roket')}</span><span><b>Main hari ini</b><small>3 permainan pilihan untuk umur ${a.umur}</small></span><i>${IK.lanjut}</i></button>
  <nav class="tab" aria-label="Jenjang umur">${[2,3,4,5].map(u=>`<button data-tab="${u}" class="${u===jenjang()?'on':''}">${u}<small> tahun</small></button>`).join('')}</nav>
  <div class="petak">${KELOMPOK.map(([t,w,gs0])=>[t,w,gs0.filter(g=>JENJANG[jenjang()][g])]).filter(x=>x[2].length).map(([t,w,gs],i,sm)=>{const n=gs.length,lw=sm.filter(x=>x[2].length===3-n),sj=sm.filter(x=>x[2].length===n),w0=n<3&&sj.findIndex(x=>x[0]===t)>=lw.length;return[t,w,gs,w0]}).map(([t,w,gs,w0])=>`<section class="k${gs.length>2?3:gs.length}${w0?' w':''}" style="--t:${C[w]}"><h2>${t}</h2><div>${gs.map(g=>{const G=GAME[g],Lv=level(g);let n=0;Lv.forEach(l=>{if(a.ok[g+':'+l])n++});return`<button data-g="${g}"><svg viewBox="0 0 200 200" aria-hidden="true">${G.ikon}</svg><b>${G.nama}</b><u><i style="width:${n/Lv.length*100}%"></i></u></button>`}).join('')}</div></section>`).join('')}</div>`;
  app.querySelectorAll('[data-tab]').forEach(x=>x.onclick=()=>{tab=+x.dataset.tab;bunyi.ketuk();const y=scrollY;rumah();scrollTo(0,y);ucap(bil(tab)+'|tahun')});$('#ganti').onclick=()=>{bunyi.ketuk();siapa()};$('#stk').onclick=()=>{bunyi.ketuk();album()};$('#ortu').onclick=()=>gerbang(ortu);
  $('#hari').onclick=()=>{bunyi.ketuk();if(habis())return;const r=rencanaHari();mulai(r[0][0],r[0][1],r)};
  app.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{bunyi.ketuk();ucap(GAME[x.dataset.g].nama);pilih(x.dataset.g)})}
function pilih(g){bersih();main=null;layar='pilih';const G=GAME[g],a=A();const Lv=level(g),next=Lv.find(l=>!a.ok[g+':'+l]);
  app.className='pilih';app.style.setProperty('--t',C[G.w]);
  app.innerHTML=`<header><button class="bt" id="balik" aria-label="Kembali">${IK.balik}</button><h1>${G.nama} <small>${jenjang()} tahun</small></h1></header><div class="ubin">${Lv.map((l,no)=>`<button data-l="${l}" class="${a.ok[g+':'+l]?'ok':''} ${l===next?'next':''}" aria-label="Permainan ${no+1}">${G.muka?G.muka(l):`<b>${no+1}</b>`}${a.ok[g+':'+l]?`<em>${svgIc('bintang')}</em>`:''}</button>`).join('')}</div>`;
  $('#balik').onclick=()=>{bunyi.ketuk();rumah()};app.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>{bunyi.ketuk();if(!habis())mulai(g,+x.dataset.l)});
  const n=$('.next');n&&n.scrollIntoView({block:'center'})}
function album(){bersih();layar='album';app.className='album';const n=stiker(),s=jmlOk()%3;
  app.innerHTML=`<header><button class="bt" id="balik" aria-label="Kembali">${IK.balik}</button><h1>Buku stiker</h1></header><p class="sisa">${n<STIKER.length?`Selesaikan ${3-s} permainan baru lagi untuk stiker berikutnya`:'Semua stiker sudah terkumpul!'}</p><div class="tempelan">${STIKER.map((x,i)=>i<n?`<button data-n="${x}" aria-label="${nm(x)}">${svgIc(x)}</button>`:`<span>${svgIc(x,'bayang')}</span>`).join('')}</div>`;
  $('#balik').onclick=()=>{bunyi.ketuk();rumah()};app.querySelectorAll('[data-n]').forEach(x=>x.onclick=()=>{bunyi.ketuk();ucap(nm(x.dataset.n))})}
/* ===== Kata sandi orang tua ===== */
const acakSandi=t=>{let a=0xdeadbeef,b=0x41c6ce57;for(const c of 'kertas'+t){a=Math.imul(a^c.charCodeAt(0),2654435761);b=Math.imul(b^c.charCodeAt(0),1597334677)}return(a>>>0).toString(36)+(b>>>0).toString(36)};
const mudah=t=>/^(\d)\1+$/.test(t)||'01234567890'.includes(t)||'09876543210'.includes(t);
function papan(o){let t='';const v=document.createElement('div');v.className='menang sandi'+(o.wajib?' wajib':'');
  v.innerHTML=`<div class="kartu"><h2>${o.judul}</h2><p class="kecil" id="pesan" role="status">${o.pesan||''}</p><div class="titik2" id="titik2"></div><div class="tombol">${[1,2,3,4,5,6,7,8,9,'hapus',0,'ok'].map(n=>`<button data-k="${n}" ${n==='hapus'?'aria-label="Hapus"':''}>${n==='hapus'?IK.balik:n==='ok'?'OK':n}</button>`).join('')}</div>${o.wajib?'':'<button class="polos">Batal</button>'}</div>`;
  app.appendChild(v);const tp=()=>{$('#titik2',v).innerHTML=Array.from({length:Math.max(4,t.length)},(_,i)=>`<i class="${i<t.length?'isi':''}"></i>`).join('')},ps=x=>{$('#pesan',v).textContent=x;t='';tp();bunyi.coba()};tp();
  v.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{const n=x.dataset.k;if(n==='hapus')t=t.slice(0,-1);else if(n==='ok'){o.ok(t,ps,()=>v.remove());return}else if(t.length<8)t+=n;tp()});const b=$('.polos',v);if(b)b.onclick=()=>v.remove()}
function sandiBaru(lalu,wajib){let p1='';papan({wajib,judul:'Buat kata sandi orang tua',pesan:'4 sampai 8 angka. Jangan sampai anak melihatnya.',ok(t,ps,tutup){
  if(!p1){if(t.length<4)return ps('Minimal 4 angka.');if(mudah(t))return ps('Terlalu mudah ditebak. Hindari 1234 atau angka kembar.');p1=t;ps('Ketik sekali lagi untuk memastikan.');return}
  if(t!==p1){p1='';return ps('Tidak sama. Buat ulang dari awal.')}D.sandi=acakSandi(t);D.salah=0;simpan();bunyi.benar();tutup();lalu()}})}
function gerbang(lalu){if($('.sandi'))return;if(!D.sandi)return sandiBaru(lalu);papan({judul:'Khusus orang tua',pesan:'Masukkan kata sandi',ok(t,ps,tutup){const s=Math.ceil((D.tunggu-Date.now())/1000);
  if(s>0&&s<=60)return ps(`Terlalu banyak salah. Tunggu ${s} detik.`);if(acakSandi(t)===D.sandi){D.salah=0;simpan();tutup();lalu();return}D.salah++;if(D.salah>=5){D.salah=0;D.tunggu=Date.now()+60000;simpan();return ps('Terlalu banyak salah. Tunggu 60 detik.')}simpan();ps('Kata sandi salah.')}})}
/* ===== Kunci layar (hanya di APK) ===== */
let bebas=false,mintaKunci=0;
const mauKunci=()=>DR&&D.kunci&&D.sandi&&!bebas;
function kunciLayar(){mintaKunci=Date.now();try{DR.kunci()}catch(e){}}
function jaga(){let v=$('#gembok');let ok=true;if(mauKunci()&&!document.hidden){try{ok=DR.terkunci()}catch(e){}}
  if(ok){if(v)v.remove();return}if(Date.now()-mintaKunci>8000)kunciLayar();if(v)return;
  v=document.createElement('div');v.id='gembok';v.innerHTML=`<div class="bes">${IK.ortu}</div><h1>Layar belum terkunci</h1><p>Tekan setuju pada kotak dari Android supaya permainan bisa dimulai.</p><button class="besar">Kunci layar</button><button class="polos">Orang tua: main tanpa kunci</button>`;document.body.appendChild(v);
  $('.besar',v).onclick=kunciLayar;$('.polos',v).onclick=()=>gerbang(()=>{bebas=true;jaga()})}
if(DR)setInterval(jaga,1000);
function keluarApp(){bebas=true;diam();try{DR.keluar()}catch(e){}}
function ortu(){bersih();layar='ortu';app.className='ortu';const a=A(),t=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const z=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');t.push([['Min','Sen','Sel','Rab','Kam','Jum','Sab'][d.getDay()],(a.hari||{})[z]||0])}const mx=Math.max(5,...t.map(q=>q[1]));
  app.innerHTML=`<header><button class="bt" id="balik" aria-label="Kembali">${IK.balik}</button><h1>Untuk orang tua</h1></header>
  <section><h2>Permainan selesai 7 hari terakhir: ${esc(a.nama||nm(a.hewan))}</h2><div class="batang">${t.map(q=>`<div><b>${q[1]||''}</b><i style="height:${q[1]/mx*100}%"></i><span>${q[0]}</span></div>`).join('')}</div></section>
  <section><h2>Kemajuan per jenjang umur</h2>${[2,3,4,5].map(u=>{let n=0,k=0;for(const g in JENJANG[u])JENJANG[u][g].forEach(l=>{k++;if(a.ok[g+':'+l])n++});return`<div class="maju"><span>${u} tahun</span><u><i style="width:${n/k*100}%;background:${C.merah}"></i></u><b>${n}/${k}</b></div>`}).join('')}<h2 style="margin-top:14px">Kemajuan keterampilan</h2>${Object.entries(GAME).map(([g,G])=>{let n=0;for(let l=0;l<G.n;l++)if(a.ok[g+':'+l])n++;return`<div class="maju"><span>${G.nama}<small>${G.latih}</small></span><u><i style="width:${n/G.n*100}%;background:${C[G.w]}"></i></u><b>${n}/${G.n}</b></div>`}).join('')}</section>
  <section><h2>Batas waktu sekali main</h2><div class="opsi">${[0,10,15,20,30].map(n=>`<button data-b="${n}" class="${D.batas===n?'on':''}">${n?n+' menit':'Bebas'}</button>`).join('')}</div>
  <h2>Suara</h2><div class="opsi"><button data-s="suara" class="${D.suara?'on':''}">Suara pemandu</button><button data-s="efek" class="${D.efek?'on':''}">Efek bunyi</button></div></section>
  <section><h2>Kunci anak</h2>${DR?`<div class="opsi"><button data-s="kunci" class="${D.kunci?'on':''}">Kunci layar</button><button id="setelan">Buka setelan Android</button><button id="keluar" class="awas">Keluar dari aplikasi</button></div><p>Selama terkunci, tombol Beranda, aplikasi terkini, dan notifikasi tidak berfungsi. Supaya kuncian tidak bisa dilepas dengan menahan tombol, buka Setelan Android, cari “Sematkan aplikasi” atau “Penyematan layar”, lalu aktifkan “Minta PIN sebelum melepas sematan”. Pakai PIN HP yang tidak diketahui anak.</p>`:'<p>Kunci layar hanya bekerja di aplikasi Android (APK). Di browser, kata sandi hanya melindungi halaman orang tua.</p>'}<div class="opsi"><button id="gantisandi">Ganti kata sandi</button></div></section>
  <section><h2>Data anak</h2><div class="opsi"><button id="ubah">Ubah nama, umur, teman</button><button id="nol">Ulang dari awal</button>${D.anak.length>1?'<button id="hapus">Hapus anak ini</button>':''}</div><p>Umur menentukan jenjang yang dibuka pertama, pilihan “Main hari ini”, tingkat kesulitan, dan seberapa longgar garis yang diterima. Untuk umur 2 dan 3 tahun, dampingi anak dan batasi sesi 10 sampai 15 menit. Semua data tersimpan di perangkat ini saja.</p></section>`;
  $('#balik').onclick=()=>rumah();app.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{D.batas=+x.dataset.b;pakai=0;simpan();ortu()});app.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{D[x.dataset.s]=!D[x.dataset.s];simpan();ortu()});
  $('#ubah').onclick=()=>formAnak(D.aktif);const yakin=(b,t,f)=>{b.onclick=()=>{if(b.dataset.y)f();else{b.dataset.y=1;b.textContent=t;b.classList.add('awas')}}};
  yakin($('#nol'),'Yakin? Tekan lagi untuk menghapus kemajuan',()=>{a.ok={};a.hari={};simpan();ortu()});if($('#hapus'))yakin($('#hapus'),'Yakin? Tekan lagi untuk menghapus anak',()=>{D.anak.splice(D.aktif,1);D.aktif=0;simpan();siapa()});
$('#gantisandi').onclick=()=>sandiBaru(ortu);if(DR){$('#keluar').onclick=keluarApp;$('#setelan').onclick=()=>{mintaKunci=Date.now();try{DR.setelan()}catch(e){}};app.querySelector('[data-s=kunci]').addEventListener('click',()=>{bebas=false;if(!D.kunci)try{DR.lepas()}catch(e){}})}}
let pakai=0;setInterval(()=>{if(main&&!document.hidden)pakai++},1000);
function habis(){if(!D.batas||pakai<D.batas*60)return false;bersih();main=null;layar='tidur';app.className='tidur';
  app.innerHTML=`<div class="bes">${svgIc(A().hewan)}</div><h1>Waktunya istirahat</h1><p>Mainnya sudah cukup. Sampai jumpa lagi, ya!</p><button class="polos" id="buka">Orang tua: main lagi</button>`;ucap('Waktunya istirahat. Sampai jumpa lagi, ya!');$('#buka').onclick=()=>gerbang(()=>{pakai=0;rumah()});return true}
/* tombol Kembali Android: true = sudah ditangani */
const mintaKeluar=()=>{if(DR)gerbang(keluarApp)};
window.kembali=()=>{const w=$('.sandi');if(w){if(!w.classList.contains('wajib'))w.remove();return true}if($('#gembok')||layar==='tidur')return true;const v=$('.menang');if(main){pilih(main.g);return true}if(v){v.remove();return true}if(['pilih','album','ortu'].includes(layar)){rumah();return true}if(layar==='rumah'||(layar==='form'&&D.anak.length)){siapa();return true}mintaKeluar();return true};
let ukur;addEventListener('resize',()=>{clearTimeout(ukur);const q=innerWidth>innerHeight;ukur=setTimeout(()=>{if(main&&S&&!S.menang&&q!==putarLalu)mulai(main.g,main.l,main.rencana);putarLalu=q},250)});let putarLalu=innerWidth>innerHeight;
document.addEventListener('contextmenu',e=>e.preventDefault());
