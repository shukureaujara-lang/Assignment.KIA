const initialAirtime = 1000;
const costPerMinute = 15;
const callMinutes = 12;

const callCost = costPerMinute * callMinutes;
const remainingAirtime = initialAirtime - callCost;

console.log(`After a ${callMinutes}-minute call, you have ₦${remainingAirtime} of airtime left.`);
