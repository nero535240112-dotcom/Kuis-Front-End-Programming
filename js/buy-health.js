const healthForm = document.getElementById("healthForm");
if (healthForm) {
  healthForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const age = parseInt(document.getElementById("age").value);
    const coverage = parseInt(document.getElementById("coverage").value);

    let premium = 0;
    if (age <= 25) premium = coverage * 0.02;
    else if (age <= 40) premium = coverage * 0.03;
    else if (age <= 60) premium = coverage * 0.05;
    else premium = coverage * 0.08;

    localStorage.setItem("lastPremium", premium);
    localStorage.setItem("lastProduct", "Health Insurance");
    document.getElementById("healthResult").textContent =
      "Premium per year: Rp" + premium.toLocaleString();

    localStorage.setItem("lastPremium", premium);
    document.getElementById("checkoutBtn").style.display = "block";
  });
}