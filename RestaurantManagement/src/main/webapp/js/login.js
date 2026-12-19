
document.getElementById("loginForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;

    const usernameError = document.getElementById("loginUsernameError");
    const passwordError = document.getElementById("loginPasswordError");
    const message = document.getElementById("loginMessage");

    usernameError.textContent = "";
    passwordError.textContent = "";
    message.textContent = "";

    if (username === "") {
        usernameError.textContent = "Username is required";
        return;
    }

    if (password === "") {
        passwordError.textContent = "Password is required";
        return;
    }

    try {
        const response = await fetch("api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                username: username,
                password: password
            })
        });

        const result = await response.json();

        if (response.ok) {
            message.style.color = "green";
            message.textContent = result.message;

            window.location.href = "dashboard.html";
        } else {
            message.style.color = "red";
            message.textContent = result.message;
        }

    } catch (error) {
        message.style.color = "red";
        message.textContent = "Unable to connect to the server.";
        console.error(error);
    }
});
