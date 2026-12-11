// კაფეს სტატუსის დაბეჭდვა
console.log("Corner Cafe is open");

const cafeName = "Corner Cafe";
let customer = "Ana";
let drink = "latte";
let cupCount = 1;
let totalPrice = 4.50;
let isPaid = false;

console.log("Customer: " + customer);
console.log("Order: " + drink + " x " + cupCount);
console.log("Total Price: $" + totalPrice);
console.log("Is Paid: " + isPaid);
console.log(`${typeof drink} ${typeof totalPrice} ${typeof isPaid}`);
console.log("Before pay");

isPaid = true;

console.log(`customer: ${customer}`);
console.log(`order: ${drink} x ${cupCount}`);
console.log(`Total Price: $${totalPrice}`);
console.log(`Is Paid: ${isPaid}`);
console.log(`${typeof drink} ${typeof totalPrice} ${typeof isPaid}`);
console.log("After pay");
