const loginIcon = document.getElementById('login-icon');
const loginPopup = document.getElementById('login-popup');
const closeLoginButton = document.getElementById('close-login');

loginIcon.addEventListener('click', () => {
  loginPopup.classList.toggle('active');
});

if (closeLoginButton) {
  closeLoginButton.addEventListener('click', () => {
    loginPopup.classList.remove('active');
  });
}

document.addEventListener('click', (e) => {
  if (!loginPopup.contains(e.target) && e.target !== loginIcon) {
    loginPopup.classList.remove('active');
  }
});

document.addEventListener('DOMContentLoaded', function () {
  let slideIndex = 1;
  const slides = document.getElementsByClassName("mySlides");
  const dots = document.querySelectorAll(".dot");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");

  function showSlides(n) {
    if (slides.length === 0) return;
    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    for (let i = 0; i < slides.length; i++) slides[i].style.display = "none";
    for (let i = 0; i < dots.length; i++) dots[i].classList.remove("active");

    slides[slideIndex - 1].style.display = "block";
    if (dots[slideIndex - 1]) dots[slideIndex - 1].classList.add("active");
  }

  function plusSlides(n) {
    showSlides(slideIndex += n);
  }

  function currentSlide(n) {
    showSlides(slideIndex = n);
  }

  // Botões
  if (prev) prev.addEventListener("click", () => plusSlides(-1));
  if (next) next.addEventListener("click", () => plusSlides(1));

  // Pontinhos
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => currentSlide(i + 1));
  });

  // Mostra o primeiro slide ao carregar
  showSlides(slideIndex);
});
