const price = 12000;
const vatRate = 0.075; // 7.5%

const vatAmount = price * vatRate;
const totalPrice = price + vatAmount;

console.log(`The price is ₦${price}, the VAT is ₦${vatAmount}, and the total is ₦${totalPrice}.`);



