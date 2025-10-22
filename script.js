// ===== Modal Logic =====
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalClose = document.querySelector(".modal-close");

document.querySelectorAll(".project-thumb").forEach(btn => {
  btn.addEventListener("click", () => {
    modalImg.src = btn.querySelector("img").src;
    modalTitle.textContent = btn.dataset.title;
    modalDesc.textContent = btn.dataset.desc;
    modal.style.display = "flex";
  });
});

modalClose.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});

// ===== Behance Link (optional) =====
const behanceLink = document.getElementById("behanceLink");
const behanceFooter = document.getElementById("behanceFooter");
const emailText = document.getElementById("emailText");
const year = document.getElementById("year");

behanceLink.href = "https://www.behance.net/jounier";
behanceFooter.href = behanceLink.href;
emailText.textContent = "jounierdesign@gmail.com"; 
year.textContent = new Date().getFullYear();
