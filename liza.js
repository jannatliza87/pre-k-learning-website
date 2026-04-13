// 1. Click interaction
function playSound() {
    alert("Good job! 🎉");
}

// 2. Modal
function showModal(num) {
    document.getElementById("modal").style.display = "block";
    document.getElementById("modalText").innerText = "You clicked " + num;
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// 3. Slider
let index = 0;
function nextSlide() {
    let slides = document.querySelectorAll(".slide");
    slides[index].style.display = "none";
    index = (index + 1) % slides.length;
    slides[index].style.display = "block";
}

// 4. Scroll to top
window.onscroll = function () {
    let btn = document.getElementById("topBtn");
    btn.style.display = window.scrollY > 200 ? "block" : "none";
};

function topFunction() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}