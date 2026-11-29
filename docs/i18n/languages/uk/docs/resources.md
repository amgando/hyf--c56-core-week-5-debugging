# Ресурси

> Це машинний переклад, який носій мови ще не перевірив. Еталоном є англійський текст.

Усі посилання перевірено 26 листопада 2026 року.

## Почніть із цих трьох

| Ресурс | Тип | Чому |
|---|---|---|
| [A debugging manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/), Julia Evans | Стаття, 5 хвилин | Короткий список тверджень про те, як ставиться до справи людина, яка добре налагоджує код ("code"). |
| [Python Tutor for JavaScript](https://pythontutor.com/javascript.html) | Інструмент | Вставте невелику функцію ("function") і подивіться на кожен крок у вигляді малюнка: змінні, цикл ("loop"), стек викликів ("call stack"). Спробуйте на функції із завдання 3. |
| [Debug code with Visual Studio Code](https://code.visualstudio.com/docs/debugtest/debugging) | Документація | Офіційна сторінка. На ній описано умовні точки зупину ("conditional breakpoint") і точки логування ("logpoint"). |

## Метод

| Ресурс | Тип | Примітки |
|---|---|---|
| [Debugging: The 9 Indispensable Rules](https://debuggingrules.com/), David Agans | Книжка | Коротка й практична. На вебсайті є плакат із дев'ятьма правилами. |
| [The Pocket Guide to Debugging](https://wizardzines.com/zines/debugging-guide/), Julia Evans | Зін ("zine"), платний | Мальовані сторінки, які легко читати. |
| [A few debugging resources](https://jvns.ca/blog/2019/06/23/a-few-debugging-resources/), Julia Evans | Стаття | Список інших статей. |
| [Debugging mysteries](https://mysteries.wizardzines.com/), Julia Evans | Інтерактивний ресурс | Невеликі ігри з налагодження ("debugging"), у яких ви вибираєте, на що подивитися далі. Теми розраховані на пізніший етап програми. Метод той самий. |
| [How to Debug](https://blog.regehr.org/archives/199), John Regehr | Стаття | Науковий метод у налагодженні, як його описує професор комп'ютерних наук. |
| [Debugging and Profiling](https://missing.csail.mit.edu/2020/debugging-profiling/), MIT, The Missing Semester | Лекція й конспект | Для пізнішого етапу програми. Варто знати, що такий матеріал існує. |
| [Why Programs Fail](https://www.whyprogramsfail.com/), Andreas Zeller | Книжка | Основне академічне джерело. |
| [The Debugging Book](https://www.debuggingbook.org/), Andreas Zeller | Онлайн-книжка, безкоштовна | Показує, як автоматизувати налагодження. Для поглибленого рівня. Код написано мовою Python. |

## Інструменти

| Ресурс | Тип | Примітки |
|---|---|---|
| [Node.js debugging in VS Code](https://code.visualstudio.com/docs/nodejs/nodejs-debugging) | Документація | Подробиці щодо Node.js. |
| [Debugging Node.js](https://nodejs.org/en/learn/getting-started/debugging) | Документація | Як працює налагоджувач ("debugger") Node.js без VS Code. |
| [Debug JavaScript in Chrome DevTools](https://developer.chrome.com/docs/devtools/javascript) | Навчальний посібник | Той самий налагоджувач у браузері. Ви користуватиметеся ним на тижнях, присвячених фронтенду. |
| [Debugging tests in Vitest](https://vitest.dev/guide/debugging) | Документація | Як запустити тест ("test") у налагоджувачі. |
| [The `debugger` statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger), MDN | Довідник | |
| [JavaScript error reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors), MDN | Довідник | Знайдіть повідомлення про помилку ("error message"), яке вам незнайоме. |
| [git bisect](https://git-scm.com/docs/git-bisect) | Документація | Бінарний пошук ("binary search") серед ваших комітів. |
| [fast-check](https://fast-check.dev/) | Бібліотека | Тестування на основі властивостей ("property-based testing") для JavaScript. Вхідні дані ("input") вибирає комп'ютер. Дивіться приклад у [toolbox.md](toolbox.md#нехай-вхідні-дані-input-обирає-компютер). |
| [Stryker Mutator](https://stryker-mutator.io/) | Інструмент | Мутаційне тестування ("mutation testing") для JavaScript. Воно тестує ваші тести. |
| [Run and debug JavaScript applications with VS Code](https://www.youtube.com/watch?v=z2EsUIJKk6o), Burke Holland | Відео | Відео зі сторінки Debugging 5-го тижня. |

## Допомога від інших людей

| Ресурс | Тип | Примітки |
|---|---|---|
| [How to create a minimal, reproducible example](https://stackoverflow.com/help/minimal-reproducible-example), Stack Overflow | Посібник | Крок 1 кола, написаний для людей, які ставлять запитання. |
| [How to Report Bugs Effectively](https://www.chiark.greenend.org.uk/~sgtatham/bugs.html), Simon Tatham | Стаття | Класичний текст про те, як розповісти іншій людині про баг ("bug"). |
| [Rubber duck debugging](https://rubberduckdebugging.com/) | Вебсайт | Поясніть свій код качці. |

## Баги в цьому репозиторії ("repository")

| Ресурс | Тип | Стосується |
|---|---|---|
| [Off-by-one error](https://en.wikipedia.org/wiki/Off-by-one_error), Wikipedia | Стаття | Завдання 3, баг 1 і баг 2 |
| [The Floating-Point Guide](https://floating-point-gui.de/) | Вебсайт | Баг 8 |
| [Heisenbug](https://en.wikipedia.org/wiki/Heisenbug), Wikipedia | Стаття | Переривчасті ("intermittent") баги та інші баги, які мають власні назви |
| [Delta debugging](https://en.wikipedia.org/wiki/Delta_debugging), Wikipedia | Стаття | Як комп'ютер може зменшити сценарій відтворення ("reproduction") за вас |

## Інші галузі

Дивіться [frameworks.md](frameworks.md). Там у кожного методу є посилання.
