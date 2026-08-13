function register(){

    let username=document.getElementById("username").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;

    if(username=="" || email=="" || password==""){
        alert("Please fill all fields");
        return;
    }

    let user={
        username:username,
        email:email,
        password:password
    };

    localStorage.setItem("user",JSON.stringify(user));

    alert("Registration Successful");

    showLogin();
}

function showLogin(){

    document.querySelector(".form-box").innerHTML=`

    <h2>Login</h2>

    <input type="email" id="loginEmail" placeholder="Email">

    <input type="password" id="loginPassword" placeholder="Password">

    <button onclick="login()">Login</button>

    <p>
    Don't have an account?
    <a href="index.html">Register</a>
    </p>

    `;
}

function login(){

    let email=document.getElementById("loginEmail").value;
    let password=document.getElementById("loginPassword").value;

    let user=JSON.parse(localStorage.getItem("user"));

    if(user==null){
        alert("No user found");
        return;
    }

    if(email===user.email && password===user.password){
        alert("Login Successful");
    }
    else{
        alert("Invalid Email or Password");
    }

}