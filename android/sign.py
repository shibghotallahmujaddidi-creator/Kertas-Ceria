import zipfile,struct,hashlib,datetime,os,zlib
from cryptography import x509
from cryptography.x509.oid import NameOID
from cryptography.hazmat.primitives import hashes,serialization as se
from cryptography.hazmat.primitives.asymmetric import rsa,padding
K='kunci.pem';CR='sertifikat.pem'
if not os.path.exists(K):
    k=rsa.generate_private_key(public_exponent=65537,key_size=2048);n=x509.Name([x509.NameAttribute(NameOID.COMMON_NAME,'Kertas Ceria')]);t=datetime.datetime(2026,1,1)
    c=x509.CertificateBuilder().subject_name(n).issuer_name(n).public_key(k.public_key()).serial_number(x509.random_serial_number()).not_valid_before(t).not_valid_after(t+datetime.timedelta(days=11000)).sign(k,hashes.SHA256())
    open(K,'wb').write(k.private_bytes(se.Encoding.PEM,se.PrivateFormat.PKCS8,se.NoEncryption()));open(CR,'wb').write(c.public_bytes(se.Encoding.PEM))
k=se.load_pem_private_key(open(K,'rb').read(),None);c=x509.load_pem_x509_certificate(open(CR,'rb').read())
src=zipfile.ZipFile('out/base.apk');fs=[(i.filename,src.read(i)) for i in src.infolist()]+[('classes.dex',open('out/classes.dex','rb').read()),('assets/index.html',open('../index.html','rb').read()),('assets/suara.js',open('../suara.js','rb').read())]
out=b'';cd=b''
for n,d in fs:
    st=n=='resources.arsc' or n.endswith('.png');z=d if st else (lambda o:o.compress(d)+o.flush())(zlib.compressobj(9,8,-15));nb=n.encode();crc=zlib.crc32(d);m=0 if st else 8
    pad=(-(len(out)+30+len(nb)))%4 if st else 0
    off=len(out);h=struct.pack('<HHHHHIIIHH',20,0,m,0,0x5a21,crc,len(z),len(d),len(nb),pad)
    out+=b'PK\3\4'+h+nb+b'\0'*pad+z
    cd+=b'PK\1\2'+struct.pack('<H',20)+struct.pack('<HHHHHIIIHH',20,0,m,0,0x5a21,crc,len(z),len(d),len(nb),0)+struct.pack('<HHHII',0,0,0,0,off)+nb
eocd=lambda o:b'PK\5\6'+struct.pack('<HHHHIIH',0,0,len(fs),len(fs),len(cd),o,0)
L=lambda b:struct.pack('<I',len(b))+b
ch=[]
for s in (out,cd,eocd(len(out))):
    for i in range(0,len(s),1<<20):
        q=s[i:i+(1<<20)];ch.append(hashlib.sha256(b'\xa5'+struct.pack('<I',len(q))+q).digest())
dg=hashlib.sha256(b'\x5a'+struct.pack('<I',len(ch))+b''.join(ch)).digest();ALG=struct.pack('<I',0x0103)
sd=L(L(ALG+L(dg)))+L(L(c.public_bytes(se.Encoding.DER)))+L(b'')
sg=k.sign(sd,padding.PKCS1v15(),hashes.SHA256());pub=k.public_key().public_bytes(se.Encoding.DER,se.PublicFormat.SubjectPublicKeyInfo)
v2=L(L(L(sd)+L(L(ALG+L(sg)))+L(pub)))
pr=struct.pack('<QI',len(v2)+4,0x7109871a)+v2;sz=len(pr)+24
bl=struct.pack('<Q',sz)+pr+struct.pack('<Q',sz)+b'APK Sig Block 42'
open('KertasCeria.apk','wb').write(out+bl+cd+eocd(len(out)+len(bl)));print(os.path.getsize('KertasCeria.apk'))
