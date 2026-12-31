# Merakit src/ menjadi index.html. Jalankan: python3 alat/build.py
import base64,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
r=lambda f:open('src/'+f,encoding='utf8').read()
f=lambda w:base64.b64encode(open(f'font/baloo-2-latin-{w}-normal.woff2','rb').read()).decode()
css=r('style.css').replace('F700',f(700)).replace('F800',f(800))
h=f'''<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><title>Kertas Ceria</title>
<meta name="claude:search" content="Aplikasi permainan belajar berbahasa Indonesia untuk anak 2 sampai 5 tahun, disusun per jenjang umur: mengoles warna, melipat, menempel stiker, mengikuti garis, labirin, menulis huruf dan angka, titik ke titik, menggunting, menempel, mewarnai, berhitung, menyusun kata, tambah kurang, dan mencari gambar yang sama. Bergaya guntingan kertas berwarna cerah, dengan suara pemandu, buku stiker, dan halaman orang tua.">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><meta name="theme-color" content="#ffc928">
<style>{css}</style></head><body><main id="app"></main>
<script>{{
{r('art.js')}
{r('core.js')}
{r('games.js')}
{r('games2.js')}
window.__uji={{GAME,mulai,get S(){{return S}},D,JENJANG,rumah,pilih,ortu,album,siapa,potong,hilang,ucap,jaga,get main(){{return main}}}};
}}</script><script src="suara.js" async onload="suaraSiap()"></script></body></html>'''
open('index.html','w',encoding='utf8').write(h);print(len(h))
