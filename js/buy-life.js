document.addEventListener("DOMContentLoaded", () => {
  const lifeForm = document.getElementById("lifeForm");
  if (lifeForm) {
    lifeForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const age = parseInt(document.getElementById("age").value);
      const coverage = parseInt(document.getElementById("coverage").value);

      let premium = 0;
      if (age <= 25) premium = coverage * 0.01;
      else if (age <= 40) premium = coverage * 0.015;
      else if (age <= 60) premium = coverage * 0.025;
      else premium = coverage * 0.04;

      localStorage.setItem("lastPremium", premium);
      localStorage.setItem("lastProduct", "Life Insurance");

      document.getElementById("lifeResult").textContent =
        "Premium per year: Rp" + premium.toLocaleString();

      document.getElementById("checkoutBtn").style.display = "block";
    });
  }
});
