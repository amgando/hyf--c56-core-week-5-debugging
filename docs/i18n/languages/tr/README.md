# Derinlemesine hata ayıklama

> Bu sayfa bir makine çevirisidir. Ana dili Türkçe olan bir okur henüz gözden geçirmedi. Esas alınacak metin İngilizce metindir.

Hata ayıklama ("debugging") bir araç değildir. Hata ayıklama bir düşünme biçimidir. Bir zihniyettir. Bir soruna yaklaşma tarzıdır.

Telefonun şarj olmadığında, bir kapı açılmadığında, Wi-Fi kesildiğinde ya da bir araba çalışmadığında kullandığın düşünme biçiminin aynısıdır. Bir şeyin çalışması gerekiyor, ama çalışmıyor ve nedenini henüz bilmiyorsun. Bu düşünme biçimini düzgün çalışmayan kodu ("code") düzeltmek için kullanabilirsin. Yeni kod yazmak için de kullanabilirsin.

Bu düşünme biçiminin birçok adı var. Matematikçiler, bilim insanları, pilotlar, doktorlar ve mühendisler buna farklı adlar verir ve her birinin kendi adım listesi vardır. Hepsinden en iyi fikirleri aldık ve tek bir yaklaşımda topladık: bugün kullanmaya başlayabileceğin altı adımlık bir çevrim.

Bu repo ("repository"), HackYourFuture Core programı 5. hafta ödevinin 3. göreviyle ("Debug and Fix the Logic") birlikte kullanılır. 5. hafta sayfaları sana VS Code'daki hata ayıklayıcının ("debugger") nasıl kullanılacağını gösteriyor. Burada ondan önce gelen düşünme biçimine bakıyoruz. Hata ayıklayıcı, bu düşünme biçimini uygulamana yardım eden araçlardan biri.

## Buradan başla

| Adım | Oku ya da yap | Süre |
|---|---|---|
| 1 | Bu sayfa | 10 dakika |
| 2 | [task-3/](../../../../task-3/README.md): çevrimle yapılmış 3. görev | 30 dakika |
| 3 | [bug-zoo/](../../../../bug-zoo/README.md): bulup düzelteceğin sekiz bug (yazılım hatası) | 1 ila 2 saat |
| 4 | [docs/the-loop.md](docs/the-loop.md): her adımın ayrıntısı | 15 dakika |
| 5 | [docs/toolbox.md](docs/toolbox.md): araçlar ve takıldığında ne yapacağın | 15 dakika |
| 6 | [docs/frameworks.md](docs/frameworks.md): başka alanlardaki aynı çevrim | 15 dakika |
| 7 | [docs/resources.md](docs/resources.md): makaleler, kitaplar ve kurslar | gerektiği kadar |

## Kurulum

Node.js 24 ya da daha yeni bir sürüm gerekiyor.

```bash
npm install
npm test
```

`npm test` 14 başarısız test gösterir. Böyle olması gerekiyor. Her başarısız test, bulman gereken bir bug.

| Komut | Ne çalıştırır |
|---|---|
| `npm test` | Tüm testler |
| `npm run task3` | 3. görevdeki fonksiyonun ("function") testleri |
| `npm run task3:fixed` | 3. görevin iki düzeltmesinin testleri |
| `npm run task3:refactoring` | Üç refactoring (kodun ne yaptığını değiştirmeden nasıl yazıldığını değiştirme) adımının testleri |
| `npm run zoo` | Bug hayvanat bahçesinin testleri |
| `npx vitest run bug-zoo/01` | Tek bir bug'ın testleri |

VS Code'da bir kod dosyasının içine tıkla, Run and Debug panelini aç ve şu ikisinden birini seç:

- **Debug the open file** baktığın dosyayı çalıştırır.
- **Debug the tests for the open file** baktığın dosyanın testlerini çalıştırır. `countVowels.js` dosyasındayken de `countVowels.test.js` dosyasındayken de çalışır.

## Çevrimden önce iki fikir

### 1. Kontrol sende değilse, görünürlük kazan

Sistem düşüncesi ("[systems thinking](https://en.wikipedia.org/wiki/Systems_thinking)") açısından bakarsan, kontrolün ("control") yoksa hemen atman gereken bir sonraki adım görünürlük ("visibility") kazanmak ve bunu korumaktır. (Sistem düşüncesi, bir sistemin parçalarının birlikte nasıl çalıştığını inceleyen alandır.) Başka bir deyişle, sisteme istediğini yaptıramıyorsan, önce ne yaptığını görmenin bir yolunu bul.

Çalışmayan ya da garip bir ses çıkaran bir arabada olduğun son anı düşün. Şimdi yanında iyi bir tamircinin olduğunu hayal et. Ne yapardı? Öylece ellerini havaya kaldırıp pes etmezdi. Büyük ihtimalle kaputu açardı ya da senden bir test yapmanı isterdi: anahtarı yeniden çevir, frene sert bas. Bunların her biri, bir şeyi değiştirmeden önce daha fazlasını görmenin bir yolu.

İyi sistemler, tasarımları gereği iç durumlarını ("internal state") gizler. Motoru kaputun altında olan arabalar da böyledir, iç karmaşıklığı ve iç işleyiş ayrıntılarını kapsülleyen ve bunların etrafına soyutlamalar kuran programlar da. (Kapsüllemek ("encapsulate"), bir şeyi içi görünmeyecek şekilde sarmalamaktır. Soyutlama ("abstraction") ise karmaşık bir iç yapının basit bir dış yüzüdür; nasıl çalıştığını bilmeden çağırabildiğin bir fonksiyon gibi.) Bir şeyin bozulduğu gün, görmen gereken şey gizlidir.

Hata ayıklama araçları tam olarak bunun için var. Programının kaputunu açarlar:

- Bir **hata mesajı** ("error message") programın nerede durduğunu söyler.
- **`console.log`**, o satır çalıştığı anda bir değeri yazdırır.
- Bir **test**, kodunu senin seçtiğin bir girdiyle ("input") çalıştırır ve sonucun beklediğin gibi olup olmadığını söyler.
- Bir **hata ayıklayıcı** en çok işi yapar. Zamanın akışını kontrol etmeni sağlar: programın ortasında durdurursun, her seferinde bir satır ilerlersin, hatta bazı hata ayıklayıcılarda zamanı geri sarabilirsin. Programın durumunu elle değiştirmeni de sağlar: sonra ne olacağını görmek için bir değeri elle değiştirirsin.

Bu araçlarla 5. haftanın Logging, Debugging ve Unit testing sayfalarında tanıştın.

Henüz kullanmasan bile bilmende fayda olan bir araç türü daha var. Normal bir testte girdiyi sen seçersin. Peki ya aklına gelmeyen girdiler? Bazı araçlar girdileri senin yerine bilgisayarın seçmesini sağlar: yüzlerce rastgele girdi seçer ve hangisinin kodunun yanlış sonuç vermesine ya da hatayla durmasına yol açtığını söyler. Buna "fuzzing" denir (bir programı "fuzz" etmek, ona çok sayıda rastgele girdi atmak demektir). Aramayı aklına bile getirmediğin bug'ları görmenin bir yoludur. Biraz daha okumak istersen, [burada kısa bir özet var](docs/toolbox.md#girdiyi-bilgisayar-seçsin); içinde 3. görevdeki fonksiyon üzerinde bir örnek de var.

Yani takıldığını hissettiğinde ve sonra ne yapacağını bilmediğinde, kodu hemen değiştirmemeye çalış. Önce daha fazlasını görmenin bir yolunu bul.

### 2. Bug'ı yeniden oluşturamıyorsan, henüz düzeltemezsin

Bir bug'ı yeniden oluşturmak ("reproduce"), onu bilerek, istediğin her an tekrar ortaya çıkarmak demektir. Yeniden oluşturma senaryosu ("reproduction") ise tariftir: şu girdi, şu adımlar, şu yanlış sonuç.

Bu neden bu kadar önemli? Çünkü tekrarlayabildiğin bir bug sana iki şey verir:

- **Bakmanın bir yolu.** Onu tekrar tekrar çalıştırabilir ve her seferinde farklı bir kısmını izleyebilirsin.
- **İşin bittiğini bilmenin bir yolu.** Düzeltmen doğru olduğunda, aynı tarif artık doğru sonucu verir. Yeniden oluşturma senaryosu olmadan, bug'ın gittiğini ancak umabilirsin.

Bazen bir bug'ı yeniden oluşturmak zordur. Programı çalıştırırsın, yanlış sonuç verir. Aynı şekilde yeniden çalıştırırsın, bu sefer düzgün çalışır. Bunlar en kötü bug türleridir, çünkü aynı girdi her zaman aynı sonucu vermez. Genellikle iki çalıştırma arasında kolayca göremediğin bir şey farklıdır:

- önceki bir çalıştırmadan kalan veriler
- kodun çalıştığı saat ya da tarih
- olayların hangi sırayla gerçekleştiği
- programının dışındaki bir şey, örneğin ağ ya da bir dosya

Programcılar bunlara aralıklı ("intermittent") bug'lar der. Aralıklı, "bir durup bir başlayan" demektir; yanıp sönen bir ışık gibi. Deterministik olmayan ("non-deterministic") ifadesini de duyabilirsin; burada aynı anlama gelir: aynı girdi her zaman aynı sonucu vermez.

Bu tür aralıklı, deterministik olmayan bug'lar 5. haftanın kapsamı dışında. Bu yüzden bu repodaki her bug, testini her çalıştırdığında kendini gösterir. Yine de yaklaşımın değişmediğini bilmekte fayda var. Sadece daha zorlaşır. İlk işin yine, bug'ı istediğin zaman açıp kapatmanı sağlayan koşulları bulmaktır.

## Çevrim

```mermaid
flowchart TD
    R["1. Reproduce<br/>Bug'ı her seferinde ortaya çıkar"] --> S["2. State<br/>Beklenen sonuç ve gerçek sonuç"]
    S --> L["3. Locate<br/>Arama alanını ikiye böl"]
    L --> P["4. Predict<br/>Ne göreceğini söyle, sonra bak"]
    P --> F["5. Fix<br/>En küçük değişikliği yap"]
    F --> C{"6. Check<br/>Düzeltmeden önce başarısız olan test şimdi geçiyor mu?"}
    C -- "Evet" --> K["Testi sakla. Commit et.<br/>Sor: bu bug başka nerede var?"]
    C -- "Hayır" --> A["Tek bir şeyi değiştir<br/>ve bir tur daha at"]
    A -. "yeniden oluşturma senaryosunu küçült" .-> R
    A -. "daha fazla görünürlük kazan" .-> L
    A -. "yeni bir hipotez kur" .-> P
    A -. "başka bir şeyi düzelt" .-> F
```

| Adım | Ne yaparsın | Şu olduğunda bitmiştir |
|---|---|---|
| 1. Reproduce (yeniden oluştur) | Yanlış sonucu veren en küçük girdiyi bul. Onu bir test olarak yaz. | Test, her çalıştırdığında başarısız oluyor. |
| 2. State (belirt) | Tek bir cümle yaz: "X bekliyordum. Y aldım." | Başka biri cümleyi okuyup bunun bir bug olduğu konusunda hemfikir olabiliyor. |
| 3. Locate (yerini bul) | Verinin doğru olduğu bir nokta ile verinin yanlış olduğu bir nokta bul. Ortasına bak. Bunu tekrarla. | Tek bir satırı ya da tek bir değeri işaret edebiliyorsun. |
| 4. Predict (tahmin et) | Bir hipotez ("hypothesis") kur: "Bug şu yüzden burada." Bir sonraki değerin ne olacağını söyle. Sonra bak. | Tahminin ("prediction") doğru çıkıyor ya da neden yanlış olduğunu öğreniyorsun. |
| 5. Fix (düzelt) | Hipotezini test eden en küçük değişikliği yap. Yalnızca tek bir şeyi değiştir. | Kod tek bir yerde değişmiş oluyor. |
| 6. Check (doğrula) | Düzeltmeden önce başarısız olan testi çalıştır. Diğer tüm testleri çalıştır. | Tüm testler geçiyor. Geçmiyorsa çevrimde bir tur daha at. |

Çevrim her zaman tek turda sona ulaşmaz. Başarısız bir doğrulama, başarısızlık değildir. Başarısız bir doğrulama, yeni veridir. Yeni bir tur atarken şunlardan birini değiştir:

- **Yeniden oluşturma senaryosu.** Onu küçült. Daha küçük bir girdide bug'ın saklanabileceği daha az yer vardır.
- **Görünürlük.** Başka bir değere ya da daha önceki bir âna bak.
- **Konum.** Arama alanını yeniden ikiye böl.
- **Hipotez.** Tahminin yanlış çıktı. Bu, kod hakkında doğru sandığın bir şeyin doğru olmadığını söyler.
- **Hedef.** Belki küçük düzeltme yanlış düzeltmedir ve kodu yeniden yazmak bug'ı nedeniyle birlikte ortadan kaldırır. Bir örnek için [task-3/](../../../../task-3/README.md) sayfasına bak.

## 3. görev sana ne gösteriyor

3\. görevdeki fonksiyonu ödevdeki üç örnekle çalıştır:

```bash
node task-3/countVowels.js
```

```
countVowels("hello"): 2
countVowels("javascript"): 3
countVowels(""): 0
```

Üç sonuç da doğru. Fonksiyonda bir kusur ("defect") var: döngü ("loop"), string'in sonundan bir sonraki konumu da okuyor. Ama bu girdilerde kusur bir arızaya ("failure") yol açmıyor.

3\. görevdeki en önemli ders bu:

- **Kusur**, koddaki bir yanlışlıktır.
- **Arıza**, görebildiğin yanlış bir sonuçtur.
- Kodda bir kusur olabilir ve hiçbir arıza ortaya çıkmayabilir. Arızayı ancak onu ortaya çıkaran girdiyi seçtiğinde görürsün.

Yani 3. görevin ilk adımı hata ayıklayıcıyı açmak değil. İlk adım, yanlış sonuç veren bir girdi bulmak. [task-3/](../../../../task-3/README.md) sayfasında devam et.

## Aynı çevrimin birçok adı var

| Ad | Nereden geliyor | Adımları |
|---|---|---|
| How to Solve It | George Pólya, matematik, 1945 | Anla, plan yap, planı uygula, geriye bak |
| Bilimsel yöntem | Bilim | Gözlem, hipotez, tahmin, deney, sonuç |
| OODA loop | John Boyd, askerî strateji | Gözlemle, durumu değerlendir, karar ver, harekete geç |
| PDCA | Shewhart ve Deming, üretim | Planla, uygula, doğrula, önlem al |
| DMAIC | Six Sigma, üretim | Tanımla, ölç, analiz et, iyileştir, kontrol et |
| Ayırıcı tanı | Tıp | Olası nedenleri listele, testlerle bunları tek tek ele |

[docs/frameworks.md](docs/frameworks.md), her birinin altı adımla nasıl örtüştüğünü gösteriyor ve başkalarını da ekliyor.

## Bunun 5. haftadaki yeri

| 5. hafta sayfası | Bu repoyla bağlantısı |
|---|---|
| Problem solving | Beş kilometre taşı, Pólya'nın dört adımıdır. Çevrim aynı yöntemdir; var olan ve yanlış çalışan koda uygulanır. |
| Basic algorithms | 3. adım (yerini bulma), ikili arama ("binary search") yöntemidir. Bir dizide ("array") değil, kodda arama yaparsın. |
| Logging | Log kaydı ("log") bir görünürlük aracıdır. |
| Debugging | Hata ayıklayıcı bir görünürlük aracıdır. En çok 3. ve 4. adımlarda işe yarar. |
| Unit testing | Başarısız olan bir test, bir yeniden oluşturma senaryosudur (1. adım). Geçen bir test, doğrulamadır (6. adım). |
| AI, code quality & hallucinations | Yapay zekâ her adımda yardımcı olabilir. [docs/toolbox.md](docs/toolbox.md) sayfasına bak. |

## Atıf

[task-3/countVowels.js](../../../../task-3/countVowels.js) dosyasındaki fonksiyon ve ödev metni [HackYourFuture müfredatından](https://hub.hackyourfuture.nl/core-program-week-5) gelir. Müfredat [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) lisansıyla yayımlanmıştır. Bu repo da aynı lisansı kullanır.
