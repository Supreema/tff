document.querySelector(".login").addEventListener("click", function(e) {
    e.preventDefault();

    let username = document.querySelectorAll(".name")[0].value;
    let password = document.querySelectorAll(".name")[1].value;

    if (!username || !password) {
        alert("Please fill in both fields.");
    } else if (password.length < 8) {
        alert("Password must be at least 8 characters.");
    } else {
        alert("Login successful!");
    }
});

