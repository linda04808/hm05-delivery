//delivery.js ითვლის მიტანის საფასურს

const orderTotal = 42
const distanceKm = 6 
const isMember = false

let deliveryFee = 0;
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = 3 + 0.5 * distanceKm;
}

// decision
const isFreeDelivery = deliveryFee === 0;

let summary = "";
if (isFreeDelivery) {
  summary = `Order (${orderTotal}, ${distanceKm} km): Free delivery applies.`;
} else {
  summary = `Order (${orderTotal}, ${distanceKm} km): Delivery fee is ${deliveryFee}.`;
}

console.log(summary);
