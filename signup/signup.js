"use strict"

function SignUp(e) {
     e.preventDefault()
     let name = document.getElementById("inp1").value.trim()
     let email = document.getElementById("inp2").value.trim()
     let confirm = document.getElementById("inp3").value
     let pass2 = document.getElementById("inp4").value

     if (confirm !== pass2) {
          alert("password does not match")
          return
     }else if (!name || !email || !confirm || !pass2) {
          alert("All fields are required")
          return
     }

     const newUser = {
          name: name,
          email: email,
          password: confirm
     }

     const users = JSON.parse(localStorage.getItem("userDetails")) || []
     users.push(newUser)
     localStorage.setItem("userDetails", JSON.stringify(users))

     // mark the new user as logged in
     localStorage.setItem("currentUser", JSON.stringify(newUser))

     // after signup, go to login page (or could redirect to home directly)
     window.location.href = "../login/LogIn.html"
}

const form = document.getElementById("handleSubmit")
form.addEventListener('submit', SignUp)