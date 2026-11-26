/*
  Лабораторна робота №4
  Тема: Основи JavaScript у HTML-документі. Шаблонні рядки. Керування порядком
        обчислень. Масиви. Методи масивів. Функції.
  Студентка: Олєйнікова Діана, група ІМ-44, номер за списком 19 (непарний).
  Варіант для завдань №7 та №9: 9 (остання цифра номера).

  Кожне завдання оформлено функцією taskN(). На сторінці index.html
  її запускає кнопка «Запустити завдання N».
*/


/* ============================================================
   ЗАВДАННЯ 1  (непарні номери)
   Збережіть введене значення (використати метод prompt()) у змінну value.
   Вивести це значення у Console, використовуючи шаблонний рядок.
   Перевірити: введене значення від’ємне? Додатнє? Дорівнює нулю?
   Відповідь вивести за допомогою alert().
   Наприклад: при введенні 80 виведе «Число додатнє».
   Підказка: при введенні значень не забудьте зробити ряд перевірок.
   ============================================================ */
function task1() {
  const value = prompt('Введіть число:');

  // перевірки: Cancel, порожній рядок, не число
  if (value === null) {
    alert('Введення скасовано');
    return;
  }
  if (value.trim() === '') {
    alert('Ви нічого не ввели');
    return;
  }
  const number = Number(value.replace(',', '.'));
  if (Number.isNaN(number)) {
    alert('Це не число');
    return;
  }

  console.log(`Введене значення: ${value}`);

  if (number > 0) {
    alert('Число додатнє');
  } else if (number < 0) {
    alert('Число від’ємне');
  } else {
    alert('Число дорівнює нулю');
  }
}


/* ============================================================
   ЗАВДАННЯ 2  (непарні номери)
   Змінна number може набувати 4 значення: '1', '2', '3' або '4'
   (запитуй це значення у користувача через prompt).
   Якщо вона має значення '1', то у змінну result запишіть 'зима',
   якщо має значення '2' - 'весна' і так далі.
   Розв'яжіть завдання через switch-case.
   Не забудьте про дефолтне значення, на випадок, якщо користувач
   введе в prompt щось інше.
   Значення змінної result виведіть в консоль.
   ============================================================ */
function task2() {
  const number = prompt('Введіть номер пори року (1, 2, 3 або 4):');
  let result;

  switch (number) {
    case '1':
      result = 'зима';
      break;
    case '2':
      result = 'весна';
      break;
    case '3':
      result = 'літо';
      break;
    case '4':
      result = 'осінь';
      break;
    default:
      result = 'Невірне значення: потрібно ввести 1, 2, 3 або 4';
  }

  console.log(result);
}


/* ============================================================
   ЗАВДАННЯ 3  (непарні номери)
   Є Admin та User, з відповідними паролями. (Об’явити, проініціалізувати)
   Написати програмний код, який запитуватиме у користувача логін
   (використати prompt) і виводить результат в консоль браузера,
   використовуючи шаблонний рядок.
   Після цього додайте перевірку введеного користувачем значення:
     - якщо відвідувач вводить "Admin", то prompt запитує пароль.
       У випадку вдалої ідентифікації в alert вивести «Hello, Admin»;
     - якщо нічого не ввели або натиснули Cancel, то вивести в alert
       рядок "Cancelled";
     - в іншому випадку вивести в alert рядок "I don't know you".
   Теж саме виконати з User.
   ============================================================ */
function task3() {
  const adminLogin = 'Admin';
  const adminPassword = 'Admin123';
  const userLogin = 'User';
  const userPassword = 'User123';

  const login = prompt('Введіть логін:');
  console.log(`Користувач ввів логін: ${login}`);

  if (login === null || login === '') {
    alert('Cancelled');
  } else if (login === adminLogin || login === userLogin) {
    const password = prompt('Введіть пароль:');
    const correct = login === adminLogin ? adminPassword : userPassword;

    if (password === null || password === '') {
      alert('Cancelled');
    } else if (password === correct) {
      alert(`Hello, ${login}`);
    } else {
      alert('Wrong password');
    }
  } else {
    alert("I don't know you");
  }
}


/* ============================================================
   ЗАВДАННЯ 4  (непарні номери)
   Станція з продажу ремонтних дроїдів.
   Оголоси функцію makeTransaction, яка очікує два параметри, значення
   яких будуть задаватися під час її виклику:
     - quantity — перший параметр, число, що містить кількість
       замовлених дроїдів
     - pricePerDroid — другий параметр, число, що містить вартість
       одного дроїда
   Напиши код функції так, щоб вона повертала рядок з повідомленням
   про покупку ремонтних дроїдів:
   "You ordered <quantity> droids worth <totalPrice> credits!", де:
     - <quantity> — це кількість замовлених дроїдів
     - <totalPrice> — це загальна вартість замовлення, тобто вартість
       усіх замовлених дроїдів
   ============================================================ */
function makeTransaction(quantity, pricePerDroid) {
  const totalPrice = quantity * pricePerDroid;
  return `You ordered ${quantity} droids worth ${totalPrice} credits!`;
}

function task4() {
  console.log(makeTransaction(5, 3000));  // You ordered 5 droids worth 15000 credits!
  console.log(makeTransaction(3, 1000));  // You ordered 3 droids worth 3000 credits!
  console.log(makeTransaction(10, 500));  // You ordered 10 droids worth 5000 credits!
}


/* ============================================================
   ЗАВДАННЯ 5  (непарні номери)
   Функція checkForSpam(message) приймає рядок (параметр message),
   перевіряє його на вміст заборонених слів spam і sale, і повертає
   результат перевірки. Слова в рядку параметра message можуть бути
   в довільному регістрі, наприклад SPAM або sAlE.
   Доповни код функції таким чином, що:
     - якщо знайдено заборонене слово (spam або sale), то функція
       повертає буль true;
     - якщо в рядку відсутні заборонені слова, функція повертає
       буль false.
   ============================================================ */
function checkForSpam(message) {
  const normalized = message.toLowerCase();
  return normalized.includes('spam') || normalized.includes('sale');
}

function task5() {
  console.log(checkForSpam('Latest technology news'));        // false
  console.log(checkForSpam('JavaScript weekly newsletter'));  // false
  console.log(checkForSpam('Get best sale offers now!'));     // true
  console.log(checkForSpam('[SPAM] How to earn fast money?')); // true
}


/* ============================================================
   ЗАВДАННЯ 6  (непарні номери)
   Напиши функцію filterArray(numbers, value), яка приймає масив чисел
   (numbers) та значення (value) як параметри. Функція повинна
   повертати новий масив лише тих чисел із масиву numbers, які більші
   за значення value.
   Усередині функції:
     - створи порожній масив, у який будеш додавати підходящі числа;
     - використай цикл для ітерації кожного елемента масиву numbers;
     - використовуй умовний оператор if усередині циклу для перевірки
       кожного елемента і додавання до свого масиву.
   Поверни свій новий масив з підходящими числами як результат.
   ============================================================ */
function filterArray(numbers, value) {
  const result = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > value) {
      result.push(numbers[i]);
    }
  }
  return result;
}

function task6() {
  console.log(filterArray([1, 2, 3, 4, 5], 3));                // [4, 5]
  console.log(filterArray([1, 2, 3, 4, 5], 4));                // [5]
  console.log(filterArray([1, 2, 3, 4, 5], 5));                // []
  console.log(filterArray([12, 24, 8, 41, 76], 38));           // [41, 76]
  console.log(filterArray([12, 24, 8, 41, 76], 20));           // [24, 41, 76]
}


/* ============================================================
   ЗАВДАННЯ 7  (варіант 9)
   1. Заданий масив цілих чисел. Побудувати новий масив, в якому
      спочатку стоять числа, що діляться на 2, потім ті, що діляться
      на 2 та 3, потім на 3. Надрукувати вхідний та вихідний масиви.
      Застосувати функції.
   2. Упорядкувати масив у порядку зростання (метод швидкого
      сортування). Надрукувати вхідний та вихідний масив.
      Застосувати функції.

   Трактування: групи не перетинаються —
     1) діляться лише на 2 (не діляться на 3);
     2) діляться і на 2, і на 3 (тобто на 6);
     3) діляться лише на 3 (не діляться на 2).
   Числа, що не діляться ні на 2, ні на 3, до нового масиву не потрапляють.
   ============================================================ */

// Частина 1: побудова нового масиву за подільністю
function divisibleBy(array, test) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      result.push(array[i]);
    }
  }
  return result;
}

function buildByDivisibility(array) {
  const by2 = divisibleBy(array, (n) => n % 2 === 0 && n % 3 !== 0);
  const by2and3 = divisibleBy(array, (n) => n % 2 === 0 && n % 3 === 0);
  const by3 = divisibleBy(array, (n) => n % 3 === 0 && n % 2 !== 0);
  return [...by2, ...by2and3, ...by3];
}

// Частина 2: швидке сортування (за зростанням)
function quickSort(array) {
  if (array.length <= 1) {
    return array;
  }
  const pivot = array[Math.floor(array.length / 2)];
  const less = [];
  const equal = [];
  const greater = [];

  for (let i = 0; i < array.length; i++) {
    if (array[i] < pivot) {
      less.push(array[i]);
    } else if (array[i] > pivot) {
      greater.push(array[i]);
    } else {
      equal.push(array[i]);
    }
  }
  return [...quickSort(less), ...equal, ...quickSort(greater)];
}

function task7() {
  const source = [7, 12, 9, 4, 18, 5, 27, 8, 30, 21, 10, 15, 36, 11, 6];

  // 1. Побудова нового масиву
  const built = buildByDivisibility(source);
  console.log('Завдання 7.1');
  console.log('Вхідний масив:', source);
  console.log('Вихідний масив:', built);

  // 2. Швидке сортування за зростанням
  const sorted = quickSort(source);
  console.log('Завдання 7.2');
  console.log('Вхідний масив:', source);
  console.log('Вихідний масив (за зростанням):', sorted);
}


/* ============================================================
   ЗАВДАННЯ 8  (непарні номери)
   Є двовимірний масив додатніх і від’ємних чисел (об’явити,
   проініціалізувати генератором випадкових чисел). Вивести у Console
   браузера.
   Створити два масиви: масив додатніх чисел і масив від’ємних чисел.
   Третій елемент у додатньому масиві заміни на від’ємне значення, яке
   буде введено за допомогою prompt.
   Вивести у Console браузера.
   ============================================================ */

// випадкове ціле від min до max, без нуля
function randomNonZero(min, max) {
  let n = 0;
  while (n === 0) {
    n = Math.floor(Math.random() * (max - min + 1)) + min;
  }
  return n;
}

function task8() {
  const rows = 4;
  const cols = 5;
  let matrix;
  let positive;
  let negative;

  // генеруємо, доки у додатніх буде щонайменше 3 елементи
  do {
    matrix = [];
    positive = [];
    negative = [];
    for (let i = 0; i < rows; i++) {
      const row = [];
      for (let j = 0; j < cols; j++) {
        const n = randomNonZero(-50, 50);
        row.push(n);
        if (n > 0) {
          positive.push(n);
        } else {
          negative.push(n);
        }
      }
      matrix.push(row);
    }
  } while (positive.length < 3);

  console.log('Двовимірний масив:');
  console.table(matrix);
  console.log('Додатні числа:', [...positive]);
  console.log('Від’ємні числа:', [...negative]);

  const input = prompt('Введіть від’ємне число для заміни третього елемента:');
  const value = Number(input);

  if (input === null || input.trim() === '' || Number.isNaN(value) || value >= 0) {
    console.log('Потрібно ввести від’ємне число. Заміну не виконано.');
    return;
  }

  positive[2] = value;
  console.log('Додатні числа після заміни третього елемента:', positive);
}


/* ============================================================
   ЗАВДАННЯ 9  (варіант 9)
   Візуальний елемент «Підказка при введенні».
   Надати можливість виведення підказки при наборі тексту у елемент
   уведення «текстове поле». Передбачити можливість створення списку
   слів-підказок.
   ============================================================ */
const hintWords = ['JavaScript', 'Java', 'JSON', 'jQuery', 'HTML', 'CSS',
                   'Console', 'Function', 'Array', 'Variable'];

// слова-підказки, що починаються з введеного тексту
function findHints(text, words) {
  const query = text.trim().toLowerCase();
  if (query === '') {
    return [];
  }
  return words.filter((word) => word.toLowerCase().startsWith(query));
}

// додавання нового слова до списку підказок
function addHintWord(word, words) {
  const clean = word.trim();
  if (clean === '') {
    return 'empty';
  }
  const exists = words.some((w) => w.toLowerCase() === clean.toLowerCase());
  if (exists) {
    return 'exists';
  }
  words.push(clean);
  return 'added';
}

function task9() {
  const input = document.getElementById('hint-input');
  const list = document.getElementById('hint-list');
  const newWord = document.getElementById('hint-new');
  const addBtn = document.getElementById('hint-add');
  const words = document.getElementById('hint-words');
  const message = document.getElementById('hint-msg');
  if (!input) {
    return;
  }

  function renderWords() {
    words.textContent = hintWords.join(', ');
  }

  function showHints() {
    const found = findHints(input.value, hintWords);
    list.innerHTML = '';
    found.forEach((word) => {
      const li = document.createElement('li');
      li.textContent = word;
      li.addEventListener('mousedown', (e) => {
        e.preventDefault();          // щоб поле не втратило фокус до вибору
        input.value = word;
        list.innerHTML = '';
      });
      list.appendChild(li);
    });
    list.hidden = found.length === 0;
  }

  input.addEventListener('input', showHints);
  input.addEventListener('focus', showHints);
  input.addEventListener('blur', () => { list.hidden = true; });

  addBtn.addEventListener('click', () => {
    const status = addHintWord(newWord.value, hintWords);
    if (status === 'added') {
      message.textContent = `Слово «${newWord.value.trim()}» додано до списку підказок`;
      newWord.value = '';
      renderWords();
    } else if (status === 'exists') {
      message.textContent = 'Таке слово вже є у списку';
    } else {
      message.textContent = 'Введіть слово';
    }
  });

  renderWords();
}


/* ============================================================
   Запуск завдань кнопками на сторінці
   ============================================================ */
const tasks = { 1: task1, 2: task2, 3: task3, 4: task4, 5: task5, 6: task6, 7: task7, 8: task8 };

document.querySelectorAll('[data-task]').forEach((button) => {
  button.addEventListener('click', () => {
    console.log(`--- Завдання ${button.dataset.task} ---`);
    tasks[button.dataset.task]();
  });
});

task9();
