function signup(){

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let pass = document.getElementById("pass").value.trim();
    let role = document.getElementById("role").value;

    if(!name || !email || !pass){
        alert("Fill all fields ❗");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let existing = users.find(u => u.email === email);

    if(existing){
        alert("Account already exists ❌");
        return;
    }

    let user = { name, email, pass, role };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup Successful ✅");

    window.location.href = "login.html";
}