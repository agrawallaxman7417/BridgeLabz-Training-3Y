// Q4 – Fetch all three endpoints concurrently with Promise.all()
const apiBase = "http://localhost:3004";

async function loadDashboard() {
    const outputElements = {
        users: document.getElementById("users"),
        orders: document.getElementById("orders"),
        products: document.getElementById("products")
    };
    const warning = document.getElementById("warning");

    try {
        // Promise.all starts all requests together and waits for all of them.
        const [usersResponse, ordersResponse, productsResponse] = await Promise.all([
            fetch(`${apiBase}/users`),
            fetch(`${apiBase}/orders`),
            fetch(`${apiBase}/products`)
        ]);

        if (!usersResponse.ok || !ordersResponse.ok || !productsResponse.ok) {
            throw new Error("One or more API requests failed.");
        }

        const [users, orders, products] = await Promise.all([
            usersResponse.json(),
            ordersResponse.json(),
            productsResponse.json()
        ]);

        outputElements.users.textContent = users.length;
        outputElements.orders.textContent = orders.length;
        outputElements.products.textContent = products.length;
    } catch (error) {
        // If any endpoint fails, show the required warning and keep available counts.
        warning.textContent = "Some data could not be loaded.";
        console.error(error);
        Object.values(outputElements).forEach((element) => {
            if (element.classList.contains("skeleton")) element.textContent = "Unavailable";
        });
    } finally {
        Object.values(outputElements).forEach((element) => element.classList.remove("skeleton"));
    }
}

loadDashboard();
