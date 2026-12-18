student={
    name:"ali",
    age:20,
    major:"it",
    grade:"B"
}
console.log(student);

2

car={
    brand:"Toyota",
    model:"corolla",
    color:"Blue",
    year:"2023"
};
console.log(car.brand);
console.log(car.model);

3
 book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  pages: 180,
  genre: "Fiction"
};
console.log(book["title"]);
console.log(book["author"]);

4
 student = {
  name: "Ali",
  age: 20,
  major: "Computer Science",
  grade: "B"
};
student.age = 21;
student.grade = "A";
console.log(student);

5
 customer = {
  name: "Hodan",
  phone: "0612345678",
  city: "Mogadishu"
};
customer["city"] = "Hargeisa";
console.log(customer);

6
 student = {
  name: "Amina",
  major: "Data Science"
};
student.nationality = "Somali";
student["phoneNumber"] = "0615555555"
console.log(student);

7
 student = {
  name: "Ahmed",
  age: 22,
  major: "Information Technology",
  greet() {
    console.log("Hello, my name is " + this.name);
  }
};
student.greet();

8
 bankAccount = {
  holderName: "Mohamed",
  balance: 2500,
  showBalance() {
    console.log(this.holderName, this.balance);
  }
};
bankAccount.showBalance();

9
product = {
  name: "Laptop",
  price: 750,
  quantity: 10,
  calculateTotal() {
    return this.price * this.quantity;
  }
};
console.log(product.calculateTotal());

10
 employee = {
  name: "Fatima",
  position: "Developer",
  department: "IT",
  salary: 900
};
for ( key in employee) {
  console.log(key, employee[key]);
}
11
 student = {
  name: "Hassan",
  age: 21,
  major: "Computer Science",
  grade: "A"
};
console.log(Object.keys(student));

12
student = {
  name: "Maryan",
  age: 20,
  major: "Data Science",
  grade: "B"
};
console.log(Object.values(student));

13
 product = {
  name: "Phone",
  price: 350,
  category: "Electronics",
  stock: 20
};

console.log(Object.entries(product));

14
 student = {
  name: "Ahmed",
  age: 21,
  major: "Computer Science",
  courses: ["JavaScript", "Python", "SQL"]
};
console.log(student.name);
console.log(student.courses);

15
 employee = {
  name: "Hodan",
  position: "Data Analyst",
  skills: ["Python", "SQL", "Excel", "Power BI"]
};
console.log(employee.name);
console.log(employee.skills);

16
 restaurant = {
  name: "Hodan Restaurant",
  location: "Mogadishu",
  menu: ["Rice", "Pasta", "Chicken", "Fish"]
};
console.log(restaurant.name);
console.log(restaurant.menu[0]);
console.log(restaurant.menu[restaurant.menu.length - 1]);

17
 student = {
  name: "Amina",
  courses: ["Statistics", "Python", "Machine Learning", "Database"]
};

student.courses.push("NLP");
student.courses[3] = "SQL";
console.log(student);

18
student = {
  name: "Abdullahi",
  address: {
    city: "Mogadishu",
    district: "Hodan",
    street: "Makaar"
  }
};

console.log(student.name);
console.log(student.address.city);

19
customer = {
  name: "Khadra",
  account: {
    accountNumber: "ACC5001",
    accountType: "Savings",
    balance: 3200
  }
};

console.log(customer.name);
console.log(customer.account.balance);

20
 employee = {
  name: "Hassan",
  position: "IT Manager",
  contact: {
    phone: "0611122334",
    email: "hassan@company.com"
  }
};

employee.contact.phone = "0619999999";
console.log(employee.contact);

21
student = {
  name: "Mohamed",
  studentId: "S001",
  courses: ["JavaScript", "Database", "Networking"],
  address: {
    city: "Mogadishu",
    district: "Wadajir"
  }
};
console.log(student.name);
console.log(student.courses[1]);
console.log(student.address.city);

22
product = {
  name: "Laptop",
  price: 900,
  features: ["8GB RAM", "256GB SSD", "Core i5"],
  supplier: {
    name: "SomTech",
    country: "Somalia"
  }
};
console.log(product.name);
console.log(product.features);
console.log(product.supplier.name);

23
function Student(name, age, major) {
  this.name = name;
  this.age = age;
  this.major = major;
}

 student1 = new Student("Ali", 20, "Computer Science");
 student2 = new Student("Amina", 22, "Data Science");

console.log(student1);
console.log(student2);

24
class Car {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }

  showInfo() {
    console.log(this.brand, this.year);
  }
}

const car1 = new Car("Toyota", 2022);
const car2 = new Car("BMW", 2024);
car1.showInfo();
car2.showInfo();

25
 jsonText = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

student = JSON.parse(jsonText);

console.log(student.name);
console.log(student.courses);

student.university = "Jamhuriya University";

updatedJson = JSON.stringify(student);

console.log(updatedJson);