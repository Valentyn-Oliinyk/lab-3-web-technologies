// 1.2.3 Створити за допомогою new Object() об'єкт car1
var car1 = new Object();
car1.color = "red";   
car1.maxSpeed = 220;           
car1.tuning = true;
car1["number of accidents"] = 0;

// driver — об'єкт із таблиці 2
car1.driver = new Object();
car1.driver.name = "Oliinuk Valentyn"; 
car1.driver.category = "C";
car1.driver["personal limitations"] = "No driving at night";

// 1.2.4 Створити за допомогою літерала об'єкт car2
var car2 = {
  color: "blue",
  maxSpeed: 200,
  tuning: false,
  "number of accidents": 2,
  driver: {
    name: "Oliinuk Valentyn", 
    category: "B",
    "personal limitations": null
  }
};

// 1.2.5 До car1 додати метод drive який виводить в консоль "I am not driving at night"
car1.drive = function() {
  console.log("I am not driving at night");
};

// Демонстрація
console.log("=== car1.drive() demo ===");
car1.drive(); 

// 1.2.6 До car2 додати метод drive який виводить "I can drive anytime"
car2.drive = function() {
  console.log("I can drive anytime");
};

// Демонстрація
console.log("=== car2.drive() demo ===");
car2.drive(); 

// 1.2.7 Створити конструктор для "класу" Truck
function Truck(color, weight, avgSpeed, brand, model) {
  // присвоєння властивостей
  this.color = color;
  this.weight = weight;
  this.avgSpeed = avgSpeed;
  this.brand = brand;
  this.model = model;

  // 1.2.9 Додати у конструктор метод trip (метод створюється в конструкторі)
  // (інструкція: якщо немає driver => в консоль "No driver assigned"; 
  // інакше — повідомлення з name, nightDriving та experience)
  var self = this;
  this.trip = function() {
    if (!self.driver) {
      console.log("No driver assigned");
      return;
    }
    // збираємо повідомлення
    var msg = "Driver " + self.driver.name + " ";
    if (self.driver.nightDriving) {
      msg += "drives at night ";
    } else {
      msg += "does not drive at night ";
    }
    msg += "and has " + self.driver.experience + " years of experience";
    console.log(msg);
  };
}

// 1.2.8 За допомогою prototype створити для "класу" Truck "статичний" метод AssignDriver,
// який присвоює об'єкту Truck властивість driver як об'єкт з name, nightDriving, experience.
// Увага: "статичний" метод зазвичай додають напряму до конструктора.
// В технічному сенсі ми можемо використати prototype, щоб дістатися constructor і
// призначити статичну функцію — показано нижче (коментар у коді).
Truck.prototype.constructor.AssignDriver = function(truckObject, name, nightDriving, experience) {
  // Приймаємо об'єкт truckObject (екземпляр Truck) і присвоюємо йому driver
  truckObject.driver = {
    name: name,
    nightDriving: !!nightDriving,
    experience: parseInt(experience, 10)
  };
};


// 1.2.10 Створити 2 об'єкти Truck, одному додати водія з nightDriving = true, іншому = false
var truck1 = new Truck("green", 5000, 60.5, "Volvo", "FH16");
var truck2 = new Truck("white", 4200, 55.0, "Mercedes", "Actros");

// Призначаємо водіїв (один з nightDriving = true, інший = false)
Truck.AssignDriver(truck1, "Oliinuk Valentyn", true, 10);
Truck.AssignDriver(truck2, "Valentyn", false, 3);

// Демонстрація роботи trip для обох
console.log("=== truck1.trip() demo ===");
truck1.trip(); 

console.log("=== truck2.trip() demo ===");
truck2.trip(); 

// А також демонстрація виклику trip, коли driver відсутній:
var truck3 = new Truck("black", 4800, 58.0, "Scania", "R-series");
console.log("=== truck3.trip() demo (no driver) ===");
truck3.trip(); 
