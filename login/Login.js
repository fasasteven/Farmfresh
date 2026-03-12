"use strict"
const form = document.querySelector(".login-wrapper")
console.log(form)

const login = (e) =>{
e.preventDefault()
    let email = document.getElementById("inp1").value.trim()
    let password = document.getElementById("inp2").value

    if (email === "" || password === "") {
      alert("All fields are required")
      return
    }

    let users = JSON.parse(localStorage.getItem("userDetails")) || []
    const user = users.find(u => u.email === email)

    if (user && user.password === password) {
      // store current user so other pages can check login status
      localStorage.setItem("currentUser", JSON.stringify(user));
      alert("Login successful!")
      window.location.href = "../index.html"
    } else {
      alert("Invalid email or password")
    }
}
form.addEventListener('submit', login)