# Aynı çevrimin birçok adı var

> Bu sayfa bir makine çevirisidir. Ana dili Türkçe olan bir okur henüz gözden geçirmedi. Esas alınacak metin İngilizce metindir.

İnsanların bu tür sorunlar üzerine düşünürken izlediği farklı yollar aşağıda. Konu yalnızca hata ayıklama ("debugging") değil. Bu bir düşünme biçimi.

Matematikte, bilimde, orduda, tıpta ve üretimde çalışan insanların hepsi aynı sorunla karşılaştı: bir şey yanlış ve nedeni bilinmiyor. Her alan bunun için bir yöntem geliştirdi. Yöntemlerin adları da adım sayıları da farklı. Biçimleri ise aynı.

Bir iş arkadaşın "PDCA" ya da "five whys" dediğinde, kastettiği şey bu çevrimdir.

## Her yöntem altı adımla nasıl örtüşüyor

| Bizim adımımız | Pólya | Bilimsel yöntem | OODA | PDCA | DMAIC | 8D |
|---|---|---|---|---|---|---|
| 1. Reproduce (yeniden oluştur) | Anla | Gözlem | Gözlemle | Planla | Tanımla, ölç | D2 Sorunu açıkla |
| 2. State (belirt) | Anla | Soru | Gözlemle | Planla | Tanımla | D2 Sorunu açıkla |
| 3. Locate (yerini bul) | Plan yap | Hipotez ("hypothesis") | Durumu değerlendir | Planla | Analiz et | D4 Kök nedeni bul |
| 4. Predict (tahmin et) | Plan yap | Tahmin ("prediction") | Karar ver | Planla | Analiz et | D4 Kök nedeni bul |
| 5. Fix (düzelt) | Planı uygula | Deney | Harekete geç | Uygula | İyileştir | D5, D6 Düzeltmeyi seç ve uygula |
| 6. Check (doğrula) | Geriye bak | Sonuç | Yeniden gözlemle | Doğrula, önlem al | Kontrol et | D7 Tekrar yaşanmasını önle |

## Yöntemler

### How to Solve It

Matematikçi George Pólya, [How to Solve It](https://en.wikipedia.org/wiki/How_to_Solve_It) kitabını 1945'te yazdı. Kitapta dört adım var: sorunu anla, plan yap, planı uygula, geriye bak.

Bu dört adım, 5. haftanın Problem solving sayfasındaki beş kilometre taşıdır. Pólya'nın kitabında, takıldığında sorman gereken soruların bir listesi de var. Bunlardan ikisi hata ayıklama için de geçerli: "İlişkili bir sorun biliyor musun?" ve "Sorunun bir kısmını çözebilir misin?"

### Bilimsel yöntem

[Bilimsel yöntem](https://en.wikipedia.org/wiki/Scientific_method): gözlemle, bir soru sor, bir hipotez kur, bir deneyin ne göstereceğini tahmin et, deneyi yap ve karşılaştır.

Hata ayıklama, deneyi çok hızlı olan bilimsel yöntemdir. Önemli olan kısım tahmindir. Hiçbir şey tahmin etmeyen bir hipotez yanlış çıkamaz, bu yüzden sana hiçbir şey öğretemez.

### OODA loop

Amerika Birleşik Devletleri Hava Kuvvetleri'nde albay olan John Boyd, [OODA loop](https://en.wikipedia.org/wiki/OODA_loop) yöntemini ortaya koydu: gözlemle, durumu değerlendir, karar ver, harekete geç. Onu hava muharebesindeki pilotlar için geliştirdi.

Boyd'un fikri şu: çevrimi ne kadar hızlı döndüğün, tek turda verilen mükemmel bir karardan daha önemlidir. Hata ayıklama için anlamı şu: birçok küçük deney, tek bir uzun düşünme süresinden daha iyidir. Çevrimdeki her tur bir dakika sürüyorsa, yanlış bir hipotez sana yalnızca bir dakikaya mal olur.

"Durumu değerlendir" ("orient") şu demek: gözlemlediklerinle, durumun kafandaki resmini güncelle. Hata ayıklamada bu, bir tahminin yanlış çıktığı ve kod ("code") hakkında inandığın şeyi değiştirdiğin andır.

### PDCA

[PDCA](https://en.wikipedia.org/wiki/PDCA), planla, uygula, doğrula, önlem al demektir. Walter Shewhart geliştirdi, W. Edwards Deming de üretimde yaygınlaştırdı.

Burada "önlem al" ("act") şu demek: doğrulama olumlu çıktıysa, değişikliği yeni standart yap. Kodda: testi ("test") sakla ve commit et.

### DMAIC ve Six Sigma

[Six Sigma](https://en.wikipedia.org/wiki/Six_Sigma), 1986'da Motorola'da başladı. Yöntemi [DMAIC](https://en.wikipedia.org/wiki/DMAIC): tanımla, ölç, analiz et, iyileştir, kontrol et. Bu yöntemde eğitim alanlara, dövüş sanatlarında olduğu gibi bir kuşak verilir: yeşil kuşak, kara kuşak, usta kara kuşak.

DMAIC'ten iki fikir kod için de geçerli:

| Fikir | Kodda |
|---|---|
| Analiz etmeden önce ölç | Neden hakkında bir görüş oluşturmadan önce arıza ("failure") hakkında veri topla. |
| Kontrol | Sorunun geri gelmesini engelleyen bir şey olmadıkça düzeltme tamamlanmış sayılmaz. O şey bir testtir. |

### Five whys

[Five whys](https://en.wikipedia.org/wiki/Five_whys) yöntemi Sakichi Toyoda'dan ve Toyota Motor Corporation'dan gelir. Bir neden bulduğunda, ortadan kaldırabileceğin bir nedene ulaşana kadar yeniden "neden?" diye sor.

Bunu 3. göreve uygularsak:

1. `countVowels("HELLO")` neden 0 döndürüyor? Çünkü `"E" === "e"` ifadesinin sonucu false.
2. Kod neden yalnızca küçük harfle karşılaştırıyor? Çünkü kodu yazan kişi yalnızca küçük harfli girdiyi ("input") düşündü.
3. Neden? Çünkü ödevdeki örneklerin hepsi küçük harf.
4. Neden hiçbir test bunu bulmadı? Çünkü büyük harfli girdiyle yapılan bir test yoktu.

İlk cevap sana düzeltmeyi verir. Son cevap ise bu türden bir sonraki bug'ı ("bug", yani yazılım hatası) önlemenin yolunu verir.

### A3

[A3 problem solving](https://en.wikipedia.org/wiki/A3_problem_solving) yöntemi de Toyota'dan gelir. Sorunun tamamı tek bir A3 kâğıdına yazılır: arka plan, mevcut durum, amaç, nedenin analizi, düzeltme ve sonuç.

Sınır tek bir sayfadır. İyi bir bug raporu ve iyi bir commit mesajı da aynı kurala uyar.

### 8D

[Eight disciplines](https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving), yani 8D, Ford Motor Company'den gelir. "Bir ekip kur" adımından "ekibe teşekkür et" adımına kadar sekiz adımı var.

Yukarıdaki yöntemlerle karşılaştırıldığında bir adım yeni. D3 adımı "sorunu sınırla" adımıdır: önce zararı durdur, nedeni ondan sonra ara. Yazılımda bu, rollback (yani son çalışan sürüme geri dönmek) ile düzeltme arasındaki farktır. Bir web sitesine erişilemiyorsa önce son düzgün çalışan sürümü geri yüklersin. Sonra hata ayıklarsın.

### Kepner-Tregoe

Charles Kepner ve Benjamin Tregoe bu yöntemi 1965'te ortaya koydu. En bilinen aracı "is / is not" tablosudur.

| | Olan | Olmayan |
|---|---|---|
| Hangi girdi yanlış sonuç veriyor? | `"HELLO"`, `"Apple"` | `"hello"`, `"data"`, `""` |
| Hangi harfler sayılmıyor? | `"A"`, `"E"`, `"O"` | `"a"`, `"e"`, `"o"` |

Neden, iki sütunu da açıklamalı. "Olan" sütunu için doğru olup "Olmayan" sütunu için doğru olmayan şey, bakman gereken yerdir. Burada bu şey büyük harf.

### Ishikawa diagram

Kaoru Ishikawa, [balık kılçığı diyagramını](https://en.wikipedia.org/wiki/Ishikawa_diagram) geliştirdi. Sorunu bir balığın başına yazarsın; her kılçık, olası nedenlerin bir kategorisidir.

Bir program için işe yarar kategoriler şunlardır: girdi, kod, durum, ortam ve zaman. Hiç hipotezin yoksa kategorileri tek tek gözden geçir.

### CMMI

[CMMI](https://en.wikipedia.org/wiki/Capability_Maturity_Model_Integration), Carnegie Mellon University'deki Software Engineering Institute'tan gelir. Bir kuruluşun süreçlerinin ne kadar olgun olduğunu beş seviyeyle gösterir.

En üst seviyede Causal Analysis and Resolution adlı bir süreç var. Fikir şu: bir kuruluş her kusuru ("defect") tek tek düzeltmekle kalmaz. Kusur gruplarının nedenini bulur ve çalışma biçimini, o grup bir daha ortaya çıkamayacak şekilde değiştirir. Bu, 6. adımdaki "başka nerede?" ve "bu neden oldu?" sorularının bütün bir şirket ölçeğinde uygulanmış hâlidir.

### Ayırıcı tanı

Bir doktor [ayırıcı tanı](https://en.wikipedia.org/wiki/Differential_diagnosis) yöntemini kullanır. Doktor, belirtilere yol açabilecek tüm hastalıkları listeler, sonra bu hastalıkları listeden eleyecek testleri seçer.

İki şey hata ayıklama için de geçerli:

- Birden fazla hipotezin olsun. Tek bir hipotezin olduğunda, yalnızca onun doğru olduğunu gösteren kanıtları ararsın.
- Yapması en kolay testi değil, en çok hipotezi eleyen testi seç.

### Olay müdahalesi

Büyük sistemleri işleten ekiplerin, canlı ortamda ("production") ortaya çıkan arızalar için bir yöntemi var. Google bunu [Site Reliability Engineering kitabında](https://sre.google/sre-book/effective-troubleshooting/) anlatıyor.

Bu yöntemden iki fikir:

- 8D'de olduğu gibi, önce zararı durdur.
- "Suçlamasız postmortem" ("blameless postmortem"). Düzeltmeden sonra ekip ne olduğunu, neden olduğunu ve neyin değişeceğini yazar. Metin, suçlu olan bir kişinin adını vermez. Soru "bu yanlışlığı kim yaptı?" değil, "sistemimizde bu yanlışlığı kolaylaştıran neydi?" sorusudur. [postmortem culture](https://sre.google/sre-book/postmortem-culture/) bölümüne bak.

### Sistem düşüncesi

Sistem düşüncesi ("[systems thinking](https://en.wikipedia.org/wiki/Systems_thinking)"), bir sistemin parçalarının birlikte nasıl çalıştığını inceleyen alandır. Sistem düşüncesi açısından bakarsan, kontrolün ("control") yoksa hemen atman gereken bir sonraki adım görünürlük ("visibility") kazanmak ve bunu korumaktır. [Ana sayfa](../README.md) bu fikirden yola çıkar.

### Agile: tahminleme, önceliklendirme, dilimleme

[Agile](https://en.wikipedia.org/wiki/Agile_software_development) ekipler işlerini üç alışkanlıkla planlar. Her biri hata ayıklamada da işe yarar.

| Alışkanlık | Hata ayıklamada |
|---|---|
| Tahminleme | Başlamadan önce bug'a ne kadar zaman ayıracağına karar ver. Buna "[timeboxing](https://en.wikipedia.org/wiki/Timeboxing)", yani bir işe önceden süre sınırı koymak denir. Süre dolduğunda yaklaşımını değiştir. |
| Önceliklendirme | Her bug bugün düzeltilmeye değmez. Onu bırakmanın neye mal olacağını sor. |
| Dilimleme | Bir parçası çözülebilecek kadar küçülene kadar sorunu farklı şekillerde dilimle: girdiye göre, adıma göre, fonksiyona ("function") göre. |

Bazen bug'ın kendisi bir refactoring ("refactoring", yani kodun ne yaptığını değiştirmeden nasıl yazıldığını değiştirme), kodu baştan elden geçirme ya da yeniden yazma yoluyla çözülebilir. Veri yapılarını yeniden düşünmek, sorunun büyük kısmını daha en baştan çözebilir. [refactoring.md](refactoring.md) dosyasında bir örnek var.

## Yazılım için geliştirilmiş yöntemler

### David Agans'ın dokuz kuralı

David Agans, 2002'de [Debugging: The 9 Indispensable Rules](https://debuggingrules.com/) kitabını yazdı.

| Kural | Bizim adımımız |
|---|---|
| 1. Sistemi anla | Çevrimden önce |
| 2. Arızayı ortaya çıkar | 1. Reproduce |
| 3. Düşünmeyi bırak ve bak | 3. Locate |
| 4. Böl ve yönet | 3. Locate |
| 5. Her seferinde tek bir şeyi değiştir | 5. Fix |
| 6. Bir denetim izi tut | Tüm adımlar: neyi denediğini not et |
| 7. Fişe bak | Takıldığında: bakmadığın şeye bak |
| 8. Başka bir gözden görüş al | Takıldığında: yardım iste |
| 9. Sen düzeltmediysen, düzelmemiştir | 6. Check |

### TRAFFIC

Andreas Zeller, [Why Programs Fail](https://www.whyprogramsfail.com/) kitabını yazdı. Yöntemi TRAFFIC: sorunu takip et, onu yeniden oluştur, test case'i otomatikleştir ve sadeleştir, olası kaynakları bul, en olası kaynaklara odaklan, neden-sonuç zincirini izole et, kusuru düzelt.

Zeller, ana sayfanın 3. görev hakkında söylediklerine kesin adlar da veriyor. "Kusur", koddaki bir yanlışlıktır. Kod çalıştığında kusur bir "enfeksiyona" ("infection") yol açabilir: programın durumunda yanlış bir değer. Enfeksiyon çıktıya ulaşırsa bir "arıza" görürsün. 3. görevde `<=` kusuru her seferinde çalışır, ama durumu enfekte etmez, bu yüzden arıza olmaz.
