// 1.2.12-1.2.13: Клас Square із властивістю a (сторона квадрата)
class Square {
  constructor(a) {
    this.a = a;
  }

  // 1.2.14 Статичний метод help
  static help() {
    console.log("Square: a quadrilateral with 4 equal sides and 4 right angles.");
  }

  // 1.2.15 Методи
  length() {
    console.log(`Perimeter: ${4 * this.a}`);
  }

  square() {
    console.log(`Area: ${this.a * this.a}`);
  }

  info() {
    console.log("=== Square Info ===");
    console.log(`Sides: ${this.a}, ${this.a}, ${this.a}, ${this.a}`);
    console.log("Angles: 90°, 90°, 90°, 90°");
    console.log(`Perimeter: ${4 * this.a}`);
    console.log(`Area: ${this.a * this.a}`);
  }
}

// 1.2.16 Клас Rectangle (успадковує від Square)
class Rectangle extends Square {
  constructor(a, b) {
    super(a);
    this.b = b;
  }

  // 1.2.17 Перевизначення методів
  static help() {
    console.log("Rectangle: a quadrilateral with opposite sides equal and all angles = 90°.");
  }

  length() {
    console.log(`Perimeter: ${2 * (this.a + this.b)}`);
  }

  square() {
    console.log(`Area: ${this.a * this.b}`);
  }

  info() {
    console.log("=== Rectangle Info ===");
    console.log(`Sides: ${this.a}, ${this.b}, ${this.a}, ${this.b}`);
    console.log("Angles: 90°, 90°, 90°, 90°");
    console.log(`Perimeter: ${2 * (this.a + this.b)}`);
    console.log(`Area: ${this.a * this.b}`);
  }
}

// 1.2.18 Клас Rhombus (успадковує від Square)
class Rhombus extends Square {
  constructor(a, alpha, beta) {
    super(a);
    this.alpha = alpha;
    this.beta = beta;
  }

  static help() {
    console.log("Rhombus: a quadrilateral with all sides equal and opposite angles equal.");
  }

  length() {
    console.log(`Perimeter: ${4 * this.a}`);
  }

  square() {
    // Формула: S = a^2 * sin(alpha)
    const radians = (Math.PI / 180) * this.alpha;
    const area = this.a * this.a * Math.sin(radians);
    console.log(`Area: ${area.toFixed(2)}`);
  }

  info() {
    console.log("=== Rhombus Info ===");
    console.log(`Sides: ${this.a}, ${this.a}, ${this.a}, ${this.a}`);
    console.log(`Angles: ${this.alpha}°, ${this.beta}°, ${this.alpha}°, ${this.beta}°`);
    console.log(`Perimeter: ${4 * this.a}`);
    const radians = (Math.PI / 180) * this.alpha;
    const area = this.a * this.a * Math.sin(radians);
    console.log(`Area: ${area.toFixed(2)}`);
  }
}

// 1.2.20 Клас Parallelogram (успадковує від Rectangle)
class Parallelogram extends Rectangle {
  constructor(a, b, alpha, beta) {
    super(a, b);
    this.alpha = alpha;
    this.beta = beta;
  }

  static help() {
    console.log("Parallelogram: a quadrilateral with opposite sides parallel and equal.");
  }

  length() {
    console.log(`Perimeter: ${2 * (this.a + this.b)}`);
  }

  square() {
    const radians = (Math.PI / 180) * this.alpha;
    const area = this.a * this.b * Math.sin(radians);
    console.log(`Area: ${area.toFixed(2)}`);
  }

  info() {
    console.log("=== Parallelogram Info ===");
    console.log(`Sides: ${this.a}, ${this.b}, ${this.a}, ${this.b}`);
    console.log(`Angles: ${this.alpha}°, ${this.beta}°, ${this.alpha}°, ${this.beta}°`);
    console.log(`Perimeter: ${2 * (this.a + this.b)}`);
    const radians = (Math.PI / 180) * this.alpha;
    const area = this.a * this.b * Math.sin(radians);
    console.log(`Area: ${area.toFixed(2)}`);
  }
}

// 1.2.22 Для класу, який НЕ був використаний для Parallelogram (Rhombus), створюємо геттери/сеттери
// Наприклад, додамо до Rhombus:
Object.defineProperties(Rhombus.prototype, {
  side: {
    get() {
      return this.a;
    },
    set(value) {
      this.a = value;
    }
  },
  obtuseAngle: {
    get() {
      return this.alpha;
    },
    set(value) {
      this.alpha = value;
    }
  },
  acuteAngle: {
    get() {
      return this.beta;
    },
    set(value) {
      this.beta = value;
    }
  }
});

// 1.2.23 Виклик статичних методів help()
console.log("=== HELP Section ===");
Square.help();
Rectangle.help();
Rhombus.help();
Parallelogram.help();

// 1.2.24 Створення об’єктів кожного класу
console.log("\n=== OBJECTS & INFO ===");

const sq = new Square(5);
sq.info();

const rect = new Rectangle(4, 8);
rect.info();

const rh = new Rhombus(6, 120, 60);
rh.info();

const par = new Parallelogram(7, 10, 110, 70);
par.info();

// Перевірка роботи геттерів/сеттерів для Rhombus
console.log("\n=== Rhombus getter/setter demo ===");
console.log("Current side:", rh.side);
rh.side = 10;
console.log("Updated side:", rh.side);
rh.info();




// (1.2.25 - 1.2.31)
// Функції, замикання, об’єкти


// 1.2.25 Створити функцію Triangular
function Triangular(a = 3, b = 4, c = 5) {
  // Використовуємо деструктуризацію для створення об'єкта
  return { a, b, c };
}

// 1.2.26 Створити 3 об’єкти, один із значеннями за замовчуванням
console.log("=== Triangular objects ===");

const triangle1 = Triangular(); // (3, 4, 5)
const triangle2 = Triangular(5, 5, 8);
const triangle3 = Triangular(6, 7, 9);

console.log(triangle1);
console.log(triangle2);
console.log(triangle3);

// 1.2.27 Функція PiMultiplier
function PiMultiplier(num) {
  // Повертає функцію, що множить π на задане число
  return function() {
    return Math.PI * num;
  };
}

// 1.2.28 Створити три функції (π*2, π*√2, π/2)
console.log("\n=== PiMultiplier demo ===");

const piTimes2 = PiMultiplier(2);
const piTimesRoot2 = PiMultiplier(Math.sqrt(2));
const piDiv2 = PiMultiplier(0.5);

console.log("π * 2 =", piTimes2().toFixed(4));
console.log("π * √2 =", piTimesRoot2().toFixed(4));
console.log("π / 2 =", piDiv2().toFixed(4));

// 1.2.29 Функція Painter
function Painter(color) {
  // Повертає функцію, яка "фарбує" об'єкт
  return function(obj) {
    if (obj && obj.type) {
      console.log(`Painting ${obj.type} in ${color} color.`);
    } else {
      console.log("No 'type' property occurred!");
    }
  };
}

// 1.2.30 Створити функції PaintBlue, PaintRed, PaintYellow
const PaintBlue = Painter("blue");
const PaintRed = Painter("red");
const PaintYellow = Painter("yellow");

// 1.2.31 Продемонструвати роботу функцій на об’єктах таблиці 12
console.log("\n=== Painter demo ===");

const obj1 = { maxSpeed: 280, color: "magenta", type: "Truck" };
const obj2 = { maxSpeed: 180, color: "purple", type: "Sportcar" };
const obj3 = { avgSpeed: 90, loadCapacity: 2400, isCar: true };

PaintBlue(obj1);   // має вивести "Painting Truck in blue color."
PaintRed(obj2);    // має вивести "Painting Sportcar in red color."
PaintYellow(obj3); // має вивести "No 'type' property occurred!"
