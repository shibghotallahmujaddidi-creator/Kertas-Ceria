// Menyusun semua kalimat yang bisa diucapkan aplikasi
const fs=require('fs'),vm=require('vm');const T=fs.readFileSync(__dirname+'/../src/art.js','utf8'),G=fs.readFileSync(__dirname+'/../src/games.js','utf8');
const amb=n=>{const m=G.match(new RegExp('^const '+n+'=','m'));let i=m.index,j=G.indexOf('\n',i);if(n==='GUNTING')j=G.indexOf('\n{n:\'Siput\'',i)+20;return G.slice(i,j)};
const w={};vm.runInNewContext(T+"\n"+['TOKOH','BANYAK','WARNAI','NOMOR','BD'].map(amb).join('\n')+"\nObject.assign(w,{nm,bil,HEWAN,BUAH,BENDA,SEMUA,KATA,TITIK,GAMBAR,C,TOKOH,BANYAK,WARNAI,NOMOR,BD})",{w});
const S=new Set(),t=x=>S.add(x.toLowerCase().replace(/[’']/g,'').replace(/-/g,' ').replace(/\s+/g,' ').trim());const{nm,bil}=w;
'Hebat|Masya Allah|bagus|Pintar sekali|Keren|Alhamdulillah|selesai|Wah|rapi sekali|Horee|Main hari ini sudah selesai|Halo|Ayo main|Waktunya istirahat|Sampai jumpa lagi|ya|Gambar apa saja yang kamu suka|Gambarmu indah|Ikuti garisnya|Sekarang beri warna|Sambungkan titik berurutan|mulai dari huruf A|mulai dari angka satu|Coba hitung lagi|Coba lagi|lihat panahnya|Angka berapa yang hilang|Mana yang lebih banyak|Mana yang lebih sedikit|Gunting mengikuti garis|Siputnya berputar|Tempel bentuk ke tempatnya|Cocokkan dengan bayangannya|Warnai sesuai angkanya|Gambar apa ya|Siapa yang paling depan|Siapa yang paling belakang'.split('|').forEach(t);
for(const h of 'abcdefghijklmnopqrstuvwxyz'){t(h);t('Ayo tebalkan huruf '+h)}
for(let i=0;i<=31;i++){t(bil(i));t('Ayo tebalkan angka '+bil(i));if(i&&i<=13)t('dan '+bil(i));if(i&&i<8){t('Ada '+bil(i));t('Itu nomor '+bil(i))}}
const semua=[...new Set([...w.SEMUA,...Object.values(w.KATA),...w.TITIK.map(x=>x.n),...w.GAMBAR.map(x=>x.n)])];semua.forEach(x=>t(nm(x)));
w.SEMUA.forEach(x=>{t('Itu '+nm(x));t('Cari semua '+nm(x));t(`Ikuti gambar ${nm(x)} sampai ke bintang`)});
w.HEWAN.forEach(x=>{t(nm(x)+' paling depan');t(nm(x)+' paling belakang')});w.BANYAK.forEach(x=>t('Ada berapa '+nm(x)));w.TOKOH.forEach(([a,b])=>t(`Antar ${nm(a)} ke ${nm(b)}`));
w.WARNAI.forEach(x=>{t(`Warnai ${nm(x)} sesukamu`);t('Susun puzzle '+nm(x))});w.GAMBAR.forEach(x=>t('Ayo menggambar '+x.n));
Object.keys(w.BD).forEach(x=>{t(x);t('Itu '+x);t('Cari '+x);t('Cari semua '+x)});Object.keys(w.C).forEach(x=>{t(x);t('warna '+x)});
[...G.matchAll(/^[a-z]+:\{nama:'([^']+)'/gm)].forEach(m=>t(m[1]));[...G.matchAll(/\{n:'([A-Z][^']+)'/g)].forEach(m=>t(m[1]));
fs.writeFileSync(process.argv[2]||__dirname+'/kalimat.json',JSON.stringify([...S].sort(),null,0));console.log(S.size);
