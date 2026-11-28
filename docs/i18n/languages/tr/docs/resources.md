# Kaynaklar

> Bu sayfa bir makine çevirisidir. Ana dili Türkçe olan bir okur henüz gözden geçirmedi. Esas alınacak metin İngilizce metindir.

Tüm bağlantılar 26 Kasım 2026'da denendi.

## Bu üçüyle başla

| Kaynak | Tür | Neden |
|---|---|---|
| [A debugging manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/), Julia Evans | Makale, 5 dakika | Hata ayıklamada ("debugging") iyi olan birinin tavrını anlatan kısa bir cümle listesi. |
| [Python Tutor for JavaScript](https://pythontutor.com/javascript.html) | Araç | Küçük bir fonksiyonu ("function") yapıştır ve her adımı bir resim olarak gör: değişkenler, döngü ("loop"), çağrı yığını ("call stack"). 3. görevdeki fonksiyonla dene. |
| [Debug code with Visual Studio Code](https://code.visualstudio.com/docs/debugtest/debugging) | Dokümantasyon | Resmî sayfa. Koşullu kesme noktalarını ("conditional breakpoints") ve logpoint'leri ("logpoints"), yani programı durdurmadan mesaj yazdıran noktaları da anlatıyor. |

## Yöntem

| Kaynak | Tür | Notlar |
|---|---|---|
| [Debugging: The 9 Indispensable Rules](https://debuggingrules.com/), David Agans | Kitap | Kısa ve pratik. Web sitesinde dokuz kuralın posteri var. |
| [The Pocket Guide to Debugging](https://wizardzines.com/zines/debugging-guide/), Julia Evans | Zine (küçük, el çizimi dergi), ücretli | Elle çizilmiş sayfalar. Okuması kolay. |
| [A few debugging resources](https://jvns.ca/blog/2019/06/23/a-few-debugging-resources/), Julia Evans | Makale | Başka makalelerden oluşan bir liste. |
| [Debugging mysteries](https://mysteries.wizardzines.com/), Julia Evans | Etkileşimli | Bir sonraki adımda neye bakacağını seçtiğin küçük hata ayıklama oyunları. Konular eğitimin daha sonraki bir aşamasına ait. Yöntem aynı. |
| [How to Debug](https://blog.regehr.org/archives/199), John Regehr | Makale | Hata ayıklama için bilimsel yöntem. Yazarı bir bilgisayar bilimleri profesörü. |
| [Debugging and Profiling](https://missing.csail.mit.edu/2020/debugging-profiling/), MIT, The Missing Semester | Ders ve notlar | Eğitimin daha sonraki bir aşaması için. Varlığını bilmekte fayda var. |
| [Why Programs Fail](https://www.whyprogramsfail.com/), Andreas Zeller | Kitap | Akademik başvuru kaynağı. |
| [The Debugging Book](https://www.debuggingbook.org/), Andreas Zeller | Online kitap, ücretsiz | Hata ayıklamanın nasıl otomatikleştirileceğini gösteriyor. İleri düzey. Kod ("code") Python ile yazılmış. |

## Araçlar

| Kaynak | Tür | Notlar |
|---|---|---|
| [Node.js debugging in VS Code](https://code.visualstudio.com/docs/nodejs/nodejs-debugging) | Dokümantasyon | Node.js için ayrıntılar. |
| [Debugging Node.js](https://nodejs.org/en/learn/getting-started/debugging) | Dokümantasyon | Node.js hata ayıklayıcısının ("debugger") VS Code olmadan nasıl çalıştığı. |
| [Debug JavaScript in Chrome DevTools](https://developer.chrome.com/docs/devtools/javascript) | Öğretici | Aynı hata ayıklayıcı, tarayıcıda. Frontend haftalarında kullanacaksın. |
| [Debugging tests in Vitest](https://vitest.dev/guide/debugging) | Dokümantasyon | Bir testi ("test") hata ayıklayıcıyla çalıştırmanın yolu. |
| [The `debugger` statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger), MDN | Başvuru kaynağı | |
| [JavaScript error reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors), MDN | Başvuru kaynağı | Tanımadığın bir hata mesajını ("error message") burada ara. |
| [git bisect](https://git-scm.com/docs/git-bisect) | Dokümantasyon | Commit'lerin arasında ikili arama ("binary search"). |
| [fast-check](https://fast-check.dev/) | Kütüphane | JavaScript için property-based testing, yani her girdi ("input") için doğru olması gereken bir kural yazdığın test yöntemi. Girdileri bilgisayar seçer. [toolbox.md](toolbox.md#let-the-computer-choose-the-input) dosyasındaki örneğe bak. |
| [Stryker Mutator](https://stryker-mutator.io/) | Araç | JavaScript için mutasyon testi ("mutation testing"). Testlerini test eder. |
| [Run and debug JavaScript applications with VS Code](https://www.youtube.com/watch?v=z2EsUIJKk6o), Burke Holland | Video | 5. haftanın Debugging sayfasındaki video. |

## Başkalarından yardım

| Kaynak | Tür | Notlar |
|---|---|---|
| [How to create a minimal, reproducible example](https://stackoverflow.com/help/minimal-reproducible-example), Stack Overflow | Kılavuz | Çevrimin ("the loop") 1. adımı. Soru soranlar için yazılmış. |
| [How to Report Bugs Effectively](https://www.chiark.greenend.org.uk/~sgtatham/bugs.html), Simon Tatham | Makale | Bir bug'ı ("bug", yani yazılım hatası) başka birine nasıl anlatacağını ele alan standart metin. |
| [Rubber duck debugging](https://rubberduckdebugging.com/) | Web sitesi | Kodunu bir ördeğe anlat. |

## Bu repodaki ("repository") bug'lar

| Kaynak | Tür | Ne için |
|---|---|---|
| [Off-by-one error](https://en.wikipedia.org/wiki/Off-by-one_error), Wikipedia | Makale | 3. görev, 1. bug ve 2. bug |
| [The Floating-Point Guide](https://floating-point-gui.de/) | Web sitesi | 8. bug |
| [Heisenbug](https://en.wikipedia.org/wiki/Heisenbug), Wikipedia | Makale | Aralıklı ("intermittent") bug'lar ve adı olan başka bug'lar |
| [Delta debugging](https://en.wikipedia.org/wiki/Delta_debugging), Wikipedia | Makale | Bir yeniden oluşturma senaryosunu ("reproduction") bilgisayarın senin yerine nasıl küçültebileceği |

## Diğer alanlar

[frameworks.md](frameworks.md) dosyasına bak. Oradaki her yöntemin bir bağlantısı var.
