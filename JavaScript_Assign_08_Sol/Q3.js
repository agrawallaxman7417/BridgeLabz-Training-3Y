// Q3 – Product Discount System using constructor function and prototype

function Product(name, price) {
    this.name = name;
    this.price = price;
}

// Shared prototype method: calculates and returns the discounted price.
Product.prototype.applyDiscount = function (percent) {
    if (percent < 0 || percent > 100) {
        throw new Error("Discount must be between 0 and 100.");
    }

    return this.price - (this.price * percent / 100);
};

const products = [
    new Product("Laptop", 60000),
    new Product("Headphones", 3000),
    new Product("Keyboard", 1500)
];

const discounts = [10, 20, 15];

products.forEach((product, index) => {
    const finalPrice = product.applyDiscount(discounts[index]);
    console.log(
        `${product.name}: Original = Rs. ${product.price}, Discount = ${discounts[index]}%, Final = Rs. ${finalPrice.toFixed(2)}`
    );
});

// Abstraction: callers use applyDiscount(percent) without needing to
// repeat or know the internal discount calculation formula.
