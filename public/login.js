document.getElementById("loginForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let response = await fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    });

    let result = await response.json();
    console.log(result);

    document.getElementById("message").innerHTML = result.message;

    if (result.success) {

    localStorage.setItem("user_id", result.user_id);

    window.location.href = "index.html";
}
});