# المصادر

> هذه ترجمة آلية لم يراجعها بعدُ قارئ لغته الأم العربية. النص الإنجليزي هو المرجع.

جرى التحقّق من جميع الروابط في 26 نوفمبر/تشرين الثاني 2026.

## ابدأ بهذه المصادر الثلاثة

| المصدر | النوع | لماذا |
|---|---|---|
| <span dir="ltr">[A debugging manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/)</span>، <span dir="ltr">Julia Evans</span> | مقالة، 5 دقائق | قائمة قصيرة من العبارات عن طريقة تفكير من يتقن تصحيح الأخطاء <span dir="ltr">("debugging")</span>. |
| <span dir="ltr">[Python Tutor for JavaScript](https://pythontutor.com/javascript.html)</span> | أداة | ألصِق دالّة <span dir="ltr">("function")</span> صغيرة وشاهد كل خطوة على شكل صورة: المتغيّرات، وحلقة التكرار <span dir="ltr">("loop")</span>، ومكدّس الاستدعاءات <span dir="ltr">("call stack")</span>. جرّب الأداة على دالّة المهمة 3. |
| <span dir="ltr">[Debug code with Visual Studio Code](https://code.visualstudio.com/docs/debugtest/debugging)</span> | توثيق | الصفحة الرسمية. وفيها نقاط التوقّف الشرطية <span dir="ltr">("conditional breakpoints")</span>، والنقاط التي تطبع رسالة ولا توقف البرنامج <span dir="ltr">("logpoints")</span>. |

## الطريقة

| المصدر | النوع | ملاحظات |
|---|---|---|
| <span dir="ltr">[Debugging: The 9 Indispensable Rules](https://debuggingrules.com/)</span>، <span dir="ltr">David Agans</span> | كتاب | قصير وعملي. وفي موقع الكتاب ملصق بالقواعد التسع. |
| <span dir="ltr">[The Pocket Guide to Debugging](https://wizardzines.com/zines/debugging-guide/)</span>، <span dir="ltr">Julia Evans</span> | كتيّب مرسوم صغير <span dir="ltr">("zine")</span>، مدفوع | صفحات مرسومة، سهلة القراءة. |
| <span dir="ltr">[A few debugging resources](https://jvns.ca/blog/2019/06/23/a-few-debugging-resources/)</span>، <span dir="ltr">Julia Evans</span> | مقالة | قائمة بمقالات أخرى. |
| <span dir="ltr">[Debugging mysteries](https://mysteries.wizardzines.com/)</span>، <span dir="ltr">Julia Evans</span> | تفاعلي | ألعاب صغيرة لتصحيح الأخطاء، تختار فيها ما تنظر إليه بعد ذلك. مواضيعها لمرحلة لاحقة من البرنامج التدريبي. والطريقة هي نفسها. |
| <span dir="ltr">[How to Debug](https://blog.regehr.org/archives/199)</span>، <span dir="ltr">John Regehr</span> | مقالة | المنهج العلمي في تصحيح الأخطاء، بقلم أستاذ في علوم الحاسوب. |
| <span dir="ltr">[Debugging and Profiling](https://missing.csail.mit.edu/2020/debugging-profiling/)</span>، MIT، <span dir="ltr">The Missing Semester</span> | محاضرة وملاحظات | لمرحلة لاحقة من البرنامج التدريبي. من المفيد أن تعرف بهذه المحاضرة. |
| <span dir="ltr">[Why Programs Fail](https://www.whyprogramsfail.com/)</span>، <span dir="ltr">Andreas Zeller</span> | كتاب | المرجع الأكاديمي. |
| <span dir="ltr">[The Debugging Book](https://www.debuggingbook.org/)</span>، <span dir="ltr">Andreas Zeller</span> | كتاب على الإنترنت، مجاني | يشرح كيف يمكن أتمتة تصحيح الأخطاء. مستواه متقدّم. والكود <span dir="ltr">("code")</span> فيه مكتوب بلغة Python. |

## الأدوات

| المصدر | النوع | ملاحظات |
|---|---|---|
| <span dir="ltr">[Node.js debugging in VS Code](https://code.visualstudio.com/docs/nodejs/nodejs-debugging)</span> | توثيق | تفاصيل خاصة بـ Node.js. |
| <span dir="ltr">[Debugging Node.js](https://nodejs.org/en/learn/getting-started/debugging)</span> | توثيق | كيف يعمل مصحّح الأخطاء <span dir="ltr">("debugger")</span> في Node.js دون <span dir="ltr">VS Code</span>. |
| <span dir="ltr">[Debug JavaScript in Chrome DevTools](https://developer.chrome.com/docs/devtools/javascript)</span> | درس تطبيقي | مصحّح الأخطاء نفسه، في المتصفّح. ستستعمله في أسابيع الواجهة الأمامية <span dir="ltr">("frontend")</span>. |
| <span dir="ltr">[Debugging tests in Vitest](https://vitest.dev/guide/debugging)</span> | توثيق | كيف تشغّل اختباراً <span dir="ltr">("test")</span> باستعمال مصحّح الأخطاء. |
| <span dir="ltr">[The `debugger` statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger)</span>، MDN | مرجع | |
| <span dir="ltr">[JavaScript error reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors)</span>، MDN | مرجع | ابحث فيه عن رسالة خطأ <span dir="ltr">("error message")</span> لا تعرفها. |
| <span dir="ltr">[git bisect](https://git-scm.com/docs/git-bisect)</span> | توثيق | بحث ثنائي <span dir="ltr">("binary search")</span> عبر التغييرات المسجّلة في Git <span dir="ltr">("commits")</span>. |
| [fast-check](https://fast-check.dev/) | مكتبة | تطبّق في JavaScript ما يسمّى <span dir="ltr">property-based testing</span>: اختبار تكتب فيه قاعدة تصحّ لكل مُدخل <span dir="ltr">("input")</span>، وتجرّب الأداة مئات المُدخلات العشوائية. الحاسوب هو الذي يختار المُدخلات. انظر المثال في [الملف toolbox.md](toolbox.md#دع-الحاسوب-يختار-المُدخل-input). |
| <span dir="ltr">[Stryker Mutator](https://stryker-mutator.io/)</span> | أداة | تطبّق في JavaScript ما يسمّى <span dir="ltr">mutation testing</span>: اختبار يضع أخطاء برمجية <span dir="ltr">("bugs")</span> صغيرة في الكود عمداً ليرى هل تلاحظها الاختبارات. فهي تختبر اختباراتك. |
| <span dir="ltr">[Run and debug JavaScript applications with VS Code](https://www.youtube.com/watch?v=z2EsUIJKk6o)</span>، <span dir="ltr">Burke Holland</span> | فيديو | الفيديو الموجود في صفحة Debugging من الأسبوع 5. |

## مساعدة من الآخرين

| المصدر | النوع | ملاحظات |
|---|---|---|
| <span dir="ltr">[How to create a minimal, reproducible example](https://stackoverflow.com/help/minimal-reproducible-example)</span>، <span dir="ltr">Stack Overflow</span> | دليل | الخطوة 1 من دورة تصحيح الأخطاء <span dir="ltr">("the loop")</span>، مكتوبة لمن يطرح الأسئلة. |
| <span dir="ltr">[How to Report Bugs Effectively](https://www.chiark.greenend.org.uk/~sgtatham/bugs.html)</span>، <span dir="ltr">Simon Tatham</span> | مقالة | النص المرجعي عن الطريقة التي تُخبر بها شخصاً آخر بخطأ برمجي. |
| <span dir="ltr">[Rubber duck debugging](https://rubberduckdebugging.com/)</span> | موقع | اشرح كودك لبطة. |

## الأخطاء البرمجية في هذا المستودع <span dir="ltr">("repository")</span>

| المصدر | النوع | يفيد في |
|---|---|---|
| <span dir="ltr">[Off-by-one error](https://en.wikipedia.org/wiki/Off-by-one_error)</span>، Wikipedia | مقالة | المهمة 3، والخطأ البرمجي 1، والخطأ البرمجي 2 |
| <span dir="ltr">[The Floating-Point Guide](https://floating-point-gui.de/)</span> | موقع | الخطأ البرمجي 8 |
| <span dir="ltr">[Heisenbug](https://en.wikipedia.org/wiki/Heisenbug)</span>، Wikipedia | مقالة | الأخطاء البرمجية المتقطّعة <span dir="ltr">("intermittent")</span>، وأخطاء برمجية أخرى لها أسماء |
| <span dir="ltr">[Delta debugging](https://en.wikipedia.org/wiki/Delta_debugging)</span>، Wikipedia | مقالة | كيف يستطيع الحاسوب أن يصغّر لك حالة إعادة إنتاج الخطأ <span dir="ltr">("reproduction")</span> |

## المجالات الأخرى

انظر [الملف frameworks.md](frameworks.md). لكل طريقة فيه رابط.
