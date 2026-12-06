import io, re

root = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype"

# ---- yeni auth HTML ----
p = root + r"\index.html"
s = io.open(p, encoding="utf-8").read()
start = s.index("  <!-- AUTH -->")
end = s.index("  <!-- DESKTOP -->")
new = """  <!-- AUTH -->
  <section id="auth" class="screen auth hidden">
    <div class="auth-glow"></div>
    <div class="auth-bg"><img src="img/logo.png" alt=""></div>
    <div class="auth-card">
      <div class="auth-bar">
        <span class="dot r"></span><span class="dot a"></span><span class="dot g"></span>
        <span class="auth-bar-t">WYRM://secure-shell</span>
        <span class="auth-bar-v">v5.0.2</span>
      </div>
      <div class="auth-body">
        <aside class="auth-left">
          <div class="auth-logo">WYRM</div>
          <div class="auth-ver">OS 5.0 · <span>Kırmızı Çağ</span></div>
          <div class="auth-stats">
            <div><span>node</span><b>wyrm-01</b></div>
            <div><span>durum</span><b class="on">çevrimdışı</b></div>
            <div><span>iz</span><b>yok</b></div>
          </div>
          <div class="auth-dragon" id="authdragon"></div>
          <div class="auth-note" data-i18n="auth.note">çevrimdışı · yerel · iz bırakmaz</div>
        </aside>
        <div class="auth-right">
          <div class="auth-kicker">OPERATÖR GİRİŞİ</div>
          <div class="auth-sub" id="authSub">Yeni operatör · ilk açılış</div>
          <label class="field"><span data-i18n="auth.user">operatör adı</span>
            <input id="nick" autocomplete="off" spellcheck="false" maxlength="16" placeholder="operator" /></label>
          <label class="field"><span data-i18n="auth.pass">şifre</span>
            <input id="pass" type="password" autocomplete="off" maxlength="32" placeholder="••••••" /></label>
          <label class="field" id="pass2wrap"><span data-i18n="auth.pass2">şifre (tekrar)</span>
            <input id="pass2" type="password" autocomplete="off" maxlength="32" placeholder="••••••" /></label>
          <button id="authBtn" class="btn auth-btn" data-i18n="auth.create">Sistemi kur</button>
          <p class="auth-msg" id="authMsg"></p>
          <div class="auth-foot">
            <span>WYRM OS · local only</span>
            <button id="langBtnAuth" class="lang-btn">TR</button>
          </div>
        </div>
      </div>
    </div>
  </section>

"""
s = s[:start] + new + s[end:]
io.open(p, "w", encoding="utf-8").write(s)

# ---- yeni auth CSS ----
p = root + r"\css\style.css"
s = io.open(p, encoding="utf-8").read()
start = s.index(".auth{display:flex")
end = s.index(".shake{animation:shake")
new = """.auth{position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;
  background:radial-gradient(80% 60% at 50% 30%,#1a0d0d 0%,#070405 55%,#030202 100%)}
.auth-glow{position:absolute;width:70vw;height:70vw;border-radius:50%;background:radial-gradient(circle,rgba(190,40,40,.16),transparent 65%);filter:blur(40px)}
.auth-bg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:.05}
.auth-bg img{width:min(70vh,70vw);filter:blur(2px)}
.auth-card{position:relative;width:min(94vw,960px);border:1px solid #2a1616;
  background:linear-gradient(180deg,rgba(16,8,8,.94),rgba(6,4,4,.97));
  box-shadow:0 40px 140px rgba(0,0,0,.8),inset 0 0 0 1px rgba(255,80,80,.04);backdrop-filter:blur(8px)}
.auth-card:before{content:"";position:absolute;top:0;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,#b83232,transparent)}
.auth-bar{display:flex;align-items:center;gap:6px;padding:10px 14px;border-bottom:1px solid #1c1111;
  font-size:9px;letter-spacing:.16em;color:#7a5a5a}
.dot{width:7px;height:7px;border-radius:50%;background:#3a2222}
.dot.r{background:#b83232}.dot.a{background:#b88632}.dot.g{background:#3f7a4a}
.auth-bar-t{margin-left:10px;color:#9a6a6a}.auth-bar-v{margin-left:auto}
.auth-body{display:grid;grid-template-columns:1.05fr .95fr;min-height:470px}
.auth-left{padding:34px 36px;border-right:1px solid #1c1111;display:flex;flex-direction:column;position:relative;overflow:hidden}
.auth-logo{display:flex;align-items:center;gap:14px;font-size:clamp(40px,5vw,60px);font-weight:700;
  letter-spacing:.2em;line-height:1;color:#efe2e2;text-shadow:0 0 30px rgba(200,50,50,.5)}
.auth-logo .brand-mark.big{width:62px;height:62px}
.auth-logo .brand-word{line-height:1}
.auth-ver{margin-top:10px;font-size:10px;letter-spacing:.3em;color:#7a5a5a}
.auth-ver span{color:#b83232;letter-spacing:.08em}
.auth-stats{margin-top:auto;display:flex;flex-direction:column;gap:7px;position:relative;z-index:1}
.auth-stats div{display:flex;justify-content:space-between;font-size:9px;letter-spacing:.14em;
  border-bottom:1px dashed #241414;padding-bottom:4px}
.auth-stats span{color:#6a4a4a}.auth-stats b{color:#c9b5b5;font-weight:400}
.auth-stats .on{color:#7cffb2}
.auth-dragon{position:absolute;right:-40px;bottom:30px;width:250px;height:250px;opacity:.22;pointer-events:none}
.auth-dragon .brand-mark.watermark{width:250px;height:250px}
.auth-note{font-size:9px;color:#5a3a3a;margin-top:16px;letter-spacing:.16em;position:relative;z-index:1}
.auth-right{padding:34px 34px;display:flex;flex-direction:column}
.auth-kicker{font-size:9px;letter-spacing:.3em;color:#b83232;margin-bottom:10px}
.auth-sub{font-size:11px;color:#8a6a6a;margin-bottom:22px;letter-spacing:.06em}
.field span{font-size:9px;letter-spacing:.2em;color:#7a5a5a}
.field input{background:transparent;border:0;border-bottom:1px solid #2a1818;padding:9px 2px;font-size:15px;color:#f0e6e6}
.field input:focus{border-color:#c23a3a;box-shadow:0 1px 0 #c23a3a}
.btn.auth-btn{margin-top:6px;background:linear-gradient(90deg,#a82a2a,#c23a3a);color:#0a0303;border:0;
  font-size:11px;letter-spacing:.18em;padding:13px}
.btn.auth-btn:after{content:" →"}
.auth-msg{min-height:16px;margin:10px 0 0;font-size:10px;color:#e06060}
.auth-foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;
  font-size:8px;color:#4a3030;letter-spacing:.14em}
.lang-btn{border:1px solid #3a2222;color:#c9a5a5;background:transparent;padding:4px 10px;font-size:9px;letter-spacing:.14em}
"""
s = s[:start] + new + s[end:]
io.open(p, "w", encoding="utf-8").write(s)
print("auth ok")
