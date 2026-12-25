# Verifikasi penuh APK Signature Scheme v2 dari berkas jadi: tanda tangan, kunci, dan hash isi
import struct,hashlib
from cryptography import x509
from cryptography.hazmat.primitives.serialization import load_der_public_key,Encoding,PublicFormat
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives import hashes
b=open('KertasCeria.apk','rb').read()
u=lambda x,o:struct.unpack_from('<I',x,o)[0]
def pecah(x):
    r=[];o=0
    while o<len(x): n=u(x,o);r.append(x[o+4:o+4+n]);assert len(r[-1])==n;o+=4+n
    return r
e=b.rfind(b'PK\5\6');cd=u(b,e+16);assert b[cd:cd+4]==b'PK\1\2' and cd+u(b,e+12)==e
assert b[cd-16:cd]==b'APK Sig Block 42'
sz=struct.unpack_from('<Q',b,cd-24)[0];st=cd-sz-8;assert struct.unpack_from('<Q',b,st)[0]==sz
ln,idn=struct.unpack_from('<QI',b,st+8);assert idn==0x7109871a and ln+8==sz-24
val=b[st+20:st+16+ln]
signer,=pecah(pecah(val)[0]);sd,sigs,pub=pecah(signer)
sig=pecah(sigs)[0];assert u(sig,0)==0x0103
load_der_public_key(pub).verify(pecah(sig[4:])[0],sd,padding.PKCS1v15(),hashes.SHA256())
dg,certs,_=pecah(sd);d0=pecah(dg)[0];assert u(d0,0)==0x0103
cert=x509.load_der_x509_certificate(pecah(certs)[0]);assert cert.public_key().public_bytes(Encoding.DER,PublicFormat.SubjectPublicKeyInfo)==pub
eo=b[e:e+16]+struct.pack('<I',st)+b[e+20:]
h=[hashlib.sha256(b'\xa5'+struct.pack('<I',len(q))+q).digest() for s in (b[:st],b[cd:e],eo) for i in range(0,len(s),1<<20) for q in [s[i:i+(1<<20)]]]
assert hashlib.sha256(b'\x5a'+struct.pack('<I',len(h))+b''.join(h)).digest()==pecah(d0[4:])[0]
print('SAH: tanda tangan, sertifikat, dan hash isi cocok')
import zipfile
z=zipfile.ZipFile('KertasCeria.apk');assert z.testzip() is None
for i in z.infolist():
    if i.compress_type==0:
        n,x=struct.unpack('<HH',b[i.header_offset+26:i.header_offset+30]);assert (i.header_offset+30+n+x)%4==0
assert z.read('assets/index.html')==open('../index.html','rb').read()
assert z.read('assets/suara.js')==open('../suara.js','rb').read()
print('zip utuh, selaras, isi = index.html terbaru',[i.filename for i in z.infolist()])
