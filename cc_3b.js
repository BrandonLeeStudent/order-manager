let inventory = [{
    sku: "432",
    name: "Sprite",
    price: 3.99,
    stock: 100
},
{
    sku: "543",
    name: "Coke",
    price: 3.99,
    stock: 150
},
{
    sku: "654",
    name: "Fanta",
    price: 3.99,
    stock: 200
},
{
    sku: "765",
    name: "Diet Coke",
    price: 3.99,
    stock: 250
}]
inventory.forEach(product => {
    console.log(`${product.sku} | ${product.name} | $${product.price} | Stock: ${product.stock}`);
}) // 432 | Sprite | $3.99 | Stock: 100
console.log(inventory[0]) // { sku: '432', name: 'Sprite', price: 3.99, stock: 100 }
console.log(inventory[1]) // { sku: '543', name: 'Coke', price: 3.99, stock: 150 }
console.log(inventory[2]) // { sku: '654', name: 'Fanta', price: 3.99, stock: 200 }
console.log(inventory[3]) // { sku: '765', name: 'Diet Coke', price: 3.99, stock: 250 }

inventory.push({
    sku: "876",
    name: "Dr. Pepper",
    price: 3.99,
    stock: 125
})
console.log(inventory[4]) // { sku: '876', name: 'Dr. Pepper', price: 3.99, stock: 125 }
inventory.pop()
console.log(inventory[4]) // undefined
console.log(inventory.length) // 4
console.log(inventory[3]) // { sku: '765', name: 'Diet Coke', price: 3.99, stock: 250 }

inventory[0].price -= 0.99
console.log(inventory[0]) // { sku: '432', name: 'Sprite', price: 3.0, stock: 100 }

inventory[1].stock += 200
console.log(inventory[1]) // { sku: '543', name: 'Coke', price: 3.99, stock: 350 }

let orders = [
    {
        orderId: "A001",
        items: [
            { sku: "432", quantity: 2 },
            { sku: "543", quantity: 2 }],
        orderId: "A002",
        items: [
            { sku: "654", quantity: 5 },
            { sku: "765", quantity: 3 }]
        }
]

function processOrders(orders) {
   orders.forEach(order => {
      let orderTotal = 0;
      order.items.forEach(item => {
         let product = inventory.find(p => p.sku === item.sku);
         if (product && product.stock >= item.quantity) {
            orderTotal += item.quantity * product.price;
         } else {
            console.log("Insufficient stock for order " + order.orderId);
         }
      });
      console.log("Order Total for " + order.orderId + ": $" + orderTotal.toFixed(2));
   });
}
processOrders(orders)[0] // Order Total for A001: $15.96
processOrders(orders)[1] // Order Total for A002: $39.92

totalInventoryValue =inventory.reduce((totalValue, product) => totalValue + (product.price * product.stock), 0) // 2995.0
low_stockItems = inventory.filter(product => product.stock <= 5) // [ { sku: '432', name: 'Sprite', price: 3, stock: 100 } ]
priceList = inventory.map(product => `${product.sku} - $${product.price}`)
priceList // [ '432 - $3', '543 - $3.99', '654 - $3.99', '765 - $3.99' ]
low_stockItems //
totalInventoryValue // 2995.0