document.addEventListener('DOMContentLoaded', function () {
  const loginBtn = document.querySelector('.btn-login');
  const signupBtn = document.querySelector('.btn-signup');
  const loginMsg = document.querySelector('.login-msg');
  const greet = document.querySelector('.greet');
  const logoutBtn = document.getElementById('logoutBtn');

  function setLoggedIn(name) {
    document.body.classList.add('logged-in');
    document.body.classList.remove('logged-out');
    if (loginBtn) loginBtn.style.display = 'none';
    if (signupBtn) signupBtn.style.display = 'none';
    if (loginMsg) loginMsg.style.display = 'none';
    if (greet) {
      greet.style.display = 'inline-block';
      greet.textContent = 'Hi, ' + name;
    }
    if (logoutBtn) logoutBtn.style.display = 'inline-block';
  }

  function setLoggedOut() {
    document.body.classList.add('logged-out');
    document.body.classList.remove('logged-in');
    if (loginBtn) loginBtn.style.display = 'inline-block';
    if (signupBtn) signupBtn.style.display = 'inline-block';
    if (loginMsg) loginMsg.style.display = 'inline-block';
    if (greet) greet.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'none';
  }

  const loggedEmail = localStorage.getItem('loggedInUser');
  if (loggedEmail) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === loggedEmail);
    const displayName = (user && user.fullName) ? user.fullName : loggedEmail;
    setLoggedIn(displayName);
  } else {
    setLoggedOut();
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', function (e) {
      e.preventDefault();
      localStorage.removeItem('loggedInUser');
      setLoggedOut();
      location.reload();
    });
  }

  window.addEventListener('storage', function (ev) {
    if (ev.key === 'loggedInUser') {
      if (ev.newValue) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === ev.newValue);
        const displayName = (user && user.fullName) ? user.fullName : ev.newValue;
        setLoggedIn(displayName);
      } else {
        setLoggedOut();
      }
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const backBtn = document.querySelector(".back-btn");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      if (document.referrer !== "") {
        window.history.back();
      } else {
        window.location.href = "home.html";
      }
    });
  }
});