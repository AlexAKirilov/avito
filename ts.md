# Добавляем TypeScript в проект
___

## Установка
Для работы с TypeScript понадобится NPM-пакет typescript. Он нужен только на этапе разработки — для компиляции TypeScript в JS, поэтому установим его с флагом --save-dev:
```
npm install --save-dev typescript
```
_Подробное описание пакета можно посмотреть на сайте NPM._
https://www.npmjs.com/package/typescript
___

## Конфиг
Работу TypeScript-компилятора можно настраивать. Для этого в проекте должен быть конфигурационный файл с настройками — или, сокращённо, конфиг.
Правильно создать и заполнить конфиг поможет утилита tsc. В корне проекта выполните такую команду:
```
./node_modules/.bin/tsc --init
```
Посмотрите — в корне появился файл tsconfig.json. Это и есть конфиг:
___

## Структура проекта

Чтобы компилятор понял, что в файле находится TypeScript-код, у файла должно быть расширение .ts. Это основное расширение, но есть и другие. Например:

- **.d.ts** — расширение заголовочных (или декларативных) файлов. Они описывают структуру и свойства функций, но не их реализацию. Такие файлы нужны, чтобы компилятор смог работать с JavaScript как с TypeScript. Заголовочные файлы обычно генерируются автоматически и лежат рядом с файлами .js.
- **.tsx** — файлы с таким расширением встречаются в React-приложениях, которые используют TypeScript.
___

## Запускаемые файлы

В файле package.json есть параметр main — это точка входа в приложение. Если вы используете TypeScript, то в этом параметре нужно указать путь к скомпилированному файлу.

___

# TypeScript быстрого приготовления (в режиме разработки)

Для запуска серверного TypeScript в режиме разработки может быть полезен инструмент ts-node. Этот пакет объединяет сборку через tsc и запуск с помощью Node.JS. Так можно миновать компиляцию проекта в dist и запустить его напрямую. 

1. Чтобы установить ts-node, выполните команду:
```
npm install --save-dev ts-node
```

2. Создайте для примера такой TypeScript-файл:
```typescript
// script.ts

const flowers: string = 'Розы';

console.log(flowers);
```

3. Добавьте команду для запуска в package.json:
```json
{
  "scripts": {
    "start": "ts-node ./script.ts",
  },
}
```

4. Всё готово, можно запускать:
```
> npm start
Розы
```
Официальную документацию для ts-node можно найти здесь.
https://www.npmjs.com/package/ts-node
___

## Компиляция

Подход с ts-node возможен только на этапе разработки и только для запуска скрипта, содержащего вычисления или логику, так как «под капотом» используется Node.JS.  Работать с разметкой и генерировать код для браузера ts-node не может.
Познакомиться с Node.JS детальнее поможет статья на Доке.
Разберёмся, как компилировать серверный код и код для браузера.
Вы уже знакомы с утилитой tsc из пакета typescript — с её помощью мы инициализировали файл конфига. Так вот, основное её предназначение — компиляция TypeScript в JavaScript.

1. Для этого выполните в консоли команду:
```
./node_modules/.bin/tsc script.ts
```

Теперь рядом с файлом script.ts появился файл script.js, который может быть выполнен как браузером, так и Node.JS:
```javascript
// script.js

var flowers = 'Розы';
console.log(flowers);
```

_**Если не передать команде tsc аргументы, компилятор сам найдёт в проекте все TypeScript-файлы и скомпилирует их.**_

___

## Команда в package.json

Зачастую команды сборки и запуска намного сложнее той, которую вы только что выполнили. Их можно записывать в поле scripts в package.json, чтобы не создавать каждый раз заново:

```json
// package.json

{
  ...
  "scripts": {
    "build": "tsc src/index.ts --declaration",
    "build:dev": "tsc src/index.ts --sourceMap",
    "watch": "tsc src/index.ts --watch"
  },
  ...
}
```

Теперь если открыть консоль и выполнить команду npm run build, запустится скрипт build из package.json.

Кстати, только что вы видели, как можно задавать настройки компилятору аргументами tsc. Саму команду можно записать в конфиг — так гораздо удобнее. Поговорим об этом дальше, а пока — практика.
___
# Настройка TypeScript

В предыдущем уроке вы сгенерировали файл конфига — tsconfig.json. Познакомимся поближе с ним и с некоторыми опциями компилятора TypeScript.
Изучите урок внимательно, в конце вас ждёт задание, в котором вам предстоит шаг за шагом настроить проект.
Конфиг, который сгенерирован утилитой tsc, должен выглядеть примерно так:

```json
{
  "compilerOptions": {
    /* Visit https://aka.ms/tsconfig to read more about this file */

    /* Projects */
    // "incremental": true,                              /* Save .tsbuildinfo files to allow for incremental compilation of projects. */
    // "composite": true,                                /* Enable constraints that allow a TypeScript project to be used with project references. */
    // "tsBuildInfoFile": "./.tsbuildinfo",              /* Specify the path to .tsbuildinfo incremental compilation file. */
    // "disableSourceOfProjectReferenceRedirect": true,  /* Disable preferring source files instead of declaration files when referencing composite projects. */
    // "disableSolutionSearching": true,                 /* Opt a project out of multi-project reference checking when editing. */
    // "disableReferencedProjectLoad": true,             /* Reduce the number of projects loaded automatically by TypeScript. */

    /* Language and Environment */
    "target": "es2016",                                  /* Set the JavaScript language version for emitted JavaScript and include compatible library declarations. */
    // "lib": [],                                        /* Specify a set of bundled library declaration files that describe the target runtime environment. */
    // "jsx": "preserve",                                /* Specify what JSX code is generated. */
    // "experimentalDecorators": true,                   /* Enable experimental support for legacy experimental decorators. */
    // "emitDecoratorMetadata": true,                    /* Emit design-type metadata for decorated declarations in source files. */
    // "jsxFactory": "",                                 /* Specify the JSX factory function used when targeting React JSX emit, e.g. 'React.createElement' or 'h'. */
    // "jsxFragmentFactory": "",                         /* Specify the JSX Fragment reference used for fragments when targeting React JSX emit e.g. 'React.Fragment' or 'Fragment'. */
    // "jsxImportSource": "",                            /* Specify module specifier used to import the JSX factory functions when using 'jsx: react-jsx*'. */
    // "reactNamespace": "",                             /* Specify the object invoked for 'createElement'. This only applies when targeting 'react' JSX emit. */
    // "noLib": true,                                    /* Disable including any library files, including the default lib.d.ts. */
    // "useDefineForClassFields": true,                  /* Emit ECMAScript-standard-compliant class fields. */
    // "moduleDetection": "auto",                        /* Control what method is used to detect module-format JS files. */

    /* Modules */
    "module": "commonjs",                                /* Specify what module code is generated. */
    // "rootDir": "./",                                  /* Specify the root folder within your source files. */
    // "moduleResolution": "node10",                     /* Specify how TypeScript looks up a file from a given module specifier. */
    // "baseUrl": "./",                                  /* Specify the base directory to resolve non-relative module names. */
    
    ...

  }
}
```

Не пугайтесь, всё в порядке. Скорее всего, вы уже знаете, что комментарии в JSON-файлах не поддерживаются, но **файл tsconfig.json — исключение**, в нём комментарии разрешены.
Конфиг поддерживает множество опций, все они описаны в официальной документации.
https://www.typescriptlang.org/tsconfig
___
## Расширение

В проекте может быть несколько файлов конфига. Например, отдельные файлы для development- и production-сборки и базовый файл с описанием общих элементов проекта. Файлы с частью настроек можно подключить с помощью параметра extends в корне конфига.
Посмотрите на код ниже. Этот конфиг расширяет основной файл tsconfig.json, добавляя к нему генерацию файлов декларации:
```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    // переопределяем часть настроек
    "declaration": true,
  }
}
```
**Чтобы посмотреть итоговый конфиг, с учётом всех наследований, выполните команду:**
```
./node_modules/.bin/tsc --showConfig
```

Скоро вы узнаете больше о declaration и других параметрах, а пока давайте закрепим настройку TypeScript.
___
## Целевая директория

Файлы с исходным кодом и скомпилированные файлы должны храниться отдельно. Помните историю с варениками? Только вот по умолчанию TypeScript кладёт их рядом. При таком подходе неудобно добавлять собранные файлы в список исключений системы контроля версий и выгружать их на сервер. Намного лучше положить все артефакты компиляции отдельно.
TypeScript, конечно, позволит вам это сделать, укажите только параметр outDir в конфиге, а точнее, в его разделе compilerOptions:
```json
{
  "compilerOptions": {
    "outDir": "dist"
  }
}
```
___
## Включение и исключение файлов
Если запустить компилятор tsc, не указывая конкретный файл в качестве аргумента, то в сборку попадут все TypeScript-файлы проекта — это вы уже знаете.

Но что если не все файлы нужно собирать? В TypeScript есть целых три параметра, которые помогут объяснить компилятору, какие файлы обрабатывать. Все они указываются в корне конфига (не в блоке compilerOptions).

С помощью параметра **files** можно указать конкретный список файлов для компиляции:
```json
{
  "compilerOptions": {},
  "files": [
    ".src/core.ts",
    ".src/app.ts"
  ]
}
```

**Компилятор соберёт именно эти файлы, а также все, которые в них подключены.**

Только вот большие проекты состоят из множества файлов, перечислять их вручную неудобно. Упростит жизнь другой параметр — include. В нём указывают шаблоны файлов и путей к файлам, которые должны быть скомпилированы. 

Вот как это работает. Одна звёздочка (*) обозначает любую последовательность символов, а две (**) — любую папку или подпапку. Так можно заменить шаблоном все возможные пути.

Например, с помощью такого кода можно сказать компилятору: «Собери только те файлы, которые лежат в папках и подпапках src и tests»:
```json
{
  "compilerOptions": {},
  "include": [
    "src/**/*",
    "tests/**/*"
  ]
}
```

Это займёт немного больше времени, чем использование files, — искать файлы по шаблону дольше, чем обрабатывать готовый список. 

Если в файлы для компиляции попало что-то лишнее, поможет параметр exclude — ему тоже можно передать шаблоны файлов:
```json
 {
  "compilerOptions": {},
  "exclude": [
    "node_modules",
    "./src/**/*.spec.ts"
  ]
}
```

По умолчанию этот параметр включает папки модулей (node_modules) и директорию компиляции (указанную в параметре outDir). Если будете переопределять значение exclude, не забудьте вручную исключить эти пути.

## Смешанный код

Перевод кодовой базы проекта с JavaScript на TypeScript — процесс небыстрый. И чтобы в это время код оставался рабочим, нужно научить компилятор принимать на вход как JS-, так и TS-файлы. Сделать это поможет параметр allowJs:

```json
{
  "compilerOptions": {
    "allowJs": true
  }
}
```

Теперь не нужно полностью переводить проект на TS, чтобы продолжать работу. Можно делать это постепенно, файл за файлом, а новый код писать сразу на TypeScript.

Некоторые библиотеки, такие как moment и lodash, не поддерживают ES6 модули. Чтобы работать с ними в TypeScript, нужны параметры esModuleInterop и зависимый от него allowSyntheticDefaultImports. Можно включить только первый, а второй включится автоматически: 
```json
{
  "compilerOptions": {
    "esModuleInterop": true
  }
}
```

https://www.npmjs.com/package/moment
https://www.npmjs.com/package/lodash

## Стандарт качества

TypeScript умеет компилировать исходный код в разные стандарты JavaScript. Стандарт, который необходим в проекте, указывают в параметре target:
```json
{
  "compilerOptions": {
    "target": "ES6"
  }
}
```

На официальном сайте рекомендуют стандарт ES6, так как он полностью поддерживается в современных браузерах. Если среда, в которой вы будете запускать код, поддерживает более свежий стандарт, можете указать его. И наоборот: понизьте стандарт, если планируете запускать проект в старых версиях браузера.
Посмотреть, какие браузеры поддерживают тот или иной стандарт или некоторые его функции, можно на сайте caniuse.
https://caniuse.com/

## Строгий режим

В TypeScript есть строгий режим, включается он параметром strict:
```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

**В строгом режиме компилятор включает дополнительные правила проверки кода. Это снижает вероятность того, что в итоговом коде появятся ошибки.** 

Вот правила строгого режима. Не переживайте, если какие-то из них сейчас непонятны — в следующих уроках всё встанет на свои места.

- noImplicitAny – запрещает неявный тип any;
- noImplicitThis – запрещает неявно определять this-контекст;
- strictNullChecks – проверяет, могут ли используемые значения быть null и undefined;
- strictPropertyInitialization – следит, чтобы в классе все свойства были инициализированы;
- strictBindCallApply – проверяет, чтобы bind, call и apply были использованы с правильными аргументами;
- strictFunctionTypes – сравнивает функции по контрвариантным правилам.

Правила можно включить по отдельности, не включая строгий режим.

**Если строгий режим включить сразу — компилятор будет часто «жаловаться» в консоль на те ошибки, которые вы и так видите. Из-за этого легко пропустить что-то важное.**

## Файлы декларации и Source Maps

TypeScript содержит типы, но при компиляции они пропадают, — в JS-коде остаётся только сухая реализация. Если под рукой нет исходных файлов, то непонятно, какие типы в них были изначально.

Когда в исходных файлах проекта импортируется какая-то функциональность из установленного пакета, компилятор смотрит в папку node_modules. Там лежит уже скомпилированный код, а значит, вся типизация пакета исчезла.

Для обратной совместимости рядом с собранным файлом кладут файл декларации с разрешением .d.ts и таким же именем. В этом файле, в отличие от JS-файла, содержатся только описания типов, но нет реализации.

TypeScript умеет сам создавать такие файлы на этапе компиляции. Для этого нужно включить опцию **declaration**:
```json
 {
  "compilerOptions": {
    "declaration": true
  }
}
```

Когда компилятор в будущем заглянет в JS и найдёт рядом файл декларации — его радости не будет предела, все типы теперь видны как на ладони!

Файлы Source Maps, с расширением .js.map, помогают во время отладки приложения. Они связывают строки собранного кода с исходным. Такие файлы, конечно, не нужно писать вручную — компилятор сделает это сам, если включить параметр **sourceMap**:
```json
 {
  "compilerOptions": {
        "sourceMap": true
  }
}
```

## Опции как аргументы

Параметры компиляции зачастую записывают в конфиг, но их также можно передавать прямо при запуске команды tsc:
```
tsc --sourceMap
```

**_Это полезно, когда нужно выполнить компиляцию с небольшими изменениями в конфиге._**

## Оптимизация

TypeScript умеет сохранять данные последней компиляции в файл .**tsbuildinfo**. Это сильно ускоряет последующую компиляцию — не нужно собирать всё с нуля. Для этого включите опцию **incremental**:
```json
{
  "compilerOptions": {
    "incremental": true
  }
}
```
___
### Опции, которые задаются в корне tsconfig.json

- **extends** — позволяет наследовать правила из другого конфига.
- **files** — в этой опции можно указать конкретный список файлов для компиляции.
- **include** — позволяет не перечислять все файлы для компиляции, а задать их шаблоном.
- **exclude** — с помощью этого параметра можно исключить файлы, которые не должны попасть в сборку.

### Опции, которые задаются в блоке compilerOptions

- **outDir** — задаёт целевую директорию для собранных файлов.
- **allowJs** — разрешает JS в исходных файлах.
- **esModuleInterop** — добавляет поддержку ES6-модулей в CommonJS-модули.
- **target** — задаёт целевой стандарт компиляции.
- **strict** — включает дополнительные правила проверки кода в строгом режиме.
- **declaration** — включает генерацию файлов декларации.
- **sourceMap** — включает генерацию Source Maps.
- **incremental** — включает сохранение данных о предыдущей компиляции.

___

# Инструментарий TS

Компиляция — это хорошо, но, если в проекте много модулей, его нужно собрать. Поможет в этом Webpack. Давайте разберёмся, как настраивать его для работы с TypeScript и как пользоваться помощником для проверки TypeScript-кода — линтером ESLint. 

## Webpack и TypeScript

Возьмём в качестве примера небольшой проект на TypeScript:

```
MyDog
|--src
|   |--dog
|   |   |--constants.ts
|   |--index.ts
|--package.json
|--tsconfig.json
```

_Вот что находится в исходных файлах:_
```typescript
export const myDog = {
    name: 'Шарик',
    isCute: true,
}
```
```typescript
import { myDog } from "./dog/constants";

console.log('Привет, меня зовут', myDog.name);

if (myDog.isCute) {
    console.log('Я классный пёс!');
}
```

1. Для начала установим сам Webpack. Для этого понадобятся пакеты webpack и webpack-cli:
```
npm install --save-dev webpack webpack-cli
```
2. Чтобы Webpack понимал .ts файлы, необходим ts-loader:
```
npm install --save-dev ts-loader
```

Если нужна поддержка старых браузеров, то вместо (или вместе с) ts-loader можно использовать babel-loader. Он заменяет новую функциональность на полифилы, чтобы код поддерживался и для старых браузеров. Однако за всё нужно платить: компиляция с помощью babel занимает больше времени и не проверяет типы.

3. Настроим Webpack: в корне проекта создадим файл конфига webpack.config.js:

```javascript
const path = require('path');

module.exports = {
    entry: './src/index.ts',
    module: {
        rules: [
            {
                test: /\.ts$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
        ],
    },
    resolve: {
        extensions: ['.ts', '.js'],  // нужно писать при наличии импортов без расширений
    },
    output: {
        filename: 'main.js',
        path: path.resolve(__dirname, 'dist'),
    },
};
```

В конфиге указаны:
- Расширения, на которые Webpack включит в сборку, — в поле extensions. Среди них есть и .ts.
- Правила обработки файлов TypeScript — в поле rules. Эти файлы будет обрабатывать ts-loader.

Чтобы скомпилировать TypeScript, ts-loader «под капотом» использует знакомую вам утилиту tsc. Это значит, что настроить компиляцию можно так, как вы делали это в предыдущем уроке — в файле tsconfig.json:
```json
{
  "compilerOptions": {
    "module": "es6", // Указывает, какой модульный синтаксис использовать при компиляции.
    "target": "es5" // в какую версию JavaScript компилировать исходный TypeScript.
  }
}
```

**В конфиге TypeScript есть параметр module — в нём можно явно указать, какой модульной системы придерживаться компилятору — ES6 или CommonJS. В примере выше указана система es6-модулей.**

Webpack при продакшн-сборке использует механизм Tree Shaking. Благодаря ему неиспользуемый («мёртвый») код не попадает в итоговую сборку. Но этот механизм перестаёт работать, если видит CommonJS-модули. Поэтому, если вы собираете код с помощью Webpack, **лучше используйте модульную систему ES6.** 

**_! Всё, Webpack настроен! Добавьте скрипт для запуска сборки в package.json:_**
```json
{
  "scripts": {
    "build": "webpack --mode=development"
  },
}
```

Перед вами один файл, включающий в себя весь код проекта. Никаких лишних переменных и модулей! Теперь вы знаете, как подружить TypeScript с Webpack.
Подробнее о настройке Webpack можно почитать на официальном сайте:

- Об интеграции TypeScript и Webpack – https://webpack.js.org/guides/typescript/;
- О механизме Tree Shaking – https://webpack.js.org/guides/tree-shaking/.

