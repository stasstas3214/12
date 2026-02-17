
// Завдання 1


const user = {
  name: "stas",
  age: 13,
  hobby: "coding",
  premium: true
};


user.mood = "happy";


user.hobby = "skydiving";


user.premium = false;


console.log("Завдання 1:");
for (const key of Object.keys(user)) {
  console.log(`${key}: ${user[key]}`);
}




// Завдання 2


function countProps(obj) {
  return Object.keys(obj).length;
}

// перевірка
console.log("\nЗавдання 2:");
console.log(countProps(user));




// Завдання 3


function findBestEmployee(employees) {
  let bestName = "";
  let maxTasks = 0;

  for (const name of Object.keys(employees)) {
    if (employees[name] > maxTasks) {
      maxTasks = employees[name];
      bestName = name;
    }
  }

  return bestName;
}


const employeesTasks = {
  Ivan: 20,
  Olena: 35,
  Petro: 15
};

console.log("\nЗавдання 3:");
console.log(findBestEmployee(employeesTasks));




// Завдання 4


function countTotalSalary(employees) {
  let total = 0;

  for (const salary of Object.values(employees)) {
    total += salary;
  }

  return total;
}


const employeesSalary = {
  Ivan: 1000,
  Olena: 1500,
  Petro: 1200
};

console.log("Завдання 4:");
console.log(countTotalSalary(employeesSalary));




//  Завдання 5


function getAllPropValues(arr, prop) {
  const result = [];

  for (const obj of arr) {
    if (prop in obj) {
      result.push(obj[prop]);
    }
  }

  return result;
}


const products = [
  { name: "Apple", price: 30, quantity: 3 },
  { name: "Banana", price: 20, quantity: 5 },
  { name: "Orange", price: 25, quantity: 2 }
];

console.log("Завдання 5:");
console.log(getAllPropValues(products, "name"));



// Завдання 6

function calculateTotalPrice(allProducts, productName) {
  let total = 0;
  for (const product of allProducts) {
    if (product.name === productName) {
      total += product.price * product.quantity;
    }
  }
  return total;
}
console.log("Завдання 6:");
console.log(calculateTotalPrice(products, "Apple"));