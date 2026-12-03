# WYRM OS — v1.3 Sistemler

> v1.2 üzerine: kullanılabilir dosya yöneticisi + çalışan tarayıcı + neofetch'li terminal + uyumluluk kurallı Blackmarket.

## 1. Kullanılabilirlik hedefi

Her uygulama "gerçekten" çalışacak:

| Uygulama | Davranış |
|---|---|
| **Dosya yöneticisi** | Gezinme (çift tık klasör), yol çubuğu, geri/yukarı, dosya önizleme, terminalde aç |
| **Tarayıcı** | Adres çubuğu, geri/ileri/yenile, yer imi, geçmiş; `.local` alan adları, IP adresleri, admin panelleri, arama sayfası, 404 |
| **Terminal** | Her açılışta **neofetch**; `cd/ls/cat/pwd`, `curl`, `open`, `man`, `history`, `top`, `free`, `df`, `ifconfig`, `job`… |
| **Blackmarket** | 10 CPU + 6 anakart + 8 RAM + 6 GPU + 5 NIC + 4 PSU + 4 SSD; uyumluluk kontrolü; pahalı |

## 2. Donanım modeli

Her parça: `id, ad, fiyat, minSeviye, teknik özellikler`.
Uyumluluk kuralları:

| Kural | Örnek hata |
|---|---|
| CPU soketi = anakart soketi | `LGA1700 ≠ AM5` |
| RAM tipi = anakart RAM tipi | `DDR5, anakart DDR4` |
| Toplam RAM ≤ anakart max | `128GB > 64GB` |
| PSU ≥ CPU TDP + GPU gücü + 120W | `650W < 715W` |
| GPU uzunluğu ≤ kasa (330mm) | `336mm sığmaz` |

**Etkiler:** CPU → iş hızı; NIC → tarama hızı; RAM → paralel iş; GPU → hash hızı; PSU → üst sınır.

**Yükseltme maliyeti:** 6.000–120.000 ₿; görev ödemeleri 250–5.000 ₿ → onlarca görev gerekir. Seviye şartı da var.

## 3. Tarayıcı içeriği

- `wyrm://start` — başlangıç sayfası (yer imleri, arama)
- `coretek.local` — kurumsal intranet
- `10.20.4.11` — modem/router admin paneli (**girişli**, giriş sonrası port/Wi-Fi ayarları)
- `news.wyrm` — haber akışı (itibara göre değişir)
- `search.wyrm?q=...` — arama sonuçları
- bilinmeyen adres → 404 sayfası

Admin paneli gerçek durumu değiştirir: 8080 portunu açmak taramada görünür, Wi-Fi adını değiştirmek Ağ uygulamasına yansır.

## 4. Dosya sistemi

```
/home/operator
  readme.txt
  playbook/        (8 doküman)
  targets/         coretek.txt, 10.20.4.11.txt
  notes/           görev notları
  tools/           araç listesi
```
Terminal `cd`/`ls`/`cat` aynı sanal dosya sistemini kullanır; dosya yöneticisinde açılan dosya terminalde `cat` ile aynı içeriği verir.

## 5. Neofetch

Her terminal açılışında: ASCII ejderha logosu + OS, kernel, uptime, shell, CPU (gerçek model), GPU, RAM (toplam/max), disk, NIC, saygınlık, para, araç sayısı. Donanım yükseltmesi neofetch'e anında yansır.

## 6. Ek öneriler

- **Benchmark** uygulaması: yükseltme sonrası puan karşılaştırması.
- **Uyumluluk paneli**: alım öncesi "neden uymuyor" açıklaması.
- **İkinci el fırsatlar**: tarihe göre tohumlanmış indirimler.
- **Yer imleri + geçmiş** tarayıcıda kalıcı.
- **Boot ekranı donanımı okur**: CPU/GPU/RAM satırları gerçek parçalarla.
- **`curl` ve `open`**: terminalden site açma, uygulama başlatma.
- **Router admin**: port açma/kapama dünya durumunu değiştirir.
