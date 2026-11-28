# Adım adım çevrim

> Bu sayfa bir makine çevirisidir. Ana dili Türkçe olan bir okur henüz gözden geçirmedi. Esas alınacak metin İngilizce metindir.

[Ana sayfa](../README.md) çevrimi ("the loop") tek bir ekranda gösterir. Bu sayfada her adımın soruları, araçları ve dikkat etmen gerekenler var.

## 1. adım: Reproduce (yeniden oluştur)

Amaç: bug'ı ("bug", yani yazılım hatası) en küçük girdiyle ("input") her seferinde ortaya çıkarmak.

Sorman gereken sorular:

- Yanlış sonuçtan hemen önce ne yaptım?
- Her seferinde mi oluyor, yoksa yalnızca bazen mi?
- Hâlâ yanlış sonuç veren en küçük girdi ne? Bug ortadan kalkana kadar girdinin parçalarını çıkar, sonra son çıkardığın parçayı geri koy.
- Hangi girdileri kimse denemedi? Boş, tek eleman, ilk eleman, son eleman, negatif, sıfır, büyük harf, sayı beklenen yerde metin.

Nasıl yapılır:

- Yeniden oluşturma senaryosunu ("reproduction") bir test ("test") olarak yaz. Test, bilgisayarın senin yerine çalıştırdığı bir yeniden oluşturma senaryosudur.
- Test yazmak fazla geliyorsa en küçük script'i yaz: tek bir çağrı, tek bir `console.log`.

Dikkat etmen gerekenler:

- Bug'ı henüz ortaya çıkaramadan koda ("code") yapılan bir değişiklik.
- Büyük bir yeniden oluşturma senaryosu. 200 satır veri içeren bir yeniden oluşturma senaryosunda bakman gereken 200 yer vardır.

Bug her seferinde ortaya çıkmıyorsa aralıklı ("intermittent") bir bug'dır. Aralıklı, "bir durup bir başlayan" demektir. İyi bir çalıştırma ile kötü bir çalıştırma arasında neyin farklı olduğunu ara: önceki bir çalıştırmadan kalan veri, zaman, olayların sırası, ağ, bir dosya. Sonuç her seferinde aynı olana kadar bu farkları birer birer ortadan kaldır.

## 2. adım: State (belirt)

Amaç: başka birinin de katılabileceği tek bir cümle.

> `<this call>` çağrısının `<this value>` döndürmesini bekliyordum. `<that value>` döndürdü.

Sorman gereken sorular:

- Beklediğim değer nereden geliyor? Ödevden mi, dokümantasyondan mı, bir kişiden mi, yoksa kendi kafamdan mı?
- Bu bir bug mı, yoksa ne olması gerektiğine kimse karar vermedi mi?

Dikkat etmen gerekenler:

- "Çalışmıyor." Bu cümlede ne beklenen sonuç var ne de gerçek sonuç.
- Arızayı ("failure") anlatmadan önce nedeni anlatmak ("döngü yanlış"). Neden henüz bilinmiyor.

## 3. adım: Locate (yerini bul)

Amaç: "programın bir yerinde" aşamasından tek bir satıra ya da tek bir değere inmek.

Yöntem ikili arama ("binary search"):

1. Verinin doğru olduğu bir nokta bul. Girdi genellikle doğrudur.
2. Verinin yanlış olduğu bir nokta bul. Çıktı yanlıştır.
3. Ortadaki veriye bak. Doğru mu?
4. Doğruysa bug orta noktanın sonrasındadır. Yanlışsa bug orta noktanın öncesindedir.
5. Aynısını bug'ın bulunduğu yarıyla tekrarla.

1000 satırlık kodda on kez bakmak yeterlidir. Bu, 1000 elemanlı bir dizide ("array") yapılan ikili aramayla aynı sayıdır.

Yerini bulmanın başka yolları:

- Hata mesajını ("error message") oku. Bir dosya ve bir satır söyler. Yukarıdan başlayarak oku. Yığın izinde ("stack trace") kendi kodundan gelen ilk satır, başlaman gereken yerdir.
- Veriyi takip et. Değer nereden geliyor? Nerede değişiyor? Nerede yanlış hâle geliyor?
- Çalışan bir sürümle karşılaştır. Çalıştığı zamandan beri ne değişti? Git'te `git bisect` bu ikili aramayı commit'lerin arasında yapar.

Dikkat etmen gerekenler:

- Bug'ı görürüm umuduyla programın tamamını en baştan okumak.
- Verinin gösterdiği yere değil, bug'ın olmasını beklediğin yere bakmak.

## 4. adım: Predict (tahmin et)

Amaç: inandığın şeyi test etmek.

1. Bir hipotez ("hypothesis") yaz: "Bug `<this place>` noktasında, çünkü `<this reason>`."
2. Bir tahmin ("prediction") yaz: "Bu doğruysa `<this line>` satırında `<this variable>` değişkeni `<this value>` olacak."
3. Bak. Hata ayıklayıcıyı ("debugger"), bir log kaydını ("log") ya da bir testi kullan.

İki olası sonuç var ve her birinden bir şey öğrenirsin:

- Tahmin doğru. Hipotezin artık daha güçlü. 5. adıma geç.
- Tahmin yanlış. Kod hakkında inandığın bir şey doğru değil. Ne olduğunu bul.

Dikkat etmen gerekenler:

- Kodda adım adım ilerleyip yalnızca izlemek. Tahmin olmadan yanlış bir değer normal görünebilir.
- Bakmadan, hipotezden doğrudan düzeltmeye geçmek. Düzeltme işe yaramazsa yanlış olanın hipotez mi yoksa düzeltme mi olduğu belli olmaz.

## 5. adım: Fix (düzelt)

Amaç: hipotezini test eden en küçük değişiklik.

Kurallar:

- Tek bir şeyi değiştir. Sonra doğrula.
- Değişiklik işe yaramazsa onu geri al. İşe yaramayan bir değişikliğin üstüne ikinci bir değişiklik koyma.
- Sonucu değil, nedeni düzelt. Bir toplam 1 farkla yanlışsa düzeltme `total - 1` değildir.

Bazen doğru düzeltme küçük değildir. Kodun yapısı belli bir tür bug'ın ortaya çıkmasını kolaylaştırıyorsa yapıyı değiştir. [3. görevdeki](../task-3/README.md#an-aside-refactoring) refactoring ("refactoring", yani kodun ne yaptığını değiştirmeden nasıl yazıldığını değiştirme) hakkındaki ara nota bak. Refactor etmeye ancak güvenilir testlerin olduğunda başlarsın.

Dikkat etmen gerekenler:

- Aynı anda üç değişiklik. Bug ortadan kalkar ve hangi değişikliğin düzeltme olduğu belli olmaz.
- Yanlış sonuç veren o tek girdi için bir özel durum. Neden yerinde kalır.

## 6. adım: Check (doğrula)

Amaç: kanıt.

1. Düzeltmeden önce başarısız olan testi çalıştır. Şimdi geçmesi gerekir.
2. Diğer tüm testleri çalıştır. Hâlâ geçmeleri gerekir.
3. Yeniden oluşturma senaryosunu bir test olarak sakla.
4. Bug'ın ne olduğunu söyleyen bir mesajla commit et.

Sonra geriye bak:

- Başka nerede? Aynı yanlışlık başka yerlerde de var mı?
- Bu neden oldu? Bu yanlışlığı yapmayı ne kolaylaştırdı?
- Neden kimse bunu daha önce görmedi? Hangi test eksikti?

Doğrulama başarısız olursa bu yeni bir veridir. Çevrimde bir tur daha at ve tek bir şeyi değiştir: yeniden oluşturma senaryosunu, görünürlüğü ("visibility"), konumu, hipotezi ya da düzeltmenin hedefini.

## Tek kartta çevrim

| Adım | Tek soru |
|---|---|
| 1. Reproduce | Yanlış sonucu her seferinde ortaya çıkarabiliyor muyum? |
| 2. State | Ne bekliyordum, ne aldım? |
| 3. Locate | Veri en son nerede doğru, ilk nerede yanlış? |
| 4. Predict | Hipotezim doğruysa ne göreceğim? |
| 5. Fix | En küçük değişiklik ne? |
| 6. Check | Düzeltmeden önce başarısız olan test şimdi geçiyor mu, diğer tüm testler de geçiyor mu? |
