# Рефакторинг

> Это машинный перевод. Его ещё не проверил носитель русского языка. Эталоном считается английский текст.

Рефакторить ("refactor") код ("code") — значит менять то, как он написан, не меняя того, что он делает. Название и метод взяты из книги [Refactoring](https://refactoring.com/), которую написал Martin Fowler.

Два правила.

1. Сначала тесты ("tests"). Рефакторьте только тот код, который работает и для которого есть проходящие тесты. Тесты показывают, делает ли новый код то же самое, что и старый. Без них код легко превратить в запутанный клубок.
2. Одно небольшое изменение, затем запустите тесты. Если тест падает, причина в последнем изменении. Отмените его и попробуйте изменение поменьше.

## Отправная точка

Исправленная функция ("function") `countVowels` из [задания 3](../../../../../task-3/README.md). Все восемь тестов проходят.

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

Исходный код: [task-3/fixed/countVowels-minimal.js, строки 4–22](../../../../../task-3/fixed/countVowels-minimal.js#L4-L22).

Код работает. В том, как он написан, можно улучшить три вещи, и у каждой свой шаг.

## Шаг 1: пять условий ("conditions") становятся данными

Все пять сравнений сводятся к одному вопросу: «Есть ли эта буква в списке гласных?» Список может быть строкой ("string"), а проверку может выполнить [`includes`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes).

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

Исходный код: [task-3/refactoring/step-1.js](../../../../../task-3/refactoring/step-1.js).

Цикл ("loop") не меняется. Перед следующим шагом запустите тесты.

## Шаг 2: индекс исчезает

Цикл использует `i` для одной цели: получить каждую букву. Цикл [`for...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) даёт каждую букву напрямую.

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

Исходный код: [task-3/refactoring/step-2.js](../../../../../task-3/refactoring/step-2.js).

Здесь нет ни `i`, ни `<`, ни `.length`. В таком цикле ошибку на единицу ("off-by-one error") из задания 3 просто невозможно допустить.

## Шаг 3: у проверки появляется имя

Условие отвечает на вопрос: гласная ли это буква? Этот вопрос можно вынести в имя небольшой функции. Такой рефакторинг называется "[Extract Function](https://refactoring.com/catalog/extractFunction.html)".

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

Исходный код: [task-3/refactoring/step-3.js](../../../../../task-3/refactoring/step-3.js).

Теперь цикл читается почти как предложение, которое он реализует: для каждой буквы текста, если она гласная, посчитать её.

## Проверка

Одни и те же восемь тест-кейсов ("test cases") запускаются для каждого из трёх шагов.

```bash
npm run task3:refactoring
```

```
 Test Files  1 passed (1)
      Tests  24 passed (24)
```

Восемь тест-кейсов, три версии, 24 результата. Ни один не изменился.

## Когда рефакторить не надо

- Есть падающий тест. Сначала исправьте баг ("bug").
- У кода нет тестов. Сначала напишите тесты.
- Вы сейчас исправляете баг. Закончите исправление, убедитесь, что тесты проходят, и потом рефакторьте.
