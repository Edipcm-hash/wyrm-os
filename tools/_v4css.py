import io
p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".v4-head" not in s:
    s += """

/* ===== v4: Kırmızı Şehir ===== */
.v4{display:flex;flex-direction:column;gap:8px;height:100%;overflow:auto}
.v4-head{display:flex;justify-content:space-between;align-items:baseline;font-size:10px;letter-spacing:.08em}
.v4-head b{color:var(--amber)}
.v4-head .muted{font-size:8.5px}
.v4-tabs{display:flex;gap:4px;flex-wrap:wrap}
.v4-tab{border:1px solid #24402f;color:var(--txt-dim);font-size:8px;padding:3px 8px;letter-spacing:.08em}
.v4-tab.on{color:var(--txt);border-color:var(--txt)}
.v4-view{flex:1;overflow:auto}
.v4-row{display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:9.5px;color:var(--txt-soft);padding:5px 0;border-bottom:1px solid #0d1a14}
.v4-row b{color:var(--txt);font-weight:400}
.v4-row .ok{color:#7cffb2}
.v4-note{font-size:8.5px;color:var(--txt-dim);margin-top:6px;line-height:1.6}
.v4-dist{border:1px solid #14231b;padding:6px;margin-bottom:6px;font-size:9px;color:var(--txt-soft)}
.v4-dist b{color:var(--txt);display:block;margin-bottom:3px}
.v4-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:6px}
.v4-slot{height:34px;border:1px solid #1d3a2c;color:var(--txt-dim);font-size:7.5px;background:#05100b}
.v4-slot:hover{border-color:var(--txt)}
.v4-code{width:100%;height:150px;background:#040806;border:1px solid #14231b;color:var(--txt);font-family:var(--mono);font-size:10px;padding:8px;resize:vertical}
.v4-out{background:#040806;border:1px solid #14231b;color:var(--txt-dim);font-size:9px;padding:8px;min-height:40px;white-space:pre-wrap;font-family:var(--mono)}
.v4-btns{display:flex;gap:5px;flex-wrap:wrap}
.v4-btns button{border:1px solid #2f6b4a;color:var(--txt);font-size:8.5px;padding:5px 9px;letter-spacing:.08em}
"""
io.open(p, "w", encoding="utf-8").write(s)
print("css ok")
