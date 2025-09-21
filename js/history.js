const historyData = JSON.parse(localStorage.getItem("history")) || [];
const tbody = document.getElementById("historyTable");
historyData.forEach(h => {
  const tr = document.createElement("tr");
  tr.innerHTML = `<td>${h.product}</td><td>${h.date}</td><td>Rp${parseInt(h.price).toLocaleString()}</td><td>${h.status}</td>`;
  tbody.appendChild(tr);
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