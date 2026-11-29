# إعادة هيكلة الكود

> هذه ترجمة آلية لم يراجعها بعدُ قارئ لغته الأم العربية. النص الإنجليزي هو المرجع.

أن تعيد هيكلة الكود <span dir="ltr">("refactor")</span> يعني أن تغيّر طريقة كتابة الكود <span dir="ltr">("code")</span> دون أن تغيّر ما يفعله. الاسم والطريقة مأخوذان من كتاب <span dir="ltr">Martin Fowler</span> بعنوان [Refactoring](https://refactoring.com/).

قاعدتان.

1. الاختبارات <span dir="ltr">("tests")</span> أولاً. لا تُعِد هيكلة الكود إلا إذا كان يعمل وله اختبارات ناجحة. تبيّن الاختبارات هل ما زال الكود الجديد يفعل ما كان يفعله الكود القديم. ومن دونها قد ينتهي بك الأمر إلى فوضى متشابكة.
2. تغيير صغير واحد، ثم شغّل الاختبارات. إذا فشل اختبار، فالسبب هو آخر تغيير. تراجع عنه وجرّب تغييراً أصغر.

## نقطة البداية

الدالّة <span dir="ltr">("function")</span> `countVowels` من [المهمة 3](../../../../../task-3/README.md) بعد إصلاحها. تنجح الاختبارات الثمانية كلها.

```js
export function countVowels(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    const letter = text[i].toLowerCase();

    if (
      letter === "a" ||
      letter === "e" ||
      letter === "i" ||
      letter === "o" ||
      letter === "u"
    ) {
      count++;
    }
  }

  return count;
}
```

المصدر: [الأسطر من 4 إلى 22 في task-3/fixed/countVowels-minimal.js](../../../../../task-3/fixed/countVowels-minimal.js#L4-L22).

الكود يعمل. ثلاثة أشياء في طريقة كتابته يمكن أن تكون أفضل، ولكلٍّ منها خطوته.

## الخطوة 1: تتحوّل الشروط الخمسة <span dir="ltr">("conditions")</span> إلى بيانات <span dir="ltr">("data")</span>

المقارنات الخمس تقول شيئاً واحداً: «هل هذا الحرف في قائمة حروف العلّة؟» يمكن أن تكون القائمة سلسلة نصية <span dir="ltr">("string")</span>، وأن يتولّى [`includes`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes) التحقّق.

```js
const VOWELS = "aeiou";

export function countVowels(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    const letter = text[i].toLowerCase();

    if (VOWELS.includes(letter)) {
      count++;
    }
  }

  return count;
}
```

المصدر: [task-3/refactoring/step-1.js](../../../../../task-3/refactoring/step-1.js).

لم تتغيّر حلقة التكرار <span dir="ltr">("loop")</span>. شغّل الاختبارات قبل الخطوة التالية.

## الخطوة 2: يختفي الفهرس <span dir="ltr">("index")</span>

تستعمل حلقة التكرار `i` لغرض واحد: أن تصل إلى كل حرف. حلقة التكرار [`for...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) تعطي كل حرف مباشرة.

```js
const VOWELS = "aeiou";

export function countVowels(text) {
  let count = 0;

  for (const letter of text) {
    if (VOWELS.includes(letter.toLowerCase())) {
      count++;
    }
  }

  return count;
}
```

المصدر: [task-3/refactoring/step-2.js](../../../../../task-3/refactoring/step-2.js).

لا يوجد `i`، ولا <span dir="ltr">`<`</span>، ولا <span dir="ltr">`.length`</span>. الغلطة بفارق واحد <span dir="ltr">("off-by-one error")</span> التي كانت في المهمة 3 لا يمكن أن تُكتب في حلقة التكرار هذه.

## الخطوة 3: يصبح للتحقّق اسم

الشرط يجيب عن سؤال: هل هذا الحرف حرف علّة؟ وتستطيع دالّة صغيرة أن تحمل هذا السؤال اسماً لها. تُسمّى إعادة هيكلة الكود بهذه الطريقة <span dir="ltr">"[Extract Function](https://refactoring.com/catalog/extractFunction.html)"</span>، أي استخراج جزء من الكود في دالّة لها اسم.

```js
const VOWELS = "aeiou";

function isVowel(letter) {
  return VOWELS.includes(letter.toLowerCase());
}

export function countVowels(text) {
  let count = 0;

  for (const letter of text) {
    if (isVowel(letter)) {
      count++;
    }
  }

  return count;
}
```

المصدر: [task-3/refactoring/step-3.js](../../../../../task-3/refactoring/step-3.js).

صارت حلقة التكرار تُقرأ مثل الجملة التي تنفّذها تقريباً: لكل حرف في النص، إذا كان حرف علّة، فعُدّه.

## التحقّق

تُشغَّل حالات الاختبار الثماني نفسها <span dir="ltr">("test cases")</span> على كل خطوة من الخطوات الثلاث.

```bash
npm run task3:refactoring
```

```
 Test Files  1 passed (1)
      Tests  24 passed (24)
```

ثماني حالات، وثلاث نسخ، و24 نتيجة. لم تتغيّر نتيجة واحدة.

## متى تمتنع عن إعادة هيكلة الكود

- هناك اختبار يفشل. أصلِح الخطأ البرمجي <span dir="ltr">("bug")</span> أولاً.
- ليس للكود اختبارات. اكتب الاختبارات أولاً.
- أنت في منتصف إصلاح خطأ برمجي. أنهِ الإصلاح، وتأكّد من نجاح الاختبارات، ثم أعِد هيكلة الكود.
