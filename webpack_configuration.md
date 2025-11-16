# Установка и настройка Webpack

1. npm init
2. npm i webpack --save-dev
3. npm i webpack-cli --save-dev
4. npm i webpack-dev-server --save-dev

# Установка и настройка BABEL 🧻

1. Сначала установите сам Babel. Он устанавливается как dev-зависимость, потому что используется только во время сборки. Когда проект собран, Babel уже не нужен. Чтобы установить Babel, установите пакет @babel/core:

` npm i @babel/core --save-dev `

2. Babel — просто инструмент перевода одного кода в другой — своего рода станок. Но этому станку нужно лекало — набор правил, по которым переводить код. Чтобы не писать эти правила вручную, в Babel есть уже готовые наборы таких правил — пресеты. Установите самый распространённый из них — @babel/preset-env:

` npm i @babel/preset-env --save-dev `

Этот пресет позволяет указать, в каких версиях браузеров должен работать итоговый код, мы сделаем это позже.

3. Иногда «переделка» синтаксиса не помогает. Например, в старых версиях некоторых браузеров у массивов может не быть метода map и банальным изменением синтаксиса этого не исправить.
Это можно обойти — загрузить недостающую функциональность в браузер пользователя вместе с нашим проектом. Такие самодельные аналоги новой функциональности называются полифилы. Babel использует библиотеку полифилов core-js, установите её:

` npm i core-js --save `

Флаг --save говорит о том, что core-js нужно установить как обычную зависимость, а не как зависимость для разработки. Всё потому, что недостающую функциональность нужно загрузить в браузер пользователя, а значит, она нужна в итоговой сборке.

4. Последнее, что нужно сделать, — установить пакет, который позволяет подключить Babel к Webpack. Это пакет babel-loader:

```bash
npm i babel-loader --save-dev
```

Для выбранного пресета делаем настройку в babel.config.js:
```javascript
const presets = [
  ['@babel/preset-env', { // какой пресет использовать
    targets: { // какие версии браузеров поддерживать
      edge: '17',
      ie: '11',
      firefox: '50',
      chrome: '64',
      safari: '11.1'
    },

    // использовать полифиллы для браузеров из свойства target
    // по умолчанию babel использует поллифиллы библиотеки core-js
    useBuiltIns: "entry"
  }]
];

module.exports = { presets };
```

Бабель добавим в webpack сборку:
```javascript
const path = require('path');

module.exports = {
    entry: { main: './src/index.js' },
    output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js',
        publicPath: ''
  },
    mode: 'development',
  devServer: {
    static: path.resolve(__dirname, './dist'),
    compress: true,
    port: 8080,
    open: true
  },
    module: {
    rules: [ // rules — это массив правил
      // добавим в него объект правил для бабеля
      {
        // регулярное выражение, которое ищет все js файлы
        test: /\.js$/,
        // при обработке этих файлов нужно использовать babel-loader
        use: 'babel-loader',
        // исключает папку node_modules, файлы в ней обрабатывать не нужно
        exclude: '/node_modules/'
      }
      ]
  }
};
```

# HTML+Webpack=))

1. Установим html-webpack-plugin:
```
npm i html-webpack-plugin --save-dev
```

2. Настроим HtmlWebpackPlugin
   После установки плагина его нужно подключить и настроить. Подключите его вверху файла webpack.config.js — там, где объявляются константы:
```javascript
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin'); // подключите плагин
```
3. В конец объекта module.exports добавьте новое свойство — массив plugins:
```javascript
module.exports = {
  entry: { main: './src/index.js' },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js',
    publicPath: ''
  },
  module: {
    rules: [{
      test: /\.js$/,
      use: 'babel-loader',
      exclude: /node_modules/
    }]
  },
  plugins: [] // добавьте массив
};
```

4. Подключённый в начале файла HtmlWebpackPlugin — это класс, с помощью которого можно конструировать объекты. Поместите в массив plugins следующее:
```javascript
plugins: [ // добавьте массив
   new HtmlWebpackPlugin({ // создаем новый объект класса htmlwebpackplugin
      template: "./src/index.html", // путь к файлу index.html
   })
]
```

**Документация HtmlWebpackPlugin: https://webpack.js.org/plugins/html-webpack-plugin/#basic-usage**

При подключении плагина мы передаём ему объект опций. В нашем случае опция одна — **template**. Это относительный путь к файлу index.html, который вы создали в начале урока.

# Обновляем сборку плагином CleanWebpackPlugin

Теперь, когда вы знаете про массив plugins, можно подключить дополнительные плагины. Нам нужен плагин, который будет каждый раз при сборке проекта удалять содержимое папки dist.
1. Установите этот плагин:
```
npm i clean-webpack-plugin --save-dev
```
2. После этого подключите его в файл webpack.config.js:
```javascript
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin'); 
const { CleanWebpackPlugin } = require('clean-webpack-plugin'); // подключили плагин так потому что модуль плагина экспортирует не по умолчанию, а через объект
```

3. Настраивать его не потребуется, достаточно вызвать CleanWebpackPlugin в массиве plugins:
```javascript
plugins: [
  new HtmlWebpackPlugin({
    template: './src/index.html'
  }),
  new CleanWebpackPlugin(), // использовали плагин. Это опять же просто экземпляр класса CleanWebpackPlugin, поэтому через new!
]
```

4. Всё готово. При сборке проекта будет вызываться плагин CleanWebpackPlugin и очищать директорию dist. Осталось только убрать лишний код из скриптов в package.json — всё, что связано с удалением директории dist. Конечный вариант выглядит так:
```json
"scripts": {
  "build": "webpack --mode production",
  "dev": "webpack serve"
},
```

_А вот итоговый файл webpack.config.js:_
```javascript
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

module.exports = {
  entry: { main: './src/index.js' },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js',
        publicPath: ''
  },
    mode: 'development',
  devServer: {
    static: path.resolve(__dirname, './dist'),
    compress: true,
    port: 8080,
    open: true
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        use: 'babel-loader',
        exclude: /node_modules/
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html'
    }),
        new CleanWebpackPlugin(),
  ]
};
```
___

# Настраиваем обработку изображений и шрифтов

Если в html- или js-файлах были ссылки на картинки, которые хранятся локально, они не подключились.

# Настраиваем работу с картинками и шрифтами

расширим конфигурацию «Вебпака». Научим его находить все необходимые расширения файлов и складывать их при сборке в папку dist. Как и при работе с JavaScript-кодом добавим правило поиска определённых файлов:

```javascript
rules: [{
    test: /\.js$/,
    use: 'babel-loader',
    exclude: '/node_modules/'
  },
  // добавили правило для обработки файлов
  {
    // регулярное выражение, которое ищет все файлы с такими расширениями
    test: /\.(png|svg|jpg|gif|woff(2)?|eot|ttf|otf)$/,
    type: 'asset/resource'
  },
]
```

В отличие от JS-кода нам не потребуется использовать дополнительный пакет для транспиляции кода. Достаточно указать то, в каком виде «Вебпак» перенесёт файлы в папку dist. За это отвечает свойство type. Его значение asset/resource позволяет переносить исходные файлы в конечную сборку в том же формате.
Теперь «Вебпак» знает, на какие файлы нужно будет обратить внимание при запуске или сборке проекта. Важно, что «Вебпак» возьмёт в работу только используемые файлы. Если ввести команду npm run build, в папке dist не будет изображений, которые нигде не использовались. Иначе говоря, не будет изображений, до которых не был указан путь в проекте. 

# Ссылки на картинки в JavaScript

**РАБОТАТЬ НЕ БУДЕТ:**
```javascript
const whoIsTheGoat = [
  { name: 'Michael Jordan', link: './images/jordan.jpg' },
  { name: 'Lebron James', link: './images/james.jpg' },
  { name: 'Kobe Bryant', link: './images/bryant.jpg' },
];
```

___

«Вебпак» изменяет имена файлов при сборке, поэтому пути к картинкам будут неправильными. Об этом мы расскажем подробнее чуть позже. Проблему легко решить, если отдать работу с такими картинками «Вебпаку». Чтобы это сделать, импортируем каждое изображение в JS-файл:

```javascript
// теперь картинки можно импортировать,
// вебпак добавит в переменные правильные пути
import jordanImage from './images/jordan.jpg';
import jamesImage from './images/james.jpg';
import bryantImage from './images/bryant.jpg';

const whoIsTheGoat = [
  // меняем исходные пути на переменные
  { name: 'Michael Jordan', link: jordanImage },
  { name: 'Lebron James', link: jamesImage },
  { name: 'Kobe Bryant', link: bryantImage },
];
```
В чистом JS такое работать не будет, но теперь за все импорты в нашем проекте отвечает «Вебпак». Есть и второй способ работать с такими изображениями:
```javascript
// теперь картинки можно импортировать,
// вебпак добавит в переменные правильные пути
const jordanImage = new URL('./images/jordan.jpg', import.meta.url);
const jamesImage = new URL('./images/james.jpg', import.meta.url);
const bryantImage = new URL('./images/bryant.jpg', import.meta.url)

const whoIsTheGoat = [
  // меняем исходные пути на переменные
  { name: 'Michael Jordan', link: jordanImage },
  { name: 'Lebron James', link: jamesImage },
  { name: 'Kobe Bryant', link: bryantImage },
];
```

Этот способ отличается от первого только тем, что работает и без запуска «Вебпака». Свойство import.meta.url — служебный параметр, указывающий на адрес файла. 

## Альтернативный способ указать путь к изображению — заполнить атрибут src в теге img. 

Научим «Вебпак» динамически заменять пути в HTML-файле. С этим поможет HtmlWebpackPlugin: он умеет корректно подставлять правильные пути файлов. Для этого потребуется изменить привычный путь до изображения на такой:

```html
<img src="<%=require('./images/logo.png')%>" alt="Логотип">
```

**Вставки вида <% %> — синтаксис шаблона lodash. Подробнее про это можно почитать по ссылке.**
https://lodash.com/docs/4.17.15#template

### !!! Изначально «Вебпак» умеет работать с CSS динамически, заменяя путь до изображений или шрифтов на корректный. Другими словами, в CSS вы можете работать с изображениями или шрифтами по-старому: просто указывать относительный путь до шрифта или изображения. А «Вебпак» уже сам динамически изменит все пути. Поэтому способы, про которые мы рассказали в этом уроке, применимы только при работе с HTML- или JS-файлами.

# Настраиваем обработку CSS

1. Установка нужных пакетов

```
npm i css-loader --save-dev
npm i mini-css-extract-plugin --save-dev
```

- Пакет css-loader нужен для того, чтобы научить «Вебпак» работать с определённым типом файлов — с CSS.
- Если вы пишете код с использованием методологии БЭМ, в проекте может быть много css-файлов, которые импортируются друг в друга директивой @import. Во время разработки это удобно, но перед загрузкой проекта на сервер лучше объединить их в один. При прочих равных один css-файл загрузится быстрее, чем несколько.
  Этой цели служит mini-css-extract-plugin. Он берёт много css-файлов и объединяет их в один.

2. Настройка

В webpack.config.js научите «Вебпак» обрабатывать css-файлы. Для этого сначала подключите mini-css-extract-plugin в файл:
```javascript
// подключите к проекту mini-css-extract-plugin
const MiniCssExtractPlugin = require('mini-css-extract-plugin'); 
```

Затем добавьте правило для обработки css-файлов в массив rules:
```javascript
rules: [
  // правила для обработки js, html и других файлов

  // добавьте ещё одно правило:
  {
    // применять это правило только к CSS-файлам
    test: /\.css$/,
    // при обработке этих файлов нужно использовать
    // MiniCssExtractPlugin.loader и css-loader
    use: [MiniCssExtractPlugin.loader, {
      loader: 'css-loader'
    }]
  }
]
```

Добавьте в массив plugins вызов MiniCssExtractPlugin с ключевым словом new. Это подключит плагин для объединения css-файлов:

```javascript
plugins: [
  new HtmlWebpackPlugin({
    template: 'src/index.html'
  }),
  new CleanWebpackPlugin(),
  new MiniCssExtractPlugin() // подключение плагина для объединения файлов
]
```

### Подключение стилей

1. Когда всё настроено, уберите из index.html тег link со ссылкой на стили:
```html
<!DOCTYPE html>
<html lang="ru">
  <head>
    <!-- содержимое head -->
    <!-- уберите ссылку на файл стилей: -->
    <link rel="stylesheet" href="./style.css">
  </head>
  <body>
    <!-- содержимое body -->
  </body>
</html>
```
2. Теперь за обработку файлов стилей и подключение их в HTML будет отвечать «Вебпак». Чтобы рассказать ему о CSS, импортируйте главный css-файл в index.js:
```javascript
// index.js

import './styles/index.css'; // добавьте импорт главного файла стилей
```

**Здесь ситуация, как и с импортом картинок, — без «Вебпака» такое бы не сработало. Но после подключения css-loader «Вебпак» умеет работать с css-файлами и обработает такой import по-своему.
Теперь команда npm run build собирает в папке dist полноценный проект. Если вы зайдёте в сгенерированный css-файл, то увидите, что в нём остались комментарии и все отступы. Перед загрузкой сайта на сервер такое обычно убирают.**

# Минификация CSS и добавление префиксов

Установим PostCSS — инструмент для трансформации CSS.
https://postcss.org/

## Установка
**Установите PostCSS и два плагина:**
```
npm i postcss-loader --save-dev
npm i autoprefixer --save-dev
npm i cssnano --save-dev
```

1. **postcss-loader** нужен, чтобы подключить PostCSS к «Вебпаку»
2. **autoprefixer** научит PostCSS добавлять вендорные префиксы
3. **cssnano** займётся минификацией css-кода.

## Настройка PostCSS

1. Создайте в корне проекта файл postcss.config.js. Это файл для настроек PostCSS. В нём создайте объект module.exports со свойством plugins и подключите autoprefixer с cssnano:
```javascript
// postcss.config.js

// подключите плагины в файл
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');

module.exports = {
  // подключите плагины к PostCSS
  plugins: [
    // подключите autoprefixer
    autoprefixer,
    // cssnano при подключении нужно передать объект опций
    // { preset: default } говорит о том, что нужно использовать
    // стандартные настройки минификации
    cssnano({ preset: 'default' })
  ]
};
```

## Настройка "Вебпака"

1. Откройте файл webpack.config.js. 
2. В правило для обработки css-файлов подключите плагин PostCSS. Для этого в массив module.exports.module.rules.loader добавьте ещё один элемент — строку 'postcss-loader':
```javascript
{
  // применять это правило только к CSS-файлам
  test: /\.css$/,
  // при обработке этих файлов нужно использовать
  // MiniCssExtractPlugin.loader и css-loader
  use: [MiniCssExtractPlugin.loader, {
    loader: 'css-loader',
  },
    // Добавьте postcss-loader
  'postcss-loader']
},
```

**Если вы используете директиву @import в css-файлах, после подключения postcss-loader, нужно изменить то, как подключается css-loader.**
**В конце css-loader необходимо передать опцию importLoaders со значением 1:**
```javascript
{
  // применять это правило только к CSS-файлам
  test: /\.css$/,
  // при обработке этих файлов нужно использовать
  // MiniCssExtractPlugin.loader и css-loader
  use: [MiniCssExtractPlugin.loader, {
    loader: 'css-loader',
        
    // добавьте объект options
    options: { importLoaders: 1 }
  },
        
    // Добавьте postcss-loader
  'postcss-loader']
},
```

Эта опция описана в документации сss-loader. Значение 1 говорит о том, что некоторые трансформации PostCSS нужно применить до css-loader.
https://webpack.js.org/loaders/css-loader/#importloaders

**_Это нетривиальный момент документации «Вебпака», поэтому мы рассказываем о нём кратко. Если не передать опцию importLoaders, PostCSS не будет работать с css-файлами, в которых есть @import. В обычной жизни такие вещи выясняются после нескольких часов чтения документации и StackOverflow. Но здесь мы хотим избавить вас от этого, потому что «Вебпак» и без того вещь непростая.
Кроме этого, в процессе такой сборки можно применить к коду разные преобразования: сжать его или сделать так, чтобы код работал в старых браузерах._**

___
## Итоговый код webpack.config.js:

```javascript
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  entry: {
    main: './src/index.js'
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js',
    publicPath: '',
  },
  mode: 'development',
  devServer: {
    static: path.resolve(__dirname, './dist'),
    open: true,
    compress: true,
    port: 8080
  },
  module: {
    rules: [{
        test: /\.js$/,
        use: 'babel-loader',
        exclude: '/node_modules/'
      },
      {
        test: /\.(png|svg|jpg|gif|woff(2)?|eot|ttf|otf)$/,
        type: 'asset/resource',
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, {
            loader: 'css-loader',
            options: {
              importLoaders: 1
            }
          },
          'postcss-loader'
        ]
      },
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html'
    }),
    new CleanWebpackPlugin(),
    new MiniCssExtractPlugin(),

  ]
}
```
___
## Вот моя версия кода:
```javascript
const path = require("node:path");
const HtmlWebpackPlugin = require('html-webpack-plugin'); // подключите плагин
const { CleanWebpackPlugin } = require('clean-webpack-plugin'); // подключили плагин так потому что модуль плагина экспортирует не по умолчанию, а через объект

// подключаем mini-css-extract-plugin к вебпаку
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
    entry: {
        main: './src/index.js',
    },
    output: {
        path: path.resolve(__dirname, './dist'),
        filename: 'main.js',
        publicPath: ''

    },
    mode: "development",
    // devServer settings
    devServer: {
        static: path.resolve(__dirname, './dist'),
        compress: true,
        port: 8080,

        // auto open
        open: true,
    },
    module: {
        rules: [ // rules — это массив правил
            { // добавим в него объект правил для бабеля
                test: /\.js$/, // регулярное выражение, которое ищет все js файлы
                use: 'babel-loader', // при обработке этих файлов нужно использовать babel-loader
                exclude: /node_modules/, // исключает папку node_modules, файлы в ней обрабатывать не нужно
            }, /// правило звучит так: «если тебе попадётся файл с расширением .js, сначала отдай этот файл модулю babel-loader, а затем добавляй в сборку. Но не применяй это правило к пакетам, скачанным из NPM, которые лежат в папке node_modules».
            {
                test: /\.(png|svg|jpg|gif|woff(2)?|ttf|eot|otf)$/, // нам не потребуется использовать дополнительный пакет для транспиляции кода, вебпак уже умеет все
                type: "asset/resource", // Достаточно указать то, в каком виде «Вебпак» перенесёт файлы в папку dist.
                // Значение asset/resource позволяет переносить исходные файлы в конечную сборку в том же формате.
            }, // если попадется один
            { // правило для обработки CSS файлов
                test: /\.css$/,
                use: [ MiniCssExtractPlugin.loader, { // использовать MiniCssExtractPlugin.loader и css-loader
                    loader: "css-loader",

                    // раскомментировать если в стилях используется директива import
                    // options: { importLoaders: 1 },

                },
                    // добавим postcss-loader чтобы подключить postcss (то есть минификация и вендорные префиксы)
                    'postcss-loader',
                ]
            },
        ]

    },
    plugins: [ // добавьте массив
        new HtmlWebpackPlugin({ // создаем новый объект класса htmlwebpackplugin
            template: "./src/index.html", // путь к файлу index.html
        }),
        new CleanWebpackPlugin(), // Использовали плагин. Это опять же просто экземпляр класса CleanWebpackPlugin, поэтому через new!
        new MiniCssExtractPlugin() // Использовали плагин. Это опять же просто экземпляр класса MiniCssExtractPlugin, поэтому через new!
    ]
}
```
___
# ДОКА ВЕБПАКА 
https://webpack.js.org/guides/getting-started/
___