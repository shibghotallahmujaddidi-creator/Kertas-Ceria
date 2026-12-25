#!/bin/bash
# Merakit KertasCeria.apk. Atur: APKTOOL=apktool.jar (2.4.1), AAPT2=aapt2, FRAMEWORK=android.jar
# sign.py membuat kunci.pem dan sertifikat.pem bila belum ada. SIMPAN keduanya, JANGAN diunggah.
set -e; cd "$(dirname "$0")"; mkdir -p out
python3 ../alat/build.py
"$AAPT2" compile --dir res -o out/res.zip
"$AAPT2" link -o out/base.apk -I "$FRAMEWORK" --manifest AndroidManifest.xml out/res.zip
rm -rf d; mkdir d; cp -r smali AndroidManifest.xml d/
printf "!!brut.androlib.meta.MetaInfo\napkFileName: x.apk\nisFrameworkApk: false\nsdkInfo:\n  minSdkVersion: '24'\n  targetSdkVersion: '34'\nversion: 2.4.1\n" > d/apktool.yml
java -jar "$APKTOOL" b d >/dev/null 2>&1 || true   # hanya classes.dex yang dipakai
cp d/build/apk/classes.dex out/
python3 sign.py; python3 verifikasi.py
