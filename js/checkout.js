const premium = localStorage.getItem("lastPremium");
const product = localStorage.getItem("lastProduct") || "Insurance Product";

const info = document.getElementById("checkoutInfo");
if (premium) {
  info.textContent =
    "You need to pay Rp" + parseInt(premium).toLocaleString() + " for " + product;
}

document.getElementById("payBtn").addEventListener("click", () => {
  let history = JSON.parse(localStorage.getItem("history")) || [];
  history.push({
    product: product,
    date: new Date().toLocaleString(),
    price: premium,
    status: "Paid"
  });
  localStorage.setItem("history", JSON.stringify(history));
  window.location.href = "history.html";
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