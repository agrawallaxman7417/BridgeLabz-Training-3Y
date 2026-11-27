// Q2 – Online Food Ordering (map + reduce + error handling)

const menu = [
    { name: "Pizza", price: 250 },
    { name: "Burger", price: 120 },
    { name: "Pasta", price: 180 },
    { name: "Sandwich", price: 100 }
];

function calculateBill(orderItems) {
    // Find each ordered item in the menu. Throw an error for unknown items.
    const priceList = orderItems.map((orderedName) => {
        const menuItem = menu.find(
            (item) => item.name.toLowerCase() === orderedName.toLowerCase()
        );

        if (!menuItem) {
            throw new Error(`Invalid menu item: ${orderedName}`);
        }

        return menuItem.price;
    });

    // Add all prices to calculate the total bill.
    return priceList.reduce((total, price) => total + price, 0);
}

try {
    const order = ["Pizza", "Burger", "Pasta"];
    console.log("Order:", order.join(", "));
    console.log("Total bill: Rs.", calculateBill(order));

    // Uncomment this example to test invalid-item error handling:
    // console.log(calculateBill(["Pizza", "Sushi"]));
} catch (error) {
    console.error("Unable to place order:", error.message);
}
