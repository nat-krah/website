// =============================
// About overlay toggle
// =============================
const aboutBtn = document.querySelector(".aboutPopUpBtn");
const aboutSec = document.getElementById("about");

function toggleAbout() {
    aboutSec.classList.toggle("show");
}

aboutBtn.addEventListener("click", toggleAbout);
aboutSec.addEventListener("click", toggleAbout);