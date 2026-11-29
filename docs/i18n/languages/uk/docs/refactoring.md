# Рефакторинг

> Це машинний переклад, який носій мови ще не перевірив. Еталоном є англійський текст.

Робити рефакторинг ("refactor") коду ("code") означає змінювати те, як його написано, не змінюючи того, що він робить. Назва й метод походять із книжки Martin Fowler [Refactoring](https://refactoring.com/).

Два правила.

1. Спочатку тести ("test"). Робіть рефакторинг лише того коду, який працює і має тести, що проходять. Тести показують, чи новий код досі робить те саме, що й старий. Без них можна опинитися в заплутаному безладі.
2. Одна невелика зміна, а тоді запустіть тести. Якщо тест не проходить, причина в останній зміні. Скасуйте її і спробуйте меншу зміну.

## Вихідна точка

Виправлений `countVowels` із [завдання 3](../../../../../task-3/README.md). Усі вісім тестів проходять.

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

Джерело: [task-3/fixed/countVowels-minimal.js, рядки 4–22](../../../../../task-3/fixed/countVowels-minimal.js#L4-L22).

Код працює. У способі написання цього коду можна поліпшити три речі, і для кожної з них є окремий крок.

## Крок 1: п'ять умов стають даними

П'ять порівнянь зводяться до одного питання: «Чи є ця літера в списку голосних?» Цей список може бути текстовим рядком ("string"), а перевірку може виконати [`includes`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes).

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

Джерело: [task-3/refactoring/step-1.js](../../../../../task-3/refactoring/step-1.js).

Цикл ("loop") залишається без змін. Перед наступним кроком запустіть тести.

## Крок 2: індекс зникає

Цикл використовує `i` з однією метою: отримати кожну літеру. Цикл [`for...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) дає кожну літеру безпосередньо.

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

Джерело: [task-3/refactoring/step-2.js](../../../../../task-3/refactoring/step-2.js).

Тут немає ні `i`, ні `<`, ні `.length`. Помилки на одиницю ("off-by-one error") із завдання 3 у цьому циклі неможливо припуститися.

## Крок 3: перевірка отримує ім'я

Умова відповідає на питання: чи є ця літера голосною? Це питання може стати ім'ям невеликої функції ("function"). Цей рефакторинг називається "[Extract Function](https://refactoring.com/catalog/extractFunction.html)".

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

Джерело: [task-3/refactoring/step-3.js](../../../../../task-3/refactoring/step-3.js).

Тепер цикл читається майже як речення, яке він реалізує: для кожної літери тексту, якщо вона голосна, порахувати її.

## Перевірка

Для кожного з трьох кроків виконуються ті самі вісім тестових випадків.

```bash
npm run task3:refactoring
```

```
 Test Files  1 passed (1)
      Tests  24 passed (24)
```

Вісім випадків, три версії, 24 результати. Жоден не змінився.

## Коли не варто робити рефакторинг

- Тест не проходить. Спочатку виправте баг ("bug").
- Код не має тестів. Спочатку напишіть тести.
- Ви ще в процесі виправлення багу. Завершіть виправлення, переконайтеся, що тести проходять, а тоді робіть рефакторинг.
