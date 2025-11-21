// scare button
const scareBtn = document.getElementById("scareBtn");
scareBtn.addEventListener("click", () => {
const audio = new Audio("https://www.myinstants.com/media/sounds/evil-laugh.mp3");
audio.play();
alert("БУУУ! 👻");
});


// slider
const slides = document.querySelectorAll('.slide');
let index = 0;
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');


function updateSlider(){
slides.forEach(s => s.classList.remove('active'));
slides[index].classList.add('active');
}


next.onclick = () => {
index = (index + 1) % slides.length;
updateSlider();
};


prev.onclick = () => {
index = (index - 1 + slides.length) % slides.length;
updateSlider();
};