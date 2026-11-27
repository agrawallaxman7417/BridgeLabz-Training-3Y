// Q6 – Axios registration with duplicate email check (GET then POST)
const registrationForm = document.getElementById("registration");
const message = document.getElementById("message");
const usersEndpoint = "http://localhost:3006/users";

registrationForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();

    if (!name || !email) {
        message.className = "error";
        message.textContent = "Please enter both name and email.";
        return;
    }

    message.className = "muted";
    message.textContent = "Checking email...";

    try {
        // Check whether the email is already present before creating a user.
        const existingUsersResponse = await axios.get(usersEndpoint, {
            params: { email: email }
        });

        if (existingUsersResponse.data.length > 0) {
            message.className = "error";
            message.textContent = "Email already registered.";
            return;
        }

        // Email is unique, so create the new user with POST.
        await axios.post(usersEndpoint, { name, email });

        message.className = "success";
        message.textContent = "Registration successful!";
        registrationForm.reset();
    } catch (error) {
        message.className = "error";
        message.textContent = "Registration failed. Make sure JSON Server is running.";
        console.error(error);
    }
});
