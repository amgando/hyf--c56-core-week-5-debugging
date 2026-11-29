# Материалы

> Это машинный перевод. Его ещё не проверил носитель русского языка. Эталоном считается английский текст.

Все ссылки проверены 26 ноября 2026 года.

## Начните с этих трёх

| Материал | Тип | Зачем |
|---|---|---|
| [A debugging manifesto](https://jvns.ca/blog/2022/12/08/a-debugging-manifesto/), Julia Evans | Статья, 5 минут | Короткий список тезисов о настрое того, кто хорошо отлаживает код ("code"). |
| [Python Tutor for JavaScript](https://pythontutor.com/javascript.html) | Инструмент | Вставьте небольшую функцию ("function") и посмотрите на каждый шаг выполнения в виде картинки: переменные ("variables"), цикл ("loop"), стек вызовов ("call stack"). Попробуйте на функции из задания 3. |
| [Debug code with Visual Studio Code](https://code.visualstudio.com/docs/debugtest/debugging) | Документация | Официальная страница. На ней описаны условные точки останова ("conditional breakpoints") и точки логирования ("logpoints"). |

## Метод

| Материал | Тип | Примечания |
|---|---|---|
| [Debugging: The 9 Indispensable Rules](https://debuggingrules.com/), David Agans | Книга | Короткая и практичная. На сайте есть плакат с девятью правилами. |
| [The Pocket Guide to Debugging](https://wizardzines.com/zines/debugging-guide/), Julia Evans | Зин ("zine"), платный | Рисованные страницы, легко читаются. |
| [A few debugging resources](https://jvns.ca/blog/2019/06/23/a-few-debugging-resources/), Julia Evans | Статья | Список других статей. |
| [Debugging mysteries](https://mysteries.wizardzines.com/), Julia Evans | Интерактивный материал | Небольшие игры по отладке ("debugging"), в которых вы выбираете, что посмотреть дальше. Темы рассчитаны на более поздний этап программы обучения. Метод тот же. |
| [How to Debug](https://blog.regehr.org/archives/199), John Regehr | Статья | Научный метод ("scientific method") в отладке, изложенный профессором информатики. |
| [Debugging and Profiling](https://missing.csail.mit.edu/2020/debugging-profiling/), MIT, The Missing Semester | Лекция и конспект | Для более позднего этапа программы обучения. Полезно знать, что такая лекция есть. |
| [Why Programs Fail](https://www.whyprogramsfail.com/), Andreas Zeller | Книга | Основная академическая книга по теме. |
| [The Debugging Book](https://www.debuggingbook.org/), Andreas Zeller | Онлайн-книга, бесплатная | Показывает, как автоматизировать отладку. Продвинутый уровень. Код написан на Python. |

## Инструменты

| Материал | Тип | Примечания |
|---|---|---|
| [Node.js debugging in VS Code](https://code.visualstudio.com/docs/nodejs/nodejs-debugging) | Документация | Подробности для Node.js. |
| [Debugging Node.js](https://nodejs.org/en/learn/getting-started/debugging) | Документация | Как отладчик ("debugger") Node.js работает без VS Code. |
| [Debug JavaScript in Chrome DevTools](https://developer.chrome.com/docs/devtools/javascript) | Пошаговое руководство | Тот же отладчик, только в браузере. Вы будете работать с ним на неделях, посвящённых фронтенду ("frontend"). |
| [Debugging tests in Vitest](https://vitest.dev/guide/debugging) | Документация | Как запустить тест ("test") под отладчиком. |
| [The `debugger` statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger), MDN | Справочник | |
| [JavaScript error reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors), MDN | Справочник | Здесь можно найти незнакомое вам сообщение об ошибке ("error message"). |
| [git bisect](https://git-scm.com/docs/git-bisect) | Документация | Бинарный поиск ("binary search") по вашим коммитам ("commits"). |
| [fast-check](https://fast-check.dev/) | Библиотека | Тестирование на основе свойств ("property-based testing") для JavaScript. Входные данные ("input") выбирает компьютер. Пример смотрите в [toolbox.md](toolbox.md#пусть-входные-данные-input-выбирает-компьютер). |
| [Stryker Mutator](https://stryker-mutator.io/) | Инструмент | Мутационное тестирование ("mutation testing") для JavaScript. Оно тестирует ваши тесты. |
| [Run and debug JavaScript applications with VS Code](https://www.youtube.com/watch?v=z2EsUIJKk6o), Burke Holland | Видео | Видео со страницы Debugging 5-й недели. |

## Помощь других людей

| Материал | Тип | Примечания |
|---|---|---|
| [How to create a minimal, reproducible example](https://stackoverflow.com/help/minimal-reproducible-example), Stack Overflow | Руководство | Шаг 1 петли, описанный для тех, кто задаёт вопросы. |
| [How to Report Bugs Effectively](https://www.chiark.greenend.org.uk/~sgtatham/bugs.html), Simon Tatham | Статья | Канонический текст о том, как рассказать другому человеку о баге ("bug"). |
| [Rubber duck debugging](https://rubberduckdebugging.com/) | Сайт | Объясните свой код резиновому утёнку. |

## Баги в этом репозитории ("repository")

| Материал | Тип | Для чего |
|---|---|---|
| [Off-by-one error](https://en.wikipedia.org/wiki/Off-by-one_error), Wikipedia | Статья | Задание 3, баг 1 и баг 2 |
| [The Floating-Point Guide](https://floating-point-gui.de/) | Сайт | Баг 8 |
| [Heisenbug](https://en.wikipedia.org/wiki/Heisenbug), Wikipedia | Статья | Плавающие ("intermittent") баги и другие баги, у которых есть собственные названия |
| [Delta debugging](https://en.wikipedia.org/wiki/Delta_debugging), Wikipedia | Статья | Как компьютер может уменьшить воспроизводимый пример ("reproduction") за вас |

## Другие области

Смотрите [frameworks.md](frameworks.md). Там у каждого метода есть ссылка.
