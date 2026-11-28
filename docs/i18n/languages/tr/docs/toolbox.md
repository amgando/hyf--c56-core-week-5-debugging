# Araç kutusu

> Bu sayfa bir makine çevirisidir. Ana dili Türkçe olan bir okur henüz gözden geçirmedi. Esas alınacak metin İngilizce metindir.

Her hata ayıklama ("debugging") aracı sana görünürlük ("visibility") verir. Hiçbir araç bug'ı ("bug", yani yazılım hatası) senin yerine bulmaz. Aracı, aklındaki soruya göre seç.

## Hangi soru için hangi araç

| Sorduğun soru | Araç | Çevrimdeki adım |
|---|---|---|
| Program nerede durdu? | Hata mesajı ("error message") ve yığın izi ("stack trace") | 3 |
| Bu değer şu anda ne? | Etiketli bir `console.log` | 3, 4 |
| Şu anda tüm değerler ne? | Hata ayıklayıcıda ("debugger") bir kesme noktası ("breakpoint") | 3, 4 |
| Değerler satır satır nasıl değişiyor? | Hata ayıklayıcıda Step Over ve Step Into | 4 |
| Program bu satıra nasıl geldi? | Call Stack paneli | 3 |
| Bu ifade ("expression") burada doğru mu? | Watch paneli ya da Debug Console | 4 |
| Her seferinde yanlış sonuç veriyor mu? Düzeldi mi? | Bir test ("test") | 1, 6 |
| Buna hangi değişiklik yol açtı? | `git diff`, `git bisect` | 3 |
| Doğru sandığım ama doğru olmayan ne var? | Kodu ("code") satır satır yüksek sesle anlat | 4 |

## Hata mesajı

Sorun giderme ("troubleshooting") açısından uzman ile yeni başlayan arasındaki sayılı farklardan biri, uzmanın neyi görmezden geleceğini bilmesidir. Yeni başlayan ise gereksiz detaylar ve "minutiae" (çok küçük, ince ayrıntılar) karşısında bunalır. Yeni başlayan bir programcı olarak, bir hata mesajı gördüğünde neye dikkat etmen gerektiğinden pek emin değilsin. Programın bir hata fırlattığında her şeyin bu kadar karmaşık görünmesinin nedeni de bu: büyük, yoğun bir yığın izini ve hatanın bütün ayrıntılarını görüyorsun. Uzman ise hata mesajının yalnızca görmek istediği kısımlarını görür; bunların arasında asıl hata mesajı, satır numarası ve dosya adı vardır. Yığın izinde kendi yazdığı kodla ilgili noktalara da dikkat edebilir.

İlk bir iki hafta boyunca, aldığın her hata mesajını okumaya en az 30 uzun saniye ayır. Gerçekten 30 saniye geçir: hatayı oku, parçalarına ayır, tadını çıkar; şu kısmın ne anlama geldiğini, bu kısmın ne anlama geldiğini, hangi dosyanın ve satırın sorumlu olduğunu, hata mesajının ne olduğunu, o hata mesajının neden orada ortaya çıktığını ve benzerlerini anlamaya çalış. Her hataya 30 saniye kadar ayırdığın bu yatırım başta fazla gibi görünecek. Ama hatalara gerçekten merak duyarsan, oldukça kısa sürede derin bir nedensellik duygusu geliştireceksin: bu hatayı gördüğünde, büyük ihtimalle onu genellikle ortaya çıkaran şey budur.

Aşağıda bir hata mesajı var; okunacak kısımları ve görmezden gelinecek kısımlarıyla birlikte. Bu, `countVowels` fonksiyonunun ("function") şu sürümü için Node.js'in verdiği çıktı. Bu sürümde `i <= text.length` döngüsü ("loop") var ve fonksiyon `text[i].toLowerCase()` çağırıyor:

```
/home/you/countVowels.js:5
    const letter = text[i].toLowerCase();
                           ^

TypeError: Cannot read properties of undefined (reading 'toLowerCase')
    at countVowels (/home/you/countVowels.js:5:28)
    at Object.<anonymous> (/home/you/countVowels.js:15:13)
    at Module._compile (node:internal/modules/cjs/loader:1761:14)
```

| Kısım | Sana ne söylüyor |
|---|---|
| `countVowels.js:5` ve kod satırı | Dosya, satır ve programın durduğu yerin tam altında bir `^`. |
| `TypeError` | Hata türü: bir değer, yapılan işlem için yanlış türde. |
| `Cannot read properties of undefined` | Bir şey `undefined` ve kod onu kullanmaya çalıştı. |
| `(reading 'toLowerCase')` | Kod onun üzerinde `.toLowerCase` kullanmaya çalıştı. Yani `text[i]` değeri `undefined`. |
| `at countVowels (...:5:28)` | Fonksiyon, satır (5) ve sütun (28). |
| `at Object.<anonymous> (...:15:13)` | `countVowels` fonksiyonunu çağıran satır. Yığın izi budur: programın oraya nasıl geldiği. |
| `at Module._compile (node:internal...` | `node:` ile başlayan satırlar Node.js'in içindedir. Onları görmezden gel. |

Hata mesajı `text[i]` değerinin neden `undefined` olduğunu söylemez. Sana nereye bakacağını söyler. Böylece çevrimin 3. adımı senin yerine yapılmış olur.

Bir hatayı tanımıyorsan, [MDN'deki JavaScript hataları listesinde](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors) ara.

## `console.log`

Log kaydı ("log") hızlıdır ve her ortamda çalışır. Onu bir iki değer için kullan.

```js
console.log("i:", i, "text[i]:", text[i], "count:", count);
```

- Her zaman bir etiket ekle.
- Güvenmediğin satırdan önce ve sonra log kaydı al.
- Bug düzeltilince `console.log` satırlarını sil.

## Hata ayıklayıcı

Düğmeleri 5. haftanın Debugging sayfası gösteriyor. Aşağıdaki dört özellik o sayfada yok.

| Özellik | Ne yapar | Nasıl |
|---|---|---|
| Koşullu kesme noktası ("conditional breakpoint") | Yalnızca bir ifade doğru olduğunda durur, örneğin `i === text.length`. Uzun döngülerde kullan. | Kesme noktasına sağ tıkla, **Edit Breakpoint** seçeneğini seç. |
| Logpoint | Bir mesaj yazdırır ve durmaz. Kodunda bulunmayan bir `console.log` satırıdır. | Satır numarasının soluna sağ tıkla, **Add Logpoint** seçeneğini seç. İfadeleri süslü parantez içine yaz: `i is {i}`. |
| `debugger;` deyimi | Koda yazdığın bir kesme noktası. VS Code'da da tarayıcıda da çalışır. | Bir satıra `debugger;` yaz. İşin bitince sil. |
| Bir testte hata ayıklama | Bir dosyanın testlerini hata ayıklayıcıyla çalıştırır. | Dosyanın ya da test dosyasının içine tıkla, sonra bu repodaki ("repository") **Debug the tests for the open file** seçeneğini seç. |

Aynı hata ayıklayıcı tarayıcıda da var. Chrome'da DevTools'u aç ve **Sources** paneline git. Düğmelerin adları aynıdır.

## Testler

- Başarısız olan bir test, bir yeniden oluşturma senaryosudur ("reproduction").
- Geçen bir test, doğrulamadır ("Check").
- Sakladığın bir test, gelecekte aynı bug'a karşı bir bekçidir.

Tek bir test üzerinde çalışmak için `test(` kısmını `test.only(` olarak değiştir. Bir testi kısa bir süre atlamak için onu `test.skip(` olarak değiştir. İşin bitince bunları eski hâline getir.

## Girdiyi bilgisayar seçsin

Bu bölüm 5. haftanın ötesine geçiyor. Merak ediyorsan oku.

Ödevin 3. görevinde verilen üç örneğin hepsi geçer ve bug ancak büyük harf denemek aklına gelirse ortaya çıkar. Ya aklına gelmezse? Bilgisayardan senin yerine birçok girdiyi ("input") denemesini isteyebilirsin. Bunun için bir araç ailesi var ve hepsi tek bir fikri paylaşır: aklına gelmeyeni bulmak için rastgelelik kullanmak. (Stokastik ("stochastic"), "rastgelelik kullanan" anlamındaki teknik terimdir; bu yüzden tüm bunlara stokastik test ("stochastic testing") dendiğini de duyabilirsin.)

| Ad | Tek cümlede fikir |
|---|---|
| "[Fuzzing](https://en.wikipedia.org/wiki/Fuzzing)" | Bir programa çok sayıda rastgele girdi at ve çökme olup olmadığını izle. |
| "Property-based testing" | Her girdi için doğru olması gereken bir kural yazarsın; araç da bu kuralı bozan bir girdi bulmak için yüzlerce rastgele girdi dener. |
| [Mutasyon testi](https://en.wikipedia.org/wiki/Mutation_testing) ("mutation testing") | Araç kodunun içine bilerek küçük bug'lar koyar (örneğin `<` işaretini `<=` yapar) ve testlerinin bunu fark edip etmediğine bakar. Testlerini test eder. |
| [Kaos mühendisliği](https://en.wikipedia.org/wiki/Chaos_engineering) ("chaos engineering") | Büyük sistemleri olan ekipler, geri kalanının çalışmaya devam edip etmediğini görmek için sistemin parçalarını bilerek ve rastgele kapatır. |

Aşağıda, [fast-check](https://fast-check.dev/) adlı bir kütüphaneyle 3. görevdeki fonksiyona uygulanan property-based testing var. Ona hiç örnek vermiyoruz. Tek bir kural veriyoruz: büyük harfli metin ile küçük harfli metinde aynı sayıda sesli harf vardır.

```js
import { test } from "vitest";
import fc from "fast-check";
import { countVowels } from "./countVowels.js";

test("uppercase and lowercase text have the same number of vowels", () => {
  fc.assert(
    fc.property(fc.string(), (text) => {
      return countVowels(text) === countVowels(text.toLowerCase());
    })
  );
});
```

Bunu çalıştırdığında fast-check rastgele string'ler dener ve birkaç denemeden sonra şuna benzer bir şey bildirir:

```
Error: Property failed after 5 tests
Counterexample: ["O"]
Shrunk 3 time(s)
```

Araç büyük harf bug'ını kendi başına buldu. Sonra çevrimin 1. adımını yaptı: yeniden oluşturma senaryosunu tek bir harf kalana kadar küçülttü. Buna küçültme ("shrinking") denir. `"O"`, yanlış sonuç veren en küçük girdidir.

fast-check bu repoda kurulu değil. Örneği denemek için `npm install --save-dev fast-check` komutunu çalıştır ve kodu `task-3/fuzz.test.js` adıyla kaydet.

Dikkat etmen gereken bir şey: araç diğer kusuru ("defect"), yani döngüdeki `<=` işaretini bulmadı. O kusur yanlış bir sonuç vermez, bu yüzden hiçbir girdi onu gösteremez. Rastgelelik kullanan bir araç ancak bir arızaya ("failure") yol açan bir bug'ı bulabilir.

## Takıldığında

Başlamadan önce her bug'a bir süre sınırı koy. Küçük bir fonksiyon için 20 dakika iyi bir sınırdır. Süre dolduğunda yaklaşımını değiştir. Bu tabloda henüz denemediğin ilk satırı kullan.

| Dene | Nasıl |
|---|---|
| 1. adıma geri dön | Yeniden oluşturma senaryosunu küçült. Daha küçük bir girdide bug'ın saklanabileceği daha az yer vardır. |
| Bakmadığın şeylere bak | Dosya kaydedildi mi? Düzenlediğin dosyayı mı çalıştırıyorsun? Test, sandığın test mi? Değişikliğinden sonra program yeniden başladı mı? |
| Kodu yüksek sesle anlat | Her satırın ne yaptığını bir insana ya da bir lastik ördeğe anlat. Satırın ne yapması gerektiğini değil, ne yaptığını söyle. Buna [lastik ördekle hata ayıklama](https://rubberduckdebugging.com/) ("rubber duck debugging") denir. |
| Ara ver | On dakika yürü. Cevap çoğu zaman ekrandan uzaktayken gelir. |
| Yardım iste | Bir sonraki bölüme bak. |
| Yeniden yazmayı düşün | Fonksiyonu, aramaya şimdiye kadar harcadığından daha kısa sürede yeniden yazabiliyorsan ve testlerin varsa, yeniden yaz. |

## Nasıl yardım istenir

Sormadan önce şu dört şeyi hazırla:

| Ne | Ayrıntı |
|---|---|
| Amaç | Kodun ne yapması gerektiği. |
| Yeniden oluşturma senaryosu | Yanlış sonuç veren en küçük kod ve girdi. Bir insan onu kopyalayıp çalıştırabilmeli. |
| Beklenen ve gerçek sonuç | 2. adımdaki cümlen ve varsa hata mesajının tamamı. |
| Ne denediğin | Hipotezlerin ("hypotheses") ve her birinin ne gösterdiği. |

Bu dört şeyi hazırlarken çoğu zaman bug'ı kendin bulursun. Bu hazırlık, çevrimin 1. ila 4. adımlarıdır.

## Çevrimde yapay zekâ

Yapay zekâ asistanı ("AI assistant") da hata ayıklayıcı gibi bir araçtır. Hızlıdır ve bazen kendinden emin bir şekilde yanılır. Çevrim, onu nasıl kullanacağını ve nasıl doğrulayacağını söyler.

| Adım | Yapay zekânın iyi bir kullanımı | Risk |
|---|---|---|
| 1. Reproduce (yeniden oluştur) | "Hangi tür girdiler bu fonksiyonun yanlış sonuç vermesine ya da hatayla durmasına yol açabilir?" | Yok. Girdiler için daha fazla fikir her zaman işe yarar. |
| 2. State (belirt) | "Ödev şu. Bu çağrı ne döndürmeli?" | Yapay zekâ, senin vermen gereken bir kararı verir. |
| 3. Locate (yerini bul) | "Bu hata mesajını açıkla." "Bu fonksiyonu satır satır açıkla." | Açıklama yanlış olabilir. Onu hata ayıklayıcıyla doğrula. |
| 4. Predict (tahmin et) | Önce kendi tahminini ("prediction") yap. Sonra yapay zekâya onun hipotezini sor ve karşılaştır. | Önce sorarsan, kod hakkındaki kendi zihinsel modeline dair hiçbir şey öğrenmezsin. |
| 5. Fix (düzelt) | "Düzeltmem şu. Bunda ne ters gidebilir?" | Anlamadığın bir düzeltmeyi yapıştırırsın. |
| 6. Check (doğrula) | Testleri çalıştır. | Yok. Kararı testler verir; ne yapay zekâ ne de sen. |

Üç kural:

- Yapay zekâya, bir insana verdiğin dört şeyin aynısını ver: amaç, yeniden oluşturma senaryosu, beklenen ve gerçek sonuç, ne denediğin.
- Satır satır açıklayamadığın bir düzeltmeyi kabul etme.
- Düzeltmeden önce başarısız olan test şimdi geçiyorsa, düzeltme doğrudur. Bir düzeltme, yapay zekâ öyle dediği için doğru olmaz.
