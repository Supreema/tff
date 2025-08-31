document.querySelector(".login").addEventListener("click", function(e) {
    e.preventDefault();

    let first = document.querySelectorAll(".name")[0].value;
    let last = document.querySelectorAll(".name")[1].value;
    let email = document.querySelectorAll(".name")[2].value;
    let pass = document.querySelectorAll(".name")[3].value;
    let confirm = document.querySelectorAll(".name")[4].value;

    if (!first || !last || !email || !pass || !confirm) {
        alert("Please fill all fields.");
    }else if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email.");
    }else if (pass.length < 8) {
        alert("Password must be at least 8 characters.");
    }else if (pass !== confirm) {
        alert("Passwords do not match.");
    }else {
        alert("Sign up successful!");
    }
});
