import glob, io, os, re
root = r"C:\Users\Administrator\Desktop\WYRM-OS"
for f in glob.glob(root + r"\docs\*.md") + [root + r"\README.md", root + r"\README.tr.md", root + r"\README.en.md"]:
    s = io.open(f, encoding="utf-8").read(); o = s
    s = s.replace("## 2. İsim değişikliği: SIRÇA → KAIROS", "## 2. Gizemli fixer: KAIROS")
    s = s.replace("SIRÇA", "KAIROS").replace("Sırça", "Kairos")
    if s != o:
        io.open(f, "w", encoding="utf-8").write(s)

notes = """# WYRM OS 5.0.5 — KAIROS temizliği

- Eski isim **tamamen kaldırıldı**: arayüz, hikâye, dokümanlar ve sürüm notları.
- Eski kayıtlardaki hikâye günlüğü yüklenirken **KAIROS**'a dönüştürülür.
- Yeni sürüm notları ve README güncellendi.

## Paketler

| Platform | Dosya |
|---|---|
| Android | `WYRM-OS-5.0.5.apk` |
| Windows | `WYRM OS Setup 5.0.5.exe` |
| Windows | `WYRM-OS-5.0.5-win64.zip` |
"""
io.open(root + r"\docs\RELEASE-5.0.5.md", "w", encoding="utf-8").write(notes)
print("ok")
