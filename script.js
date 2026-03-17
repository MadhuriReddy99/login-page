function validateLogin() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("error-msg");

    // Simple validation
    if (username === "admin" && password === "1234") {
        alert("Login Successful!");
        return true;
    } else {
        errorMsg.textContent = "Invalid Username or Password";
        return false;
    }
}