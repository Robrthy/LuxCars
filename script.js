const slides = document.querySelectorAll('.slide');
let currentIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('ativo', i === index);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

// Mostra o primeiro slide logo de cara
showSlide(currentIndex);

// Troca o slide a cada 5 segundos (5000 ms)
setInterval(nextSlide, 5000);
