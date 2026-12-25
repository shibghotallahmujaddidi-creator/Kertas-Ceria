import json,base64,subprocess,re,sys
import os
from multiprocessing import Pool
DI=os.path.dirname(os.path.abspath(__file__))
FIX=dict(jeruk='dʒərˈuk',kue='kˈue',enam='ənˈam',empat='əmpˈat',keren='kərˈɛn',quran='kurˈan',puzzle='pˈazəl',tosca='tˈoska',oranye='orˈanjə',xilofon='silˈofon',lebih='ləbˈih',belah='bəlˈah',tempel='tˈɛmpɛl',depan='dəpˈan',masya='mˈaʃa',allah='alˈlah',belas='bəlˈas',sebelas='səbəlˈas',beri='bərˈi',besar='bəsˈar',dengan='dəŋˈan',horee='horˈe',jejak='dʒədʒˈak',kecil='kətʃˈil',merah='mˈerah',pink='pˈiŋk')
HF=dict(zip('abcdefghijklmnopqrstuvwxyz','a be ce de e ef ge ha i je ka el em en o pe ki er es te u fe we eks ye zet'.split()))
def fonem(k):
    from sint import V
    o=[]
    for w in k.replace('&','dan').split():
        w0=w.strip(',');w1=HF.get(w0,w0);o.append(FIX.get(w1) or ''.join(''.join(p) for p in V.phonemize(w1)))
        if w.endswith(','):o[-1]+=','
    q=k.split()[0] in('ada','mana','siapa','angka') and k.split()[:2] not in ([k.split()[0],x] for x in 'satu dua tiga empat lima enam tujuh'.split()) or k=='gambar apa ya'
    return ' '.join(o)+('?' if q else '!' if len(o)>1 else '.')
def satu(k):
    from sint import asli,anak
    import numpy as np
    x=asli('[['+fonem(k)+']]',1.15 if len(k)>3 else 1.3);x=anak(x,285,1.2,1.25)
    e=np.convolve(np.abs(x),np.ones(220)/220,'same');i=np.where(e>e.max()*.02)[0];x=x[max(0,i[0]-300):i[-1]+1300]
    n=len(x);x[-600:]*=np.linspace(1,0,600);r=np.sqrt(np.mean(x[np.abs(x)>.02*np.abs(x).max()]**2));x=np.tanh(x/r*.17*1.0)
    pcm=(np.clip(x,-1,1)*32000).astype('<i2').tobytes()
    m=subprocess.run('ffmpeg -v error -f s16le -ar 22050 -ac 1 -i - -c:a libmp3lame -b:a 32k -write_xing 0 -id3v2_version 0 -f mp3 -'.split(),input=pcm,capture_output=True).stdout
    return k,base64.b64encode(m).decode(),n/22050
if __name__=='__main__':
    K=json.load(open(DI+'/kalimat.json'))
    with Pool(2) as p: R=p.map(satu,K,chunksize=8)
    open(DI+'/../suara.js','w').write('/* Suara pemandu: kalimat -> rekaman MP3 base64. Dibuat oleh alat/buat.py */\nwindow.SUARA={\n'+',\n'.join(json.dumps(k,ensure_ascii=False)+':"'+b+'"' for k,b,_ in R)+'\n};\n')
    print(len(R),'detik',sum(r[2] for r in R),'paling pendek',sorted((round(r[2],2),r[0]) for r in R)[:6])
