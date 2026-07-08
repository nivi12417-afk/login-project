document.getElementById("loginForm").addEventListener("submit", function(event){

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    // Default Login Credentials
    let validUsername = "admin";
    let validPassword = "12345";

    if(username === "" || password === ""){
        message.style.color = "red";
        message.innerHTML = "Please fill all fields.";
    }
    else if(username === validUsername && password === validPassword){
        message.style.color = "green";
        message.innerHTML = "Login Successful!";

        // Redirect after 2 seconds
        setTimeout(function(){
            window.location.href = "welcome.html";
        },2000);
    }
    else{
        message.style.color = "red";
        message.innerHTML = "Invalid Username or Password!";
    }

});