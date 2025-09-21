const carForm = document.getElementById("carForm");
if (carForm) {
  carForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const year = parseInt(document.getElementById("year").value);
    const price = parseInt(document.getElementById("price").value);
    const currentYear = new Date().getFullYear();
    const age = currentYear - year;

    let premium = 0;
    if (age <= 3) premium = price * 0.025;
    else if (age <= 5 && price < 200000000) premium = price * 0.04;
    else if (age <= 5 && price >= 200000000) premium = price * 0.03;
    else premium = price * 0.05;
    
    localStorage.setItem("lastPremium", premium);
    localStorage.setItem("lastProduct", "Car Insurance");
    document.getElementById("carResult").textContent = "Premium per year: Rp" + premium.toLocaleString();
    localStorage.setItem("lastPremium", premium);
    document.getElementById("checkoutBtn").style.display = "block";
  });
}