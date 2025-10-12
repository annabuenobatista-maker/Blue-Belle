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

// Wait for DOM to be loaded before initializing carousel
document.addEventListener('DOMContentLoaded', () => {
  // Carousel functionality
  let currentIndex = 0;
  const track = document.querySelector('.carousel-track');
  const items = document.querySelectorAll('.carousel-item'); // Get all items
  const itemsPerPage = 4; // Show 4 items per page
  const prevBtn = document.querySelector('.btn-prev');
  const nextBtn = document.querySelector('.btn-next');

  function updateCarousel() {
    // Calculate how much to move based on current index
    // Each item is 12.5% of the track (for 8 items in 100% view area)
    // To move 4 items (a full page), we need to move 4 * 12.5% = 50% of the total track
    const percentPerItem = 100 / items.length;  // 100/8 = 12.5% per item
    const percentPerPage = percentPerItem * itemsPerPage;  // 12.5 * 4 = 50% per page
    const movePercent = -(currentIndex * percentPerPage);
    track.style.transform = `translateX(${movePercent}%)`;
  }

  // Next button click
  nextBtn?.addEventListener('click', () => {
    const maxIndex = Math.ceil(items.length / itemsPerPage) - 1;
    if (currentIndex < maxIndex) {
      currentIndex++;
      updateCarousel();
    }
  });

  // Previous button click
  prevBtn?.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
    }
  });

  // Auto-advance carousel after a delay
  let autoSlideInterval = setInterval(() => {
    const maxIndex = Math.ceil(items.length / itemsPerPage) - 1;
    if (currentIndex < maxIndex) {
      currentIndex++;
    } else {
      currentIndex = 0; // Reset to beginning
    }
    updateCarousel();
  }, 5000); // Change slide every 5 seconds

  // Pause auto-advance when user hovers over carousel
  const carouselContainer = document.querySelector('.carousel-container');
  carouselContainer?.addEventListener('mouseenter', () => {
    clearInterval(autoSlideInterval);
  });

  // Resume auto-advance when user moves mouse away
  carouselContainer?.addEventListener('mouseleave', () => {
    autoSlideInterval = setInterval(() => {
      const maxIndex = Math.ceil(items.length / itemsPerPage) - 1;
      if (currentIndex < maxIndex) {
        currentIndex++;
      } else {
        currentIndex = 0; // Reset to beginning
      }
      updateCarousel();
    }, 5000);
  });
});