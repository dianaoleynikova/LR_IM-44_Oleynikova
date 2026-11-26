/*
  Лабораторна робота №5
  Тема: Об'єкт. Методи об'єкта. Масив об'єктів. Деструктуризація об'єктів.
        Callback. Стрілочні функції. Стрілочні функції як колбеки.
        Перебираючі методи масиву.
  Студентка: Олєйнікова Діана, ІМ-44, номер за списком 19, варіант 9.

  Практичне завдання №1 — завдання варіанта 9 за таблицею:
    Об'єкт 3, 9 · Методи об'єкта 4, 9 · Масив об'єктів 1, 9 ·
    Деструктуризація 2, 5, 9 · Callback 2, 9 · Стрілочні функції 4, 9 ·
    Стрілочні функції як колбеки 3, 6, 9 · Перебираючі методи 3, 7, 9.

  Кожне завдання — окрема функція, у якій спочатку умова (коментар),
  потім розв'язок. Усі функції запускаються по черзі в кінці файлу.
*/


/* ============================================================
   1.1 ОБ'ЄКТ
   ============================================================ */

// Завдання 3. Об'єкт «Товар»
// Створіть об'єкт product, який містить назву товару, категорію, ціну та
// кількість одиниць на складі. Виведіть інформацію про товар у вигляді
// окремих повідомлень у консоль.
function object3() {
  const product = {
    name: 'Ноутбук Lenovo IdeaPad',
    category: 'Комп’ютери',
    price: 25999,
    quantity: 12,
  };

  console.log(`Назва товару: ${product.name}`);
  console.log(`Категорія: ${product.category}`);
  console.log(`Ціна: ${product.price} грн`);
  console.log(`Кількість на складі: ${product.quantity} шт.`);
}

// Завдання 9. Вкладені об'єкти
// Створіть об'єкт user, який містить інформацію про користувача: ім'я,
// прізвище, вік та вкладений об'єкт address. Об'єкт address повинен містити
// місто, вулицю, номер будинку та поштовий індекс. Виведіть у консоль місто
// та вулицю проживання користувача.
function object9() {
  const user = {
    firstName: 'Діана',
    lastName: 'Олєйнікова',
    age: 19,
    address: {
      city: 'Київ',
      street: 'Берестейський проспект',
      house: 37,
      zip: '03056',
    },
  };

  console.log(`Місто: ${user.address.city}`);
  console.log(`Вулиця: ${user.address.street}`);
}


/* ============================================================
   1.2 МЕТОДИ ОБ'ЄКТА
   ============================================================ */

// Завдання 4. Визначення кількості властивостей
// Створіть об'єкт book, який містить щонайменше шість властивостей.
// Використовуючи метод Object.keys(), визначте кількість властивостей
// об'єкта та виведіть результат у консоль.
function methods4() {
  const book = {
    title: 'Чистий код',
    author: 'Роберт Мартін',
    year: 2008,
    genre: 'Програмування',
    pages: 464,
    publisher: 'Prentice Hall',
  };

  const keys = Object.keys(book);
  console.log('Властивості:', keys);
  console.log(`Кількість властивостей: ${keys.length}`);
}

// Завдання 9. Створення об'єкта з масиву пар
// Створіть масив пар, де кожна пара містить назву властивості та її
// значення, наприклад: [['name', 'Іван'], ['age', 20], ['city', 'Київ']].
// Використовуючи метод Object.fromEntries(), перетворіть масив на об'єкт.
// Виведіть створений об'єкт.
function methods9() {
  const pairs = [['name', 'Діана'], ['age', 19], ['city', 'Київ']];
  const person = Object.fromEntries(pairs);

  console.log('Масив пар:', pairs);
  console.log('Об’єкт:', person);
}


/* ============================================================
   1.3 МАСИВ ОБ'ЄКТІВ
   ============================================================ */

// Завдання 1. Створення масиву студентів
// Створіть масив students, який містить три об'єкти студентів. Кожен об'єкт
// повинен мати властивості id, name, age, group. Виведіть увесь масив у
// консоль.
function array1() {
  const students = [
    { id: 1, name: 'Олена', age: 19, group: 'ІМ-44' },
    { id: 2, name: 'Андрій', age: 20, group: 'ІМ-44' },
    { id: 3, name: 'Марія', age: 19, group: 'ІМ-43' },
  ];

  console.log(students);
}

// Завдання 9. Пошук найдорожчого товару
// Створіть масив із п'яти об'єктів товарів. Кожен об'єкт повинен містити id,
// name та price. За допомогою циклу знайдіть найдорожчий товар і виведіть
// його назву та ціну.
function array9() {
  const products = [
    { id: 1, name: 'Мишка', price: 450 },
    { id: 2, name: 'Клавіатура', price: 1200 },
    { id: 3, name: 'Монітор', price: 7800 },
    { id: 4, name: 'Навушники', price: 2300 },
    { id: 5, name: 'Вебкамера', price: 1500 },
  ];

  let expensive = products[0];
  for (const product of products) {
    if (product.price > expensive.price) {
      expensive = product;
    }
  }

  console.log(`Найдорожчий товар: ${expensive.name}, ціна: ${expensive.price} грн`);
}


/* ============================================================
   1.4 ДЕСТРУКТУРИЗАЦІЯ ОБ'ЄКТІВ
   ============================================================ */

// Завдання 2. Перейменування змінних під час деструктуризації
// Створіть об'єкт user із властивостями name, email, phone. Виконайте
// деструктуризацію об'єкта, перейменувавши властивості name на userName,
// а email на userEmail. Виведіть отримані значення.
function destructuring2() {
  const user = { name: 'Діана', email: 'diana@example.com', phone: '+380501234567' };

  const { name: userName, email: userEmail } = user;

  console.log(`userName: ${userName}`);
  console.log(`userEmail: ${userEmail}`);
}

// Завдання 5. Отримання решти властивостей об'єкта
// Створіть об'єкт student із властивостями name, age, group, email, phone,
// course. За допомогою деструктуризації отримайте значення name та group,
// а оператор rest (...) використайте для збереження решти властивостей в
// окремий об'єкт. Виведіть усі результати.
function destructuring5() {
  const student = {
    name: 'Діана',
    age: 19,
    group: 'ІМ-44',
    email: 'diana@example.com',
    phone: '+380501234567',
    course: 2,
  };

  const { name, group, ...rest } = student;

  console.log(`name: ${name}`);
  console.log(`group: ${group}`);
  console.log('rest:', rest);
}

// Завдання 9. Деструктуризація вкладених властивостей із перейменуванням
// Створіть об'єкт company, який містить назву компанії та вкладений об'єкт
// director із властивостями firstName, lastName, position. Використовуючи
// деструктуризацію, отримайте назву компанії та перейменуйте firstName на
// directorName. Виведіть отримані значення.
function destructuring9() {
  const company = {
    title: 'TechSoft',
    director: { firstName: 'Ігор', lastName: 'Коваленко', position: 'CEO' },
  };

  const { title, director: { firstName: directorName } } = company;

  console.log(`Компанія: ${title}`);
  console.log(`Директор: ${directorName}`);
}


/* ============================================================
   1.5 CALLBACK-ФУНКЦІЇ
   ============================================================ */

// Завдання 2. Калькулятор із використанням callback
// Створіть функцію calculate(), яка приймає два числа та функцію операції.
// Створіть чотири функції: додавання, віднімання, множення та ділення.
// Передавайте відповідну функцію як callback і виводьте результат обчислення.
function callback2() {
  function calculate(a, b, operation) {
    return operation(a, b);
  }

  function add(x, y) { return x + y; }
  function subtract(x, y) { return x - y; }
  function multiply(x, y) { return x * y; }
  function divide(x, y) { return x / y; }

  console.log(`12 + 4 = ${calculate(12, 4, add)}`);
  console.log(`12 - 4 = ${calculate(12, 4, subtract)}`);
  console.log(`12 * 4 = ${calculate(12, 4, multiply)}`);
  console.log(`12 / 4 = ${calculate(12, 4, divide)}`);
}

// Завдання 9. Власна функція для обробки масиву
// Створіть функцію processArray(), яка приймає масив чисел та функцію
// зворотного виклику. За допомогою циклу for...of переберіть елементи масиву
// та передайте кожен елемент у callback. Створіть callback, який виводить
// квадрат кожного числа.
function callback9() {
  function processArray(numbers, callback) {
    for (const number of numbers) {
      callback(number);
    }
  }

  function showSquare(n) {
    console.log(`Квадрат числа ${n} = ${n * n}`);
  }

  processArray([2, 3, 5, 8], showSquare);
}


/* ============================================================
   1.6 СТРІЛОЧНІ ФУНКЦІЇ
   ============================================================ */

// Завдання 4. Пошук більшого числа
// Створіть стрілочну функцію findMax, яка приймає два числові аргументи та
// повертає більше з них. Використайте умовний оператор або тернарний оператор.
function arrow4() {
  const findMax = (a, b) => (a > b ? a : b);

  console.log(`findMax(7, 12) = ${findMax(7, 12)}`);
  console.log(`findMax(30, 5) = ${findMax(30, 5)}`);
  console.log(`findMax(-4, -9) = ${findMax(-4, -9)}`);
}

// Завдання 9. Повернення об'єкта зі стрілочної функції
// Створіть стрілочну функцію createProduct, яка приймає назву, ціну та
// категорію товару. Функція повинна повертати об'єкт із відповідними
// властивостями. Перевірте роботу функції, створивши декілька товарів.
function arrow9() {
  const createProduct = (name, price, category) => ({ name, price, category });

  console.log(createProduct('Смартфон', 18500, 'Електроніка'));
  console.log(createProduct('Рюкзак', 1400, 'Аксесуари'));
  console.log(createProduct('Книга JavaScript', 650, 'Книги'));
}


/* ============================================================
   1.7 СТРІЛОЧНІ ФУНКЦІЇ ЯК КОЛБЕКИ
   ============================================================ */

// Завдання 3. Форматування тексту
// Створіть функцію formatText(), яка приймає текст і функцію форматування.
// Використовуючи стрілочні функції як callback, реалізуйте перетворення
// тексту на великі літери, малі літери та видалення зайвих пробілів за
// допомогою trim().
function arrowCallback3() {
  const formatText = (text, formatter) => formatter(text);

  const text = '   Hello, JavaScript!   ';
  console.log(`Великі літери: "${formatText(text, (t) => t.toUpperCase())}"`);
  console.log(`Малі літери: "${formatText(text, (t) => t.toLowerCase())}"`);
  console.log(`Без зайвих пробілів: "${formatText(text, (t) => t.trim())}"`);
}

// Завдання 6. Отримання значення з поля введення
// Створіть HTML-сторінку з текстовим полем input та кнопкою. За допомогою
// addEventListener() додайте обробник події введення тексту (input).
// Використайте стрілочну функцію як callback, щоб отримувати та виводити
// поточне значення поля введення.
function arrowCallback6() {
  const input = document.getElementById('text-input');
  const button = document.getElementById('show-btn');
  const output = document.getElementById('input-out');

  input.addEventListener('input', (event) => {
    console.log(`Поточне значення: ${event.target.value}`);
    output.textContent = `Ви ввели: ${event.target.value}`;
  });

  button.addEventListener('click', () => {
    console.log(`Кнопка натиснута. Значення поля: ${input.value}`);
  });
}

// Завдання 9. Використання стрілочної функції з Promise
// Створіть об'єкт Promise, який повертає повідомлення "Дані успішно
// завантажено". За допомогою методу .then() та стрілочної функції
// отримайте результат виконання Promise і виведіть його в консоль.
// Додайте обробку помилки за допомогою .catch().
function arrowCallback9() {
  const loadData = new Promise((resolve, reject) => {
    const success = true;
    if (success) {
      resolve('Дані успішно завантажено');
    } else {
      reject(new Error('Помилка завантаження'));
    }
  });

  return loadData
    .then((message) => console.log(message))
    .catch((error) => console.log(`Помилка: ${error.message}`));
}


/* ============================================================
   1.8 ПЕРЕБИРАЮЧІ МЕТОДИ МАСИВУ
   ============================================================ */

// Завдання 3. Фільтрація масиву за допомогою filter()
// Створіть масив об'єктів students із властивостями name, age, grade.
// Використовуючи метод filter(), створіть новий масив студентів, оцінка яких
// більша або дорівнює 80 балам. Виведіть результат у консоль.
function iterate3() {
  const students = [
    { name: 'Олена', age: 19, grade: 95 },
    { name: 'Андрій', age: 20, grade: 72 },
    { name: 'Марія', age: 19, grade: 88 },
    { name: 'Іван', age: 21, grade: 54 },
    { name: 'Софія', age: 20, grade: 80 },
  ];

  const good = students.filter((student) => student.grade >= 80);
  console.log(good);
}

// Завдання 7. Перевірка всіх елементів за допомогою every()
// Створіть масив об'єктів students, кожен із яких містить властивості name та
// grade. Використовуючи метод every(), перевірте, чи всі студенти отримали
// оцінку не менше 60 балів. Виведіть результат перевірки.
function iterate7() {
  const students = [
    { name: 'Олена', grade: 95 },
    { name: 'Андрій', grade: 72 },
    { name: 'Марія', grade: 88 },
    { name: 'Іван', grade: 54 },
  ];

  const allPassed = students.every((student) => student.grade >= 60);
  console.log(`Усі отримали не менше 60 балів: ${allPassed}`);

  const passedGroup = students.filter((s) => s.grade >= 60);
  console.log(`Без студента з оцінкою нижче 60: ${passedGroup.every((s) => s.grade >= 60)}`);
}

// Завдання 9. Перетворення масиву за допомогою flatMap()
// Створіть масив об'єктів students, кожен із яких містить властивості name та
// subjects (масив навчальних дисциплін). Використовуючи метод flatMap(),
// сформуйте один загальний масив усіх навчальних дисциплін студентів.
// Виведіть отриманий масив.
function iterate9() {
  const students = [
    { name: 'Олена', subjects: ['Математика', 'Програмування'] },
    { name: 'Андрій', subjects: ['Фізика', 'Web-технології'] },
    { name: 'Марія', subjects: ['Бази даних', 'Англійська'] },
  ];

  const subjects = students.flatMap((student) => student.subjects);
  console.log(subjects);
}


/* ============================================================
   ПРАКТИЧНЕ ЗАВДАННЯ №2 — практичні контрольні завдання
   (у тексті ЛР №5 розділ «Практичне завдання №2» порожній, тому
   виконано практичні контрольні завдання з кінця методички)
   ============================================================ */
function practice() {
  // 1. Створити об'єкт book із властивостями title, author, year, price.
  //    Вивести значення всіх властивостей у консоль.
  // 2. Додати до об'єкта метод, який формує та повертає інформаційний
  //    рядок про книгу.
  const book = {
    title: 'Eloquent JavaScript',
    author: 'Marijn Haverbeke',
    year: 2018,
    price: 780,
    getInfo() {
      return `«${this.title}», ${this.author}, ${this.year} р., ${this.price} грн`;
    },
  };
  for (const key in book) {
    if (typeof book[key] !== 'function') {
      console.log(`${key}: ${book[key]}`);
    }
  }
  console.log(book.getInfo());

  // 3. Створити масив із п'яти об'єктів student, кожен з яких містить ім'я,
  //    вік та середній бал.
  const students = [
    { name: 'Олена', age: 19, average: 95 },
    { name: 'Андрій', age: 20, average: 72 },
    { name: 'Марія', age: 19, average: 100 },
    { name: 'Іван', age: 21, average: 64 },
    { name: 'Софія', age: 20, average: 88 },
  ];

  // 4. Використати деструктуризацію для отримання імені та середнього бала.
  const { name, average } = students[0];
  console.log(`Деструктуризація: ${name}, середній бал ${average}`);

  // 5. Функція, яка приймає два числа та callback для арифметичної операції.
  const operate = (a, b, callback) => callback(a, b);
  console.log(`operate(6, 7, додавання) = ${operate(6, 7, (x, y) => x + y)}`);

  // 6. Переписати функцію добутку двох чисел у вигляді стрілочної функції.
  function multiplyOld(a, b) { return a * b; }
  const multiply = (a, b) => a * b;
  console.log(`multiplyOld(6, 7) = ${multiplyOld(6, 7)}, multiply(6, 7) = ${multiply(6, 7)}`);

  // 7. forEach() — вивести імена всіх студентів.
  students.forEach((student) => console.log(`forEach: ${student.name}`));

  // 8. map() — новий масив із іменами студентів.
  console.log('map:', students.map((student) => student.name));

  // 9. filter() — студенти, середній бал яких більший за 80.
  console.log('filter (> 80):', students.filter((student) => student.average > 80));

  // 10. find() — знайти студента за заданим ім'ям.
  console.log('find (Марія):', students.find((student) => student.name === 'Марія'));

  // 11. some() — чи є студент із середнім балом 100.
  console.log(`some (є 100): ${students.some((student) => student.average === 100)}`);

  // 12. every() — чи всі студенти мають середній бал не нижче 60.
  console.log(`every (≥ 60): ${students.every((student) => student.average >= 60)}`);
}


/* ============================================================
   Запуск усіх завдань по черзі
   ============================================================ */
const lessons = [
  ['1.1 Об’єкт: завдання 3', object3],
  ['1.1 Об’єкт: завдання 9', object9],
  ['1.2 Методи об’єкта: завдання 4', methods4],
  ['1.2 Методи об’єкта: завдання 9', methods9],
  ['1.3 Масив об’єктів: завдання 1', array1],
  ['1.3 Масив об’єктів: завдання 9', array9],
  ['1.4 Деструктуризація: завдання 2', destructuring2],
  ['1.4 Деструктуризація: завдання 5', destructuring5],
  ['1.4 Деструктуризація: завдання 9', destructuring9],
  ['1.5 Callback: завдання 2', callback2],
  ['1.5 Callback: завдання 9', callback9],
  ['1.6 Стрілочні функції: завдання 4', arrow4],
  ['1.6 Стрілочні функції: завдання 9', arrow9],
  ['1.7 Стрілочні функції як колбеки: завдання 3', arrowCallback3],
  ['1.7 Стрілочні функції як колбеки: завдання 6', arrowCallback6],
  ['1.7 Стрілочні функції як колбеки: завдання 9', arrowCallback9],
  ['1.8 Перебираючі методи: завдання 3', iterate3],
  ['1.8 Перебираючі методи: завдання 7', iterate7],
  ['1.8 Перебираючі методи: завдання 9', iterate9],
  ['Практичне завдання №2', practice],
];

(async () => {
  for (const [title, run] of lessons) {
    console.log(`=== ${title} ===`);
    await run();
  }
})();
