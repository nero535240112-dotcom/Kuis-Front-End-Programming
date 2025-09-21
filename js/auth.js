//Login
if (!localStorage.getItem("users")) {
  localStorage.setItem("users", JSON.stringify([]));
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const pass = document.getElementById("loginPassword").value;
    const msg = document.getElementById("loginMsg");
    if (!email || !pass) {
      msg.textContent = "How am i supposed to know if it's blank?";
      msg.style.color = "red";
      return;
    }

    const users = JSON.parse(localStorage.getItem("users"));
    const user = users.find(u => u.email === email && u.password === pass);
    if (user) {
      localStorage.setItem("loggedInUser", email);
      msg.textContent = "Login successful, Welcome!";
      msg.style.color = "green";
      setTimeout(() => window.location.href = "home.html", 1000);
    } else {
      msg.textContent = "Hmm that doesn't seem right, either your email or password is incorrect";
      msg.style.color = "red";
    }   
  });
}

//Sign up
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("signupEmail").value.trim();
    const pass = document.getElementById("signupPassword").value.trim();
    const confirm = document.getElementById("signupConfirm").value.trim();
    const fullName = document.getElementById("signupName").value.trim();
    const phone = document.getElementById("signupPhone").value.trim();
    const msg = document.getElementById("signupMsg");
    if (!email || !pass || !confirm || !fullName || !phone) {
      msg.textContent = "All fields are required!";
      msg.style.color = "red";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      msg.textContent = "Well that doesn't sounds like an email.";
      msg.style.color = "red";
      return;
    }
    if (pass.length < 8) {
      msg.textContent = "Password standard these days is 8 character minimum!";
      msg.style.color = "red";
      return;
    }
    if (pass !== confirm) {
      msg.textContent = "You were supposed to retype your password in the confirm box.";
      msg.style.color = "red";
      return;
    }
    const nameRegex = /^[A-Za-z\s]{3,32}$/;
    if (!nameRegex.test(fullName)) {
      msg.textContent =
        "I asked for a name not a gamertag.";
      msg.style.color = "red";
      return;
    }
    const phoneRegex = /^08\d{8,14}$/;
    if (!phoneRegex.test(phone)) {
      msg.textContent =
        "Phone numbers start with 08, contain only digits, and be 10–16 characters long.";
      msg.style.color = "red";
      return;
    }

    const users = JSON.parse(localStorage.getItem("users"));
    if (users.some(u => u.email === email)) {
      msg.textContent = "That's weird, someone beat you to that email.";
      msg.style.color = "red";
      return;
    }

    users.push({ email, password: pass, fullName, phone });
    localStorage.setItem("users", JSON.stringify(users));

    msg.textContent = "There we go, Redirecting to login...";
    msg.style.color = "green";
    setTimeout(() => (window.location.href = "login.html"), 1500);
  });
}