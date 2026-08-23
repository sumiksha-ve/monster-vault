document.getElementById("registerForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let response = await fetch("/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            email: email,
            password: password
        })
    });

    let result = await response.json();

    document.getElementById("message").innerHTML = result.message;

    if (result.success) {
        document.getElementById("registerForm").reset();
    }

});