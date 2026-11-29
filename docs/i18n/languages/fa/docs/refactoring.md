# بازآرایی کد

> این متن ترجمهٔ ماشینی است و هنوز خواننده‌ای که زبان مادری‌اش فارسی است آن را بازبینی نکرده است. متن انگلیسی مرجع است.

بازآرایی کردن («refactor») کد («code») یعنی تغییر دادن شیوهٔ نوشتن آن، بی‌آن‌که کاری که انجام می‌دهد تغییر کند. این نام و این روش از کتاب [Refactoring](https://refactoring.com/) نوشتهٔ <span dir="ltr">Martin Fowler</span> آمده‌اند.

دو قاعده.

1. اول تست‌ها («test»). فقط کدی را بازآرایی کنید که کار می‌کند و تست‌هایی دارد که قبول می‌شوند. تست‌ها نشان می‌دهند که آیا کد جدید هنوز همان کاری را می‌کند که کد قدیمی می‌کرد یا نه. بدون آن‌ها ممکن است گرفتار یک کلاف سردرگم شوید.
2. یک تغییر کوچک بدهید، بعد تست‌ها را اجرا کنید. اگر تستی شکست بخورد، علتش آخرین تغییر است. آن را پس بگیرید و تغییر کوچک‌تری را امتحان کنید.

## نقطهٔ شروع

نسخهٔ اصلاح‌شدهٔ تابع («function») `countVowels` از [تمرین ۳](../../../../../task-3/README.md). هر هشت تست قبول می‌شوند.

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

منبع: [<span dir="ltr">task-3/fixed/countVowels-minimal.js</span>، خط‌های ۴ تا ۲۲](../../../../../task-3/fixed/countVowels-minimal.js#L4-L22).

کد کار می‌کند. سه چیز در شیوهٔ نوشتن آن می‌تواند بهتر شود، و هر کدام گام خودش را دارد.

## گام ۱: پنج شرط («condition») به داده تبدیل می‌شوند

این پنج مقایسه یک چیز را می‌گویند: «آیا این حرف در فهرست حروف صدادار هست؟» این فهرست می‌تواند یک رشته («string») باشد، و [`includes`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes) می‌تواند این بررسی را انجام دهد.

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

منبع: [task-3/refactoring/step-1.js](../../../../../task-3/refactoring/step-1.js).

حلقه («loop») تغییری نکرده است. پیش از گام بعدی، تست‌ها را اجرا کنید.

## گام ۲: اندیس («index») حذف می‌شود

حلقه از `i` فقط برای یک کار استفاده می‌کند: گرفتن هر حرف. حلقهٔ [`for...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) هر حرف را مستقیم در اختیارتان می‌گذارد.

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

منبع: [task-3/refactoring/step-2.js](../../../../../task-3/refactoring/step-2.js).

نه `i` هست، نه <span dir="ltr">`<`</span> و نه <span dir="ltr">`.length`</span>. خطای off-by-one (یکی کم یا یکی زیاد) را که در تمرین ۳ بود، در این حلقه نمی‌توان نوشت.

## گام ۳: برای این بررسی نامی می‌گذاریم

شرط به یک پرسش پاسخ می‌دهد: آیا این حرف یک حرف صدادار است؟ یک تابع کوچک می‌تواند این پرسش را در نام خودش داشته باشد. به این بازآرایی «[<span dir="ltr">Extract Function</span>](https://refactoring.com/catalog/extractFunction.html)» می‌گویند.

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

منبع: [task-3/refactoring/step-3.js](../../../../../task-3/refactoring/step-3.js).

حالا حلقه تقریباً شبیه همان جمله‌ای خوانده می‌شود که این کد پیاده‌سازی می‌کند: برای هر حرفِ متن، اگر حرف صدادار است، آن را بشمار.

## بررسی

همان هشت مورد تست روی هر یک از سه گام اجرا می‌شوند.

```bash
npm run task3:refactoring
```

```
 Test Files  1 passed (1)
      Tests  24 passed (24)
```

هشت مورد تست، سه نسخه، ۲۴ نتیجه. هیچ‌کدام تغییر نکرد.

## چه وقت نباید بازآرایی کرد

- تستی شکست می‌خورد. اول باگ («bug») را اصلاح کنید.
- کد هیچ تستی ندارد. اول تست‌ها را بنویسید.
- وسط اصلاح یک باگ هستید. اصلاح را تمام کنید، ببینید که تست‌ها قبول می‌شوند، بعد بازآرایی کنید.
