# Turkish glossary

This glossary fixes the Turkish word for each term, so that every Turkish page uses the same word for the same term.

| English term | Turkish word | Note |
|---|---|---|
| debugging | hata ayıklama | Fixed compound. "hata" alone means error, never bug. |
| debug (verb) | hata ayıklamak | "debug the tests" → "testlerde hata ayıklamak". VS Code option names stay English. |
| bug | bug | Keep the English word. Apostrophe before suffixes: bug'ı, bug'lar, bug'ın. First use: bug (yazılım hatası). The Turkish word is the English word, so the English is not repeated in quotes (TRANSLATING.md, rule 4). Never "böcek" (insect). Never "hata" (that is error). |
| debugger | hata ayıklayıcı | |
| code | kod | |
| repository | repo | Treated as a Turkish word, no apostrophe: repoda, repodaki, repoyla (as on the main page). Not "depo". |
| function | fonksiyon | |
| test | test | Turkish word, no apostrophe: testi, testler, testini. No gloss. The Turkish word is the English word, so the English is not repeated in quotes (TRANSLATING.md, rule 4). |
| test file | test dosyası | |
| test case | test vakası | First use on a page: test vakası ("test case"). Forms: test vakasını, test vakaları. Not "test örneği": it reads as a sample test. "senaryo" is reserved for reproduction, and "durum" is state. |
| input | girdi | |
| output | çıktı | |
| error | hata | Different word from bug. "stop with an error" → "hatayla durmak" (main page). |
| error message | hata mesajı | |
| throw (an error) | hata fırlatmak | |
| crash | çökme, çökmek | Not "arıza" (failure), not "hata" (error). |
| mistake | yanlışlık | As on the main page: "Kusur, koddaki bir yanlışlıktır." Keeps "hata" for error. |
| off-by-one error | off-by-one hatası | First use: off-by-one hatası ("off-by-one error"), yani bir adım fazla ya da eksik. Bug zoo type "Off by one" → "Off-by-one". |
| loop (in code) | döngü | Only for loops in code: `for` döngüsü, `for...of` döngüsü. Never for the six-step method. |
| the loop (the six-step method) | çevrim | Never "döngü". Do not write "çevrim içi" (online) or "çevrimdışı" (offline) on any page; write "online", so "çevrim" never appears in a second meaning. |
| pass (one time around the loop, or through a code loop) | tur | "bir tur daha at", "döngünün fazladan turu". Different from a test that passes (geçmek). |
| step | adım | See Fixed phrases for "Step N". |
| string | string | Keep the English word. Apostrophe before suffixes: string'i, string'ler. The English name is not repeated at first use, since the word is the same. Not "dize", not "karakter dizisi" ("dizi" is array). "metin" is only for "text". |
| array | dizi | Second meaning "TV series"; context makes it clear. |
| index | indeks | Not "dizin": in Turkish computing "dizin" means directory. |
| item (of a list or array) | eleman | "tek eleman, ilk eleman, son eleman". |
| list | liste | |
| letter | harf | |
| vowel | sesli harf | Not "ünlü": it also means "famous". |
| uppercase / lowercase | büyük harf / küçük harf | |
| mixed case | büyük ve küçük harf karışık | |
| empty string | boş string | |
| number / decimal number | sayı / ondalık sayı | |
| floating point | kayan nokta | "kayan noktalı sayı". The title "The Floating-Point Guide" stays English. |
| shared reference | paylaşılan referans | Bug 5. "Two names for one array" → "Tek bir dizi için iki ad". |
| assumption | varsayım | Bug 3: "Veri hakkında bir varsayım içeren başlangıç değeri". |
| start value | başlangıç değeri | |
| sort / sorted | sıralamak / sıralı | |
| admin | admin | Apostrophe before suffixes: admin'i. |
| variable | değişken | |
| value | değer | |
| data | veri | |
| line (of code) | satır | "satır numarası". |
| column | sütun | |
| call | çağrı / çağırmak | |
| return (a value) | döndürmek | "`2` döndürür". |
| type (of a value, an error or a bug) | tür | "hata türü", "bug türü". Use "tür" throughout, not "tip". |
| operation | işlem | |
| expression | ifade | |
| statement | deyim | "ifade" is expression. |
| condition (in code) | koşul | "`if` koşulu". Bug 6: "Yanlış sırada koşullar". |
| condition (medical, differential diagnosis) | hastalık | frameworks.md: "olası hastalıkları listeler". Never "koşul" here. |
| comparison / compare | karşılaştırma / karşılaştırmak | |
| branch (in code) | dal | Not in the seven pages. A Git branch stays "branch". |
| assertion | assertion | Stays English. Plain description if needed: testte doğru olması beklenen ifade. Not "doğrulama" (that is check). `AssertionError` is code. |
| edge case | uç durum | Not in the seven pages. Fixed compound; "durum" alone is state. |
| special case | özel durum | Fixed compound; "durum" alone is state. |
| spec | spesifikasyon | Not in the seven pages. First use: spesifikasyon ("spec"). |
| internal state | iç durum | |
| state (of a program) | durum | Different from the step name State (belirt). |
| set state artificially | programın durumunu elle değiştirmek | As on the main page. Not "yapay bir durum". |
| encapsulate | kapsüllemek | |
| abstraction | soyutlama | |
| implementation details | iç işleyiş ayrıntıları | As on the main page. Not implementasyon: a loanword a beginner may not know. |
| systems thinking | sistem düşüncesi | |
| way of thinking | düşünme biçimi | As on the main page. |
| posture | bir soruna yaklaşma tarzı | As on the main page. Not "duruş" or "tutum", which can read as a political or moral position. |
| visibility | görünürlük | Seeing what the running program does. Not eyesight, not a vision for the future. |
| control | kontrol | Being able to make the system do what you want. Never use "kontrol" for check. The DMAIC step Control is "kontrol et" (main page). |
| check (step 6, and "the check") | doğrulama / doğrulamak | As on the main page. For the everyday verb "check" elsewhere, use "bakmak" or "emin olmak", not "kontrol etmek". |
| reproduce (a bug) | yeniden oluşturmak | Make the bug happen again, on purpose. Not "çoğaltmak" (multiply, copy). Not "reprodüksiyon" (art copy, biology). |
| reproduction | yeniden oluşturma senaryosu | The case you keep: this input, these steps, this wrong result. Often a test. Not the act of reproducing. "Make the reproduction smaller" → "Yeniden oluşturma senaryosunu küçült". |
| minimal reproduction | en küçük yeniden oluşturma senaryosu | The Stack Overflow title "How to create a minimal, reproducible example" stays English. |
| intermittent | aralıklı | Main page gloss: "bir durup bir başlayan", like a light that flickers ("yanıp sönen bir ışık"). |
| non-deterministic | deterministik olmayan | |
| fuzzing | fuzzing | Stays English. Verb "fuzz etmek". |
| hypothesis | hipotez | "hipotez kurmak". |
| prediction / predict | tahmin / tahmin etmek | Only for prediction. Never for expected, guess or estimation. |
| expected (result, value) | beklenen (sonuç, değer) | Different from prediction (tahmin). "I expected X" → "X bekliyordum". |
| actual (result) | gerçek (sonuç) | As on the main page. |
| unexpected | beklenmedik | "beklendiği gibi davranmıyor" for "does not behave as expected". |
| guess ("my own guess") | kendi kafamdan (bir değer) | the-loop.md step 2. Keeps "tahmin" for prediction only. |
| defect | kusur | A mistake in the code, whether or not it gives a wrong result. |
| failure | arıza | A wrong result that you can see. For "not succeeding" in general use "başarısızlık" (main page: "Başarısız bir doğrulama, başarısızlık değildir."). |
| pass (of a test) | geçmek | "test geçiyor", "geçen test". |
| fail (of a test) | başarısız olmak | "başarısız test", "başarısız olan test". Not "arıza". |
| an input that fails | yanlış sonuç veren bir girdi | The program gives the wrong result, not the input. As on the main page. |
| every bug fails every time | her bug, testini her çalıştırdığında kendini gösterir | As on the main page. Never "bug başarısız olur". |
| break (your code, a function) | yanlış sonuç vermesine ya da hatayla durmasına yol açmak | As on the main page. Not "kırmak" (physical damage). For a rule: "kuralı bozan girdi". |
| binary search | ikili arama | |
| search space | arama alanı | As on the main page. |
| location (of a bug) | konum | As on the main page ("**Konum.**"). |
| position (in a string) | konum | Same word the main page uses ("sonundan bir sonraki konumu"). Context separates it from location. |
| log | log kaydı | For a line of code that logs: "`console.log` satırı". The week 5 page name Logging stays English. |
| label (in `console.log`) | etiket | |
| braces | süslü parantez | |
| breakpoint | kesme noktası | Word used in Microsoft's Turkish docs. Not "kırılma noktası" (turning point). |
| conditional breakpoint | koşullu kesme noktası | |
| logpoint | logpoint | Stays English. First use: logpoint (programı durdurmadan mesaj yazdıran nokta). The Turkish word is the English word, so the English is not repeated in quotes (TRANSLATING.md, rule 4). |
| `debugger;` statement | `debugger;` deyimi | |
| stack trace | yığın izi | First use: yığın izi ("stack trace"). Turkish developers also say "stack trace". |
| call stack | çağrı yığını | The panel name stays English: "Call Stack paneli". |
| watch (values in the debugger) | izlemek | The panel name stays English: "Watch paneli". Different from "What to watch for" (see Fixed phrases). |
| step over | Step Over | Stays English (button name). |
| step into | Step Into | Stays English (button name). |
| Continue (button) | Continue | Stays English (button name). |
| step through (the code) | adım adım ilerlemek | Main page: "her seferinde bir satır ilerlersin". |
| panel | panel | Turkish word, no apostrophe: "Run and Debug panelini". |
| highlighted (line) | vurgulanmış | |
| alert (in VS Code) | uyarı | The alert text "open an editor" stays English. |
| skip (a test) | atlamak | |
| fix (noun / verb) | düzeltme / düzeltmek | The step name Fix stays English. |
| change (noun) | değişiklik | |
| undo | geri almak | Reserved for undo. See rollback. |
| commit | commit | Stays English. "commit etmek", "commit'ler". |
| commit message | commit mesajı | |
| version | sürüm | |
| install | kurmak | "fast-check bu repoda kurulu değil". |
| library | kütüphane | |
| tool | araç | |
| feature | özellik | Reserved for feature. See property-based testing. |
| script | script | Stays English. Apostrophe: script'i, script'ler. |
| environment | ortam | |
| browser | tarayıcı | |
| frontend | frontend | Stays English. |
| documentation | dokümantasyon | |
| proof | kanıt | "Amaç: kanıt." |
| refactoring / refactor | refactoring / refactor etmek | Stays English. First use: refactoring (kodun ne yaptığını değiştirmeden nasıl yazıldığını değiştirme). The Turkish word is the English word, so the English is not repeated in quotes (TRANSLATING.md, rule 4). Apostrophe: refactoring'den. "yeniden yapılandırma" also means debt restructuring; do not use it. |
| Extract Function | Extract Function | Stays English (name of a refactoring in Fowler's catalogue). |
| rewrite | yeniden yazmak | As on the main page. |
| overhaul | baştan elden geçirmek | |
| data structures | veri yapıları | |
| stable testing | güvenilir testler | Tests that pass and can be trusted. Not "kararlı", which is used for a stable release. |
| tangled mess | içinden çıkılmaz bir karmaşa | Author's image. Same wording on task-3 and refactoring pages. |
| hood (of a car) | kaput | Author's image, as on the main page: "Programının kaputunu açarlar". |
| mechanic | tamirci | As on the main page. |
| property-based testing | property-based testing | Stays English. First use, plain description: her girdi için doğru olması gereken bir kural yazdığın test yöntemi. "özellik tabanlı test" would share "özellik" with feature. |
| property (the rule in property-based testing) | kural | The English page calls it "a rule". |
| mutation testing | mutasyon testi | |
| chaos engineering | kaos mühendisliği | |
| stochastic testing | stokastik test | The page explains "stochastic": "rastgelelik kullanan". |
| random / randomness | rastgele / rastgelelik | |
| shrinking | küçültme | First use: küçültme ("shrinking"). Same verb as "make the reproduction smaller" (küçült). |
| counterexample | karşı örnek | Appears only in tool output, which stays English. |
| timeboxing | timeboxing | Stays English. First use, plain description: bir işe önceden süre sınırı koymak. |
| time limit | süre sınırı | |
| rubber duck debugging | lastik ördekle hata ayıklama | First use with the English term in quotes. |
| rubber duck | lastik ördek | |
| goal | amaç | Not "hedef": the main page uses "hedef" for target. |
| target (of the fix) | hedef | As on the main page. |
| AI / AI assistant | yapay zekâ / yapay zekâ asistanı | With â, as on the main page. |
| model of the code | kod hakkındaki zihinsel model | |
| expert / novice | uzman / yeni başlayan | Not "acemi": it can read as clumsy, and the readers are adults. |
| troubleshooting | sorun giderme | |
| causality | nedensellik | |
| minutiae | ince ayrıntılar | The English page explains the word "minutiae". Keep "minutiae" in quotes with the Turkish explanation, so nothing is left out. |
| scientific method | bilimsel yöntem | As on the main page. |
| observe / observation | gözlemlemek / gözlem | |
| experiment | deney | |
| conclusion (scientific method) | sonuç | As on the main page. "sonuç" is also result; use it for conclusion only in the method-step tables. |
| Pólya's four steps | Anla, plan yap, planı uygula, geriye bak | As on the main page. |
| Scientific method steps | Gözlem, soru, hipotez, tahmin, deney, sonuç | As on the main page; "Question" → "soru". |
| OODA steps | Gözlemle, durumu değerlendir, karar ver, harekete geç | As on the main page. "Observe again" → "yeniden gözlemle". |
| PDCA steps | Planla, uygula, doğrula, önlem al | As on the main page. "Check" here is "doğrula", same as step 6. |
| DMAIC steps | Tanımla, ölç, analiz et, iyileştir, kontrol et | As on the main page. |
| orient (OODA) | durumu değerlendirmek | Not "yönelmek" (turn to face a direction). |
| look back (Pólya, and after step 6) | geriye bakmak | "geriye bakma adımı". |
| where else? | başka nerede? | As on the main page: "bu bug başka nerede var?" |
| root cause | kök neden | |
| cause and effect | neden-sonuç | "neden-sonuç zinciri". |
| infection (Zeller) | enfeksiyon | First use: enfeksiyon ("infection"). Verb: "durumu enfekte etmek". |
| contain (the problem, 8D step D3) | sınırlamak | "sorunu sınırla". |
| damage | zarar | "önce zararı durdur". Not "hasar" (physical damage). |
| rollback | rollback | Stays English. First use, plain description: son çalışan sürüme geri dönmek. "geri alma" is reserved for undo. |
| production (software) | canlı ortam | First use: canlı ortam ("production"). "üretim" is manufacturing. |
| manufacturing | üretim | As on the main page. |
| incident response | olay müdahalesi | Always the full compound: "olay" alone is event ("olayların sırası"). |
| postmortem | postmortem | Stays English. Never "otopsi". |
| blameless postmortem | suçlamasız postmortem | |
| differential diagnosis | ayırıcı tanı | As on the main page. |
| symptom | belirti | |
| fishbone diagram | balık kılçığı diyagramı | "Ishikawa diagram" stays English as a name. |
| belt (Six Sigma) | kuşak | yeşil kuşak, kara kuşak, usta kara kuşak. "siyah kuşak" is also used. |
| process | süreç | |
| maturity | olgunluk | CMMI: "olgunluk seviyesi". |
| "is / is not" table (Kepner-Tregoe) | "is / is not" tablosu | Column headings: "Olan" / "Olmayan". |
| divide and conquer | böl ve yönet | Agans rule 4. |
| audit trail | denetim izi | Agans rule 6. |
| estimation (Agile) | tahminleme | Agile usage. Always the "-leme" form, so it never reads as "tahmin" (prediction). |
| prioritization | önceliklendirme | |
| slicing | dilimleme | |
| habit | alışkanlık | |
| milestone | kilometre taşı | As on the main page. |
| bug report | bug raporu | |
| assignment | ödev | As on the main page. |
| task (of the assignment) | görev | "3. görev". |
| main page | ana sayfa | |
| bug zoo | bug hayvanat bahçesi | As on the main page. The folder name `bug-zoo/` stays. |
| hint | ipucu | |
| solution | çözüm | Folder name `solutions/` stays. |
| answer | cevap | |
| article | makale | |
| book / online book | kitap / online kitap | Not "çevrim içi kitap" (see the loop). |
| tutorial | öğretici | |
| reference (MDN) | başvuru kaynağı | |
| guide | kılavuz | |
| zine | zine | Stays English. First use, plain description: küçük, el çizimi dergi. |
| interactive | etkileşimli | |
| lecture | ders | |
| paid / free | ücretli / ücretsiz | |
| Reproduce (step 1) | Reproduce | Stays English. Gloss once per page: "yeniden oluştur". |
| State (step 2) | State | Stays English. Gloss once per page: "belirt". Not "durum". |
| Locate (step 3) | Locate | Stays English. Gloss once per page: "yerini bul". |
| Predict (step 4) | Predict | Stays English. Gloss once per page: "tahmin et". |
| Fix (step 5) | Fix | Stays English. Gloss once per page: "düzelt". |
| Check (step 6) | Check | Stays English. Gloss once per page: "doğrula". |

## Stays in English everywhere

- Code, commands, and file and folder names.
- VS Code button, panel and option names: Run and Debug, Variables, Watch, Call Stack, Debug Console, Step Over, Step Into, Continue, Edit Breakpoint, Add Logpoint, Debug the open file, Debug the tests for the open file, the labels "Block" and "Local", the alert "open an editor". Chrome DevTools names: Sources.
- Names of people: George Pólya, John Boyd, Walter Shewhart, W. Edwards Deming, Martin Fowler, Julia Evans, Andreas Zeller, David Agans, and every other name.
- Names of methods and tools: How to Solve It, OODA loop, PDCA, DMAIC, Six Sigma, Five whys, A3, 8D, Kepner-Tregoe, Ishikawa, CMMI, Causal Analysis and Resolution, TRAFFIC, Agile, Extract Function, Heisenbug, Delta debugging, HackYourFuture, Node.js, Git, VS Code, Vitest, fast-check, Stryker Mutator, Python Tutor.
- The step names Reproduce, State, Locate, Predict, Fix, Check.
- The title of the assignment task, "Debug and Fix the Logic", and the week 5 page names: Problem solving, Basic algorithms, Logging, Debugging, Unit testing, AI, code quality & hallucinations.
- Titles of the books, articles, videos and websites that the links point to.
- Suffixes go after an apostrophe: VS Code'da, Pólya'nın, bug'ı. On code in backticks, add a Turkish noun and put the suffix on it: `countVowels.js` dosyasında, `i` değişkeni.

## Fixed phrases

- Quote line under each title: `> Bu sayfa bir makine çevirisidir. Ana dili Türkçe olan bir okur henüz gözden geçirmedi. Esas alınacak metin İngilizce metindir.`
- "Step N": in a heading, "N. adım: Reproduce" (for example "## 1. adım: Reproduce"). In running text, "N. adım" or "çevrimin N. adımı". As a table column header, "Adım".
- "Task N", "week N", "Bug N": "N. görev", "N. hafta", "N. bug".
- "Hint": "İpucu"
- "Answer": "Cevap"
- "Solutions": "Çözümler"
- "What to watch for:": "Dikkat etmen gerekenler:"
- "Goal:": "Amaç:"
- "Questions to ask:": "Sorman gereken sorular:"
- "How to do it:": "Nasıl yapılır:"
- "Rules:": "Kurallar:"
- "I expected X. I got Y.": "X bekliyordum. Y aldım."
- "Does the test that failed now pass?": "Düzeltmeden önce başarısız olan test şimdi geçiyor mu?"
