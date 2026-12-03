# WYRM OS — How to Play (Detailed)

> Written for a first-time player. Starts with the first 15 minutes, explains every system, and tells you what to do when you get stuck.

---

## 1. What is this game?

WYRM OS is a fictional hacker operating system. It boots like a real machine and drops you on a desktop with a terminal. You take contracts against imaginary companies and government systems, collect evidence, and earn money and reputation.

- **Fully offline.** No internet permission, no real network, no real tools.
- Goal: learn hacking logic (attack + defense) and finish the story.

## 2. First launch — the first 15 minutes

### Step 1: Create an operator
The boot screen runs (~10 s, `ESC` skips it), then:

- **Operator name**: anything (e.g. `operator`)
- **Password**: at least 4 characters — this is your save password.

> There is no default password. If you already created a profile, log in with the same password.

### Step 2: Update the system
A **“SYSTEM UPDATE REQUIRED”** banner appears. Until you update, shop, browser, mail and wiki stay locked.

1. Click **Terminal**.
2. Type `update`, press Enter.
3. Wait for “system updated”.

### Step 3: Take the first mission
1. **Tor Mail** → **m01 · First Door** → **ACCEPT MISSION**.
2. Back in the terminal: `portscope 10.20.4.11`
3. `report` → ₿250 and +120 reputation.

The **NEXT STEP** card at the bottom right always tells you what to do. Click its command chip and the terminal is pre-filled — just press Enter.

### Step 4: Second mission (full chain)
`m02 · Leak` requires these layers:

```
accept m02
portscope 10.20.4.23
dirhunter 10.20.4.23
hashmate 5f4dcc3b5aa765d61d8327deb882cf99
ssh admin@10.20.4.23
exfil /home/archive/leak.txt
exit
report
```

This chain teaches the core loop: **scan → find flaw → crack identity → get in → collect evidence → report**.

---

## 3. Interface

| Area | Purpose |
|---|---|
| Desktop icons | 17 apps; single click opens |
| Windows | Draggable; max **4** at once |
| Window buttons | `–` minimize, `⧉` tile, `×` close |
| Taskbar | open windows + Start menu + language (TR/EN) + clock |
| Top-right conky | CPU, RAM, NET, RISK, active jobs |
| Bottom-right card | next step + command + achievements |

**Shortcuts:** Windows `F11` fullscreen, `Ctrl+Shift+I` devtools. Android is landscape-only.

---

## 4. Core loop

```
Take mission → Recon → Access → Evidence → Report → Money/Rep → New tools and missions
```

- **Money (₿)** is spent: hardware, repairs, daily bills.
- **Reputation (rep)** grows your level and prestige.
- **Skill points** come from missions and are spent in the skill tree.

---

## 5. Terminal — command reference

### Basics
| Command | Description |
|---|---|
| `help` | command list |
| `update` | system update (first task) |
| `ls`, `cd`, `cat`, `pwd` | file system |
| `whoami`, `neofetch`, `date`, `ps`, `df` | system info |
| `clear`, `history` | screen/history |
| `next`, `guide` | guide: next step |
| `logbook` | mission log |

### Recon
| Command | Description |
|---|---|
| `portscope <ip>` | port scan |
| `finger <ip>` | service/version |
| `dirhunter <ip>` | web directory discovery |
| `snmpwalk <ip>` | SNMP enumeration |
| `wifi` | 240 fictional Wi-Fi networks; `wifi scan`, `wifi connect <n>` |

### Access
| Command | Description |
|---|---|
| `hydra <ip> [port]` | credential attempt |
| `hashmate <hash>` | hash cracking |
| `sqlmap <ip>` | SQL injection |
| `smb <ip>` | SMB shares |
| `ssh <user>@<ip>` | remote session; `exit` leaves |
| `sudo -i` | root (in remote session) |
| `kube` | read k8s token (inside shell) |

### Evidence and stealth
| Command | Description |
|---|---|
| `exfil <path>` | copy file into `~/loot/` |
| `loot` | collected evidence |
| `logwipe` | risk −15 |
| `vpn up/down` | risk −8 |
| `security` | security status |
| `matrix` | easter egg (hidden target) |

### Jobs and progression
| Command | Description |
|---|---|
| `accept <mission>` / `report` | take / finish |
| `mission` | mission list and layers |
| `skills`, `skill open <id>` | skill tree |
| `contracts`, `contract accept <n>` | daily contracts |
| `defense start/scan/patch/log` | defense mode |
| `rival`, `rival challenge` | rival duel |
| `economy`, `repair` | bills, hardware repair |
| `prestige` | new identity (after ORACLE) |
| `career` | career summary |
| `export`, `import` | save export/import |

> Unknown commands get a **similar-command suggestion**; blocked skills tell you **which node and how many points**.

---

## 6. Missions — 23 missions, 3 acts

| Act | Missions | Teaches |
|---|---|---|
| I · Entry | m01–m11 | scanning, hashes, SMB, SQL, camera, k8s, ORACLE |
| II · Fall | m12–m16 | bridge, camera network, leak chain, defense, rival |
| III · Closing | m17–m23 | government, tower, final night + **3 endings** |

Each mission needs 3–6 **layers**. Layers show as ✔/○ in the mission card and in the **Mission Log** app. Finish with `report`.

### Solutions to the first missions
- **m01**: `portscope 10.20.4.11` → `report`
- **m02**: the full chain above
- **m03**: `portscope 10.20.4.70` → `curl http://10.20.4.70/snapshot.jpg` → `report`
- **m04**: `portscope 10.20.4.60` → `hydra 10.20.4.60` → `ssh mailadmin@10.20.4.60` → `exfil /var/mail/ceo.eml` → `exit` → `report`

Stuck? `mission` shows missing layers, `next` shows the next action, or ask **GET HINT** on IRC.

---

## 7. Skill tree and points

- **12 branches, 33 nodes.** Every node has **ATTACK** and **DEFENSE** notes.
- **+1 point** per mission, **+2** for tier ≥3 missions.
- **2 quizzes per branch** (24 total); correct answer **+1 point**.

**Command gates** (blocked until unlocked):

| Command | Required node |
|---|---|
| `sqlmap` | Injection |
| `smb` | SMB & Credential Relay |
| `kube` | Kubernetes & Docker |
| `wifi` | Wireless Basics |
| `vpn` | Anonymity & Trace |
| `exfil`, `logwipe` | Exfiltration & Persistence |
| `security` | Logs & Incident Response |

You start with 3 points. Recommended first buy: **Injection** (2) or **Identity & Session** (1) + **Anonymity** (1).

---

## 8. Risk and trace

- Risky work raises risk. **RISK** is shown in conky.
- At **100%** a red **TRACE** banner starts with **30 seconds** (40 with ghostline alliance).
- Escape: `logwipe` (−15), `vpn up` (−8), `wifi connect` (−12).
- Risk below **50%** cancels the trace.
- Time out → **you are caught**: money −30%, rep −300, level −1, mission cancelled.

**Golden rule:** `vpn up` + clean Wi-Fi before big jobs; `logwipe` after.

---

## 9. Defense mode (blue team)

Your own PC can be attacked (or drill with `defense start`):

```
defense start     → 45 s, blue banner
defense scan      → identify attacker
defense patch     → write the rule, end the attack
defense log       → event log
```

- Patching before scanning is rejected.
- Success: ₿250, +200 rep, security +8. Failure: money −10%, rep −150, security −10.

---

## 10. IRC — alliances

Five NPCs in `#wyrm`: **kurye**, **s0bek**, **ghostline**, **vera**, **razor**.

1. Click an NPC → **GET HINT** (trust +2).
2. At trust **60**, **FORM ALLIANCE** unlocks.
3. Perk applies automatically: pay +10% / rep +10% / trace +10 s / penalty −50%.
4. Alliances unlock that NPC's **alliance job**; when conditions are met click **DELIVER**.
5. With 2+ alliances a **JOINT JOB** (₿2,500) opens.

---

## 11. Economy

- Daily bills **₿220** (rent 120 + ISP 60 + power 40), charged when the day changes.
- Not enough money → **rep −100**, hardware −10.
- Hardware wears **−2%** per mission; warning below **30%**.
- `repair`: ₿300 → 100%.
- `economy`: status; `economy pay`: pay manually.

---

## 12. Rival `razor`

- Gains power over time; warns you when ahead.
- `rival`: compare power.
- `rival challenge`: win ₿300 +150 rep; lose −100 rep.

---

## 13. Save, prestige, achievements

- Saving is automatic. **Settings → SAVE** exports/imports (JSON text or file).
- **Prestige**: after ORACLE, `prestige confirm`. Missions reset; skills, alliances and achievements stay. Each prestige adds +10% rewards.
- **8 achievements** counted on the bottom-right card.
- Idle 90 seconds → the guide nudges you.

---

## 14. Institutions and browser

- 24 institutions in the browser: `gov.wyrm`, `meridyenbank.com`, `egehastane.gov`, `kampus.wyrm.edu`, `belediye.wyrm`, `vergi.wyrm`, `kargo.wyrm`…
- Login forms really work. Evidence buttons write files into `~/loot/`.
- Hints hide in the sites: `robots.txt`, `.env`, `.git/config`, default passwords.

---

## 15. Endings

After m20 three endings unlock; **the first one you finish** defines your story:

| Ending | Condition | Result |
|---|---|---|
| Publish the Evidence | gov admin + campus .git | `publish` (reputation) |
| Dark Deal | bank SQLi + ERP | `deal` (money) |
| Clean Exit | risk < 10% | `clean` (prestige) |

The others lock: “this act is closed”.

---

## 16. When you're stuck

1. Check the **NEXT STEP** card.
2. `mission` or **Mission Log** → missing layer.
3. `next` / `guide`.
4. **GET HINT** on IRC.
5. **Wiki** and **Playbook** apps.
6. Read the terminal error: it usually names the missing command/argument or locked skill.

## 17. FAQ

**What's my password?** You set it on first launch; there is no default. Forgot it? Settings → RESET PROFILE (all progress lost).

**Do I need internet?** No.

**Can I change language?** Settings → dil/language (TR/EN).

**Game feels stuck?** Max 4 windows; minimize or close one. `clear` clears the terminal.

**Where is my save?** On the device (localStorage). Windows: `%APPDATA%\wyrm-os`; Android: app data.

**Am I hacking for real?** No. Everything is fictional; there is no network connection.
