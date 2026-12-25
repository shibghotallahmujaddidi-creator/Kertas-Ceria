# Butuh: pip install piper-tts pyworld numpy, ffmpeg, dan MODEL_SUARA=/jalur/id_ID-news_tts-medium.onnx
import os,numpy as np,pyworld as pw
from piper import PiperVoice,SynthesisConfig
M=os.environ['MODEL_SUARA']
V=PiperVoice.load(M,config_path=M+'.json');SR=22050
def asli(t,ls=1.12):
    return np.concatenate([c.audio_float_array for c in V.synthesize(t,SynthesisConfig(length_scale=ls,noise_scale=.5,noise_w_scale=.6))]).astype(float)
def anak(x,f0t=285,form=None,hidup=1.2):
    """ubah nada dasar dan resonansi (formant) menjadi setara anak 7-10 th"""
    f,t=pw.harvest(x,SR,f0_floor=60,f0_ceil=500);f=pw.stonemask(x,f,t,SR);sp=pw.cheaptrick(x,f,t,SR);ap=pw.d4c(x,f,t,SR)
    v=f>0;md=MED;g=np.where(v,np.exp(np.log(np.maximum(f,1)/md)*hidup)*f0t,0);g=np.where(v,np.clip(g,190,430),0)
    n=sp.shape[1];ix=np.arange(n)/form;lo=np.clip(ix.astype(int),0,n-2);w=np.clip(ix-lo,0,1)
    ln=np.log(sp);s2=np.exp(ln[:,lo]*(1-w)+ln[:,lo+1]*w);a2=ap[:,lo]*(1-w)+ap[:,lo+1]*w
    return pw.synthesize(g,s2.copy(order='C'),a2.copy(order='C'),SR)
_x=asli('Ayo tebalkan huruf A. Masya Allah, bagus! Cari semua kelinci, sampai jumpa lagi.')
_f,_=pw.harvest(_x,SR,f0_floor=60,f0_ceil=500);MED=float(np.median(_f[_f>0]))
