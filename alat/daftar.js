// Menyusun semua potongan kalimat yang bisa diucapkan aplikasi
const fs=require('fs'),vm=require('vm');const D0=fs.existsSync(__dirname+'/art.js')?__dirname:__dirname+'/../src',b=f=>fs.readFileSync(D0+'/'+f,'utf8'),T=b('art.js'),G=b('games.js'),G2=b('games2.js');
const amb=(s,n)=>{const i=s.search(new RegExp('^const '+n+'=','m'));return s.slice(i,s.indexOf('\n',i))};
const w={};vm.runInNewContext(T+"\n"+['TOKOH','BD'].map(n=>amb(G,n)).join('\n')+"\nObject.assign(w,{nm,bil,SEMUA,KATA,TITIK,GAMBAR,C,TOKOH,BD,JALUR,KATA2})",{w});
const S=new Map(),t=(x,jenis)=>{const k=x.toLowerCase().replace(/[’']/g,'').replace(/-/g,' ').replace(/\s+/g,' ').trim();if(!S.has(k))S.set(k,jenis)};const{nm,bil}=w;
`Hebat|Masya Allah|Bagus|Pintar sekali|Keren|Alhamdulillah|Selesai|Wah|Rapi sekali|Horee|Main hari ini sudah selesai|Halo|Ayo main|Waktunya istirahat|Sampai jumpa lagi, ya|Gambar apa saja yang kamu suka|Gambarmu indah|Ikuti garisnya|Sekarang beri warna|Sambungkan titik berurutan|Mulai dari huruf A|Coba hitung lagi|Coba lagi|Lihat panahnya|Gunting mengikuti garis|Siputnya berputar|Kertasnya berputar|Rumbainya bergoyang|Tempel bentuk ke tempatnya|Cocokkan dengan bayangannya|Warnai sesuai angkanya|Oles bagian yang putih|Tempel stikernya di mana saja|Lipat kertasnya|Ikuti jalannya|Isi angka yang hilang|Masukkan ke tempatnya|Coba tempat yang lain|Semuanya rapi|Sampai ke bintang`.split('|').forEach(x=>t(x,'seru'));
`Gambar apa ya|Angka berapa yang hilang|Mana yang lebih banyak|Mana yang lebih sedikit|Siapa yang paling depan|Siapa yang paling belakang|sama dengan berapa`.split('|').forEach(x=>t(x,'tanya'));
`Ayo tebalkan huruf|Ayo tebalkan angka|Mulai dari angka|Ikuti|Cari semua|Cari|Ada berapa|Ada|Itu|Itu nomor|Warnai|Susun puzzle|Ayo menggambar|Jangan sentuh|Coba warna|Susun kata|atau|dan|warna|ditambah|dikurangi`.split('|').forEach(x=>t(x,'awalan'));
`tahun|paling depan|paling belakang`.split('|').forEach(x=>t(x,'nama'));
for(let i=0;i<=70;i++)t(bil(i),'nama');for(const h of 'abcdefghijklmnopqrstuvwxyz')t(h,'huruf');
[...w.SEMUA,...Object.values(w.KATA),...w.TITIK.map(x=>x.n),...w.GAMBAR.map(x=>x.n)].forEach(x=>t(nm(x),'nama'));Object.keys(w.BD).forEach(x=>t(x,'nama'));Object.keys(w.C).forEach(x=>t(x,'nama'));
'hewan buah besar kecil langit laut kendaraan siang malam makanan mainan'.split(' ').forEach(x=>t(x,'nama'));
[...w.TOKOH,...w.JALUR.map(x=>[x[1],x[2]])].forEach(([a,c])=>t(`Antar ${nm(a)} ke ${nm(c)}`,'seru'));
w.KATA2.forEach(k=>k.slice(0,-1).filter(x=>x.length>1).forEach(x=>t(x,'suku')));'ma ti so de'.split(' ').forEach(x=>t(x,'suku'));
[...(G+G2).matchAll(/^[a-z]+:\{nama:'([^']+)'/gm)].forEach(m=>t(m[1],'nama'));[...G.matchAll(/\{n:'([A-Z][^']+)'/g)].forEach(m=>t(m[1],'nama'));
fs.writeFileSync(process.argv[2]||__dirname+'/kalimat.json',JSON.stringify([...S],null,0));console.log(S.size,'potongan',[...S.keys()].join(' ').length,'huruf');
