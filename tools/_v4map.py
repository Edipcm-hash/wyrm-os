import io

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\js\v4.js"
s = io.open(p, encoding="utf-8").read()

# masaüstü ikonlarını tazele
if "renderDeskIcons" not in s:
    s = s.replace("""    ready = true;
    save();
    return true;""",
"""    ready = true;
    save();
    try {
      if (typeof renderDeskIcons === 'function') {
        const d = document.getElementById('desktop');
        if (d && !d.classList.contains('hidden')) { renderDeskIcons(); if (typeof renderStartMenu === 'function') renderStartMenu(''); }
      }
    } catch (e) {}
    return true;""")

# harita ızgarası
s = s.replace("""      if (tab === 'map') {
        view.innerHTML = S.city.districts.map(d => {
          const cos = S.city.companies.filter(c => c.district === d.id);
          const hacked = cos.filter(c => c.hacked).length;
          return '<div class="v4-dist"><b>' + d.name + '</b><span>' + cos.length + ' şirket · ' + hacked + ' ihlal</span>' +
            '<div class="bar"><i style="width:' + Math.round(hacked / Math.max(1, cos.length) * 100) + '%"></i></div></div>';
        }).join('') + '<div class="v4-note">city scan &lt;id&gt; → city hack &lt;id&gt;</div>';""",
"""      if (tab === 'map') {
        const sorted = S.city.districts.slice().sort((a, b) => (a.y - b.y) || (a.x - b.x));
        view.innerHTML = '<div class="v4-map">' + sorted.map(d => {
          const cos = S.city.companies.filter(c => c.district === d.id);
          const hacked = cos.filter(c => c.hacked).length;
          return '<div class="v4-dist"><b>' + d.name + '</b><span>' + cos.length + ' şirket · ' + hacked + ' ihlal</span>' +
            '<div class="bar"><i style="width:' + Math.round(hacked / Math.max(1, cos.length) * 100) + '%"></i></div></div>';
        }).join('') + '</div><div class="v4-note">city scan &lt;id&gt; → city hack &lt;id&gt;</div>';""")
io.open(p, "w", encoding="utf-8").write(s)

p = r"C:\Users\Administrator\Desktop\WYRM-OS\prototype\css\style.css"
s = io.open(p, encoding="utf-8").read()
if ".v4-map" not in s:
    s += "\n.v4-map{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}\n"
io.open(p, "w", encoding="utf-8").write(s)
print("ok")
