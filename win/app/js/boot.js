/* WYRM OS — gerçekçi boot akışı (BIOS → kernel → systemd) */
'use strict';

(function () {
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const SERVICES = [
    'Load Kernel Modules', 'Remount Root and Kernel File Systems', 'Apply Kernel Variables',
    'Create Static Device Nodes in /dev', 'Journal Service', 'udev Kernel Device Manager',
    'udev Coldplug all Devices', 'Device-Mapper Multipath Device Controller', 'Load/Save Screen Backlight',
    'Set console font and keymap', 'Create User Runtime Directory', 'User Login Management',
    'D-Bus System Message Bus', 'NetworkManager', 'Network Manager Wait Online',
    'Avahi mDNS/DNS-SD Stack', 'Bluetooth service', 'Thermal Daemon', 'IRQ balance daemon',
    'PackageKit', 'Account Daemon', 'Polkit', 'Cron Daemon', 'Modem Manager', 'Power Profiles daemon',
    'Login Service', 'Disk Manager', 'Hostname Service', 'Locale Service', 'Timedated',
    'Local File Systems', 'Set Up Additional Binary Formats', 'Dispatch Password Requests',
    'Network Time Synchronization', 'Update UTMP about System Boot/Shutdown', 'System Logging Service',
    'Resolver', 'Network Name Resolution', 'Switched TTY', 'Startup finished in 4.812s',
    'tor.service', 'wyrm-shell', 'wyrm-agent', 'ssh.socket', 'fail2ban.service',
    'apt-daily.service', 'unattended-upgrades.service', 'cups.service', 'smbd.service',
    'vmtoolsd.service', 'wyrm-audit.service', 'wyrm-telemetry (masked)', 'wyrm-netmon',
    'wyrm-vpn-guard', 'wyrm-keystore'
  ];

  const FAILS = [
    'Bluetooth service', 'Modem Manager', 'cups.service', 'wyrm-telemetry (masked)'
  ];

  function build() {
    const r = rng(424242);
    const out = [];
    const push = (html, cls, delay) => out.push({ html, cls: cls || '', delay: delay == null ? 30 + Math.floor(r() * 26) : delay });

    /* ---- BIOS ---- */
    push('<span class="hi">WYRM BIOS v2.4.1</span> — 64-256MB SPI Flash', 'k', 120);
    push('CPU: 13th Gen Intel(R) Core(TM) i7-13700K @ 5.40GHz', 'k', 60);
    push('Memory Test: 32768MB OK', 'k', 80);
    push('SATA 0: WYRM SSD 512GB   SATA 1: ST4000DM004 4TB', 'k', 50);
    push('USB: 1 keyboard, 1 mouse, 1 hub, 1 keystore token', 'k', 50);
    push('Booting from NVMe0: WYRM_OS …', 'hi', 160);

    /* ---- kernel ---- */
    let t = 0;
    const kt = () => {
      t += r() * (t < 1 ? 0.02 : t < 3 ? 0.09 : 0.35);
      return '[  ' + t.toFixed(6).padStart(11, ' ') + '] ';
    };
    push(kt() + 'Linux version 6.8.0-wyrm (root@wyrm) (gcc 13.2.0) #1 SMP PREEMPT_DYNAMIC', 'k', 30);
    push(kt() + 'Command line: BOOT_IMAGE=/vmlinuz-6.8.0-wyrm root=UUID=6f2a… ro quiet splash', 'k', 18);
    push(kt() + 'BIOS-provided physical RAM map:', 'k', 18);
    for (let i = 0; i < 6; i++) {
      const start = (i * 0x10000000).toString(16).padStart(16, '0');
      const end = (i * 0x10000000 + 0x0fffffff).toString(16).padStart(16, '0');
      push(kt() + 'BIOS-e820: [mem 0x' + start + '-0x' + end + '] usable', 'k', 12);
    }
    push(kt() + 'ACPI: Early table checksum verification disabled', 'k', 20);
    push(kt() + 'ACPI: RSDP 0x00000000000F05B0 000024 (v02 WYRM)', 'k', 16);
    push(kt() + 'ACPI: XSDT 0x000000007F6E10A8 0000C4 (v01 WYRM 00000001 00000000)', 'k', 16);
    push(kt() + 'ACPI: APIC 0x000000007F6E0000 0000A0 (v04 WYRM 00000001 00000000)', 'k', 16);
    push(kt() + 'Memory: 32458912K/33554432K available (16384K kernel code)', 'k', 30);
    push(kt() + 'SMP: Allowing 16 CPUs, 0 hotplug CPUs', 'k', 18);
    push(kt() + 'smpboot: CPU0: 13th Gen Intel(R) Core(TM) i7-13700K (family: 0x6, model: 0xb7)', 'k', 24);
    for (let i = 1; i <= 6; i++) {
      push(kt() + 'smpboot: CPU' + i + ': Intel(R) Core(TM) i7-13700K @ 5.40GHz', 'k', 12);
    }
    push(kt() + 'PCI: Using configuration type 1 for base access', 'k', 18);
    const pci = [
      '00:02.0 [8086:a780] VGA compatible controller: Intel UHD Graphics 770',
      '00:14.0 [8086:7a60] USB controller: xHCI',
      '00:1c.0 [8086:7a38] PCI bridge: Intel',
      '00:1f.3 [8086:7a50] Audio device: Intel Alder Lake-S HD Audio',
      '01:00.0 [10de:2504] VGA compatible controller: NVIDIA RTX 3060',
      '02:00.0 [8086:125c] Ethernet controller: I226-V',
      '03:00.0 [8086:2725] Network controller: Wi-Fi 6E AX211'
    ];
    pci.forEach(p => push(kt() + 'pci 0000:' + p, 'k', 24));
    for (let i = 1; i <= 5; i++) {
      push(kt() + 'usb ' + i + '-1: new high-speed USB device number ' + (i + 1) + ' using xhci_hcd', 'k', 18);
      push(kt() + 'usb ' + i + '-1: New USB device found, idVendor=046d, idProduct=c52b', 'k', 10);
    }
    push(kt() + 'nvme nvme0: pci function 0000:04:00.0', 'k', 18);
    push(kt() + 'nvme nvme0: 8/0/0 default/read/poll queues', 'k', 14);
    push(kt() + ' nvme0n1: p1 p2 p3', 'k', 14);
    push(kt() + 'EXT4-fs (nvme0n1p2): mounted filesystem with ordered data mode', 'k', 26);
    const extra = [
      'ACPI: Added _OSI(Module Device)',
      'ACPI: 16 ACPI AML tables successfully acquired and loaded',
      'ACPI: EC: EC started',
      'Freeing unused kernel image (initmem) memory: 2380K',
      'Run /init as init process',
      'audit: initializing netlink subsys (disabled)',
      'Thermal: registered thermal zone cpu-thermal',
      'xhci_hcd 0000:00:14.0: xHCI Host Controller',
      'xhci_hcd 0000:00:14.0: new USB bus registered, assigned bus number 1',
      'usb 1-2: new full-speed USB device number 3 using xhci_hcd',
      'input: Logitech USB Receiver as /devices/pci0000:00/0000:00:14.0/usb1/1-2/input/input2',
      'hid-generic 0003:046D:C52B.0001: input,hidraw0: USB HID v1.11 Mouse',
      'iwlwifi 0000:03:00.0: loaded firmware version 89.6b9b1a2c.0',
      'iwlwifi 0000:03:00.0: Detected Intel(R) Wi-Fi 6E AX211 160MHz',
      'e1000e 0000:02:00.0: 4.000 Gbps speed',
      'EXT4-fs (nvme0n1p3): mounted filesystem with ordered data mode',
      'random: crng init done',
      'Bluetooth: hci0: Bootloader revision 0.4',
      'systemd[1]: Reached target Local Encrypted Volumes.',
      'systemd[1]: Starting Flush Journal to Persistent Storage...',
      'systemd[1]: Finished Flush Journal to Persistent Storage.',
      'systemd[1]: Started Rule-based Manager for Device Events and Files.',
      'systemd[1]: Created slice User and Session Slice.',
      'systemd[1]: Reached target Slices.',
      'systemd[1]: Starting Network Manager...',
      'systemd[1]: Starting WYRM Playbook Mount...',
      'systemd[1]: Mounted /playbook (read-only).',
      'systemd[1]: Starting WYRM AI Advisor...',
      'systemd[1]: Started WYRM AI Advisor.',
      'systemd[1]: Startup finished in 6.418s (kernel) + 2.104s (userspace) = 8.522s.'
    ];
    extra.forEach(e => push(kt() + e, 'k', 18));
    const modules = [
      'Bluetooth: Core ver 2.22',
      'NET: Registered PF_BLUETOOTH protocol family',
      'usbcore: registered new interface driver btusb',
      'cfg80211: Loading compiled-in X.509 certificates',
      'cfg80211: Loaded X.509 cert \'sforshee: 00b28ddf47aef9cea7\'',
      'Intel(R) Wireless WiFi driver for Linux',
      'iwlwifi 0000:03:00.0: enabling device (0000 -> 0002)',
      'snd_hda_intel 0000:00:1f.3: bound 0000:00:02.0 (ops i915_audio_component_bind_ops)',
      'input: HDA Intel PCH Headphone as /devices/pci0000:00/0000:00:1f.3/sound/card0/input12',
      'nvidia: loading out-of-tree module taints kernel.',
      'nvidia: module license \'NVIDIA\' taints kernel.',
      'nvidia-nvlink: Nvlink Core is being initialized, major device number 509',
      'NVRM: loading NVIDIA UNIX x86_64 Kernel Module 550.54.14',
      'usb-storage 1-3:1.0: USB Mass Storage device detected',
      'scsi host6: usb-storage 1-3:1.0',
      'scsi 6:0:0:0: Direct-Access     WYRM     KEYSTORE         1.00 PQ: 0 ANSI: 6',
      'sd 6:0:0:0: [sdb] 61440000 512-byte logical blocks: (31.5 GB/29.3 GiB)',
      'EXT4-fs (sdb1): mounted filesystem with ordered data mode',
      'audit: type=1400 audit(1700000000.001:3): apparmor="STATUS" operation="profile_load"',
      'systemd[1]: Starting Load Kernel Module drm...',
      'systemd[1]: Finished Load Kernel Module drm.',
      'systemd[1]: Starting Create list of static device nodes...',
      'systemd[1]: Finished Create list of static device nodes.',
      'systemd[1]: Starting WYRM Hardware Attestation...',
      'systemd[1]: Finished WYRM Hardware Attestation.',
      'systemd[1]: Starting WYRM Job Daemon...',
      'systemd[1]: Started WYRM Job Daemon.',
      'systemd[1]: Starting Tor Anonymizing Overlay...',
      'systemd[1]: Started Tor Anonymizing Overlay.',
      'systemd[1]: Reached target Network is Online.',
      'systemd[1]: Reached target System Time Set.',
      'systemd[1]: Reached target Login Prompts.',
      'systemd[1]: Started Getty on tty1.',
      'systemd[1]: Created slice system-getty.slice.',
      'systemd[1]: Startup finished in 7.104s (kernel) + 3.318s (userspace) = 10.422s.'
    ];
    modules.forEach(e => push(kt() + e, 'k', 16));

    push(kt() + 'systemd[1]: systemd 255.4-1 running in system mode (+PAM +AUDIT +SELINUX)', 'k', 30);
    push(kt() + 'systemd[1]: Detected architecture x86-64.', 'k', 18);
    push(kt() + 'systemd[1]: Hostname set to <wyrm>.', 'k', 18);
    push('', 'k', 120);

    /* ---- systemd ---- */
    const shuffled = SERVICES.map(s => s);
    let opened = 0;
    shuffled.forEach((s, i) => {
      const isFail = FAILS.includes(s) && i < 12;
      if (isFail) {
        push('[FAILED] Failed to start ' + s + '.', 'err', 60);
        push('[  OK  ] Started ' + s + '.', 'ok', 18);
      } else if (s.startsWith('Startup finished')) {
        push('[  OK  ] ' + s + '.', 'ok', 40);
      } else {
        if (r() > 0.45) push('[ .... ] Starting ' + s + '...', 'k', 9 + Math.floor(r() * 12));
        push('[  OK  ] Started ' + s + '.', 'ok', 12 + Math.floor(r() * 20));
        opened++;
      }
      if (i === 12) push('[  OK  ] Reached target Basic System.', 'ok', 30);
      if (i === 30) push('[  OK  ] Reached target Network.', 'ok', 30);
      if (i === 46) push('[  OK  ] Reached target Multi-User System.', 'ok', 30);
      if (i === 52) push('[  OK  ] Reached target Graphical Interface.', 'ok', 30);
    });

    /* ---- tor + shell ---- */
    push('', 'k', 120);
    push('tor[812]: Bootstrapped 100% (done): Establishing a Tor circuit', 'k', 90);
    push('tor[812]: new circuit: 3 hops, guard pinned, exit in NL', 'k', 40);
    push('wyrm-shell[990]: loading operator profile…', 'k', 60);
    push('wyrm-shell[990]: playbook mounted at /playbook', 'ok', 40);
    push('wyrm-shell[990]: AI advisor daemon online', 'ok', 60);
    push('', 'k', 80);
    push('<span class="hi">WyrmOS 2.4 "Kırmızı Çağ"</span>  tty1', '', 140);
    push('wyrm login: <span class="hi">█</span>', 'warn', 240);

    return out;
  }

  function run(opts) {
    const logEl = opts.log;
    const barEl = opts.bar;
    const pctEl = opts.pct;
    const stateEl = opts.state;
    const skipBtn = opts.skip;
    const onDone = opts.onDone;
    const lines = build();
    let i = 0, done = false, timer = null;

    setTimeout(() => skipBtn && skipBtn.classList.add('on'), 1200);

    function finish() {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (skipBtn) skipBtn.classList.add('hidden');
      onDone();
    }
    function step() {
      if (done) return;
      if (i >= lines.length) { setTimeout(finish, 260); return; }
      const batch = 1 + (Math.random() > 0.7 ? 1 : 0);
      for (let b = 0; b < batch && i < lines.length; b++, i++) {
        const ln = lines[i];
        const div = document.createElement('div');
        if (ln.cls) div.className = ln.cls;
        div.innerHTML = ln.html;
        logEl.appendChild(div);
        while (logEl.childElementCount > 90) logEl.removeChild(logEl.firstElementChild);
        logEl.scrollTop = logEl.scrollHeight;
        if (barEl) barEl.style.width = Math.round((i / lines.length) * 100) + '%';
        if (pctEl) pctEl.textContent = Math.round((i / lines.length) * 100) + '%';
        if (stateEl && i % 9 === 0) stateEl.textContent = 'starting services… ' + i + '/' + lines.length;
      }
      const delay = lines[Math.min(i, lines.length - 1)].delay;
      timer = setTimeout(step, delay);
    }

    const skip = () => { if (!done) { i = lines.length; finish(); } };
    if (skipBtn) skipBtn.addEventListener('click', skip);
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { skip(); document.removeEventListener('keydown', esc); }
    });
    document.getElementById('boot').addEventListener('click', function clickBoot(e) {
      if (e.target.closest('#bootSkip')) return;
      skip();
    });

    step();
    return { skip };
  }

  window.Boot = { build, run };
})();
