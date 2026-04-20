function login(){

    let email = document.getElementById("email").value.trim().toLowerCase();
    let pass = document.getElementById("pass").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let found = users.find(u => 
        u.email === email && u.pass === pass
    );

    if(found){
        localStorage.setItem("currentUser", JSON.stringify(found));
        alert("Login Success ✅");
        window.location.href = "index.html";
    }else{
        alert("Invalid Email or Password ❌");
    }
}


// ADMIN LOGIN
function adminLogin(){

    let email = document.getElementById("adminEmail").value;
    let pass = document.getElementById("adminPass").value;
    let sec = document.getElementById("secret").value;

    let correctEmail = "admin@gpbbsr.com";
    let correctPass = "admin123";
    let correctSecret = "GPB2026";

    if(email === correctEmail && pass === correctPass && sec === correctSecret){

        localStorage.setItem("adminData", JSON.stringify({email}));

        alert("Admin Login Success ✅");

        window.location.href = "adminDashboard.html";

    }else{
        alert("Invalid Admin Details ❌");
    }
}


// ADMIN POPUP
document.addEventListener("keydown", function(e){
    if(e.ctrlKey && e.key.toLowerCase() === "a"){
        e.preventDefault();
        document.getElementById("adminPopup").style.display = "flex";
    }
});

window.onclick = function(e){
    if(e.target.id === "adminPopup"){
        document.getElementById("adminPopup").style.display = "none";
    }
};