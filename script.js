function login(){

  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;
  let message = document.getElementById("message");

  if(user === "admin" && pass === "123"){
    message.innerHTML = "Login successful 🚀";
  }else{
    message.innerHTML = "Invalid username or password ❌";
    message.style.color = "red";
  }

}