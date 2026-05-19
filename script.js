

  /* ================= SLIDER ================= */
  const slides = document.querySelector(".slides");
  const images = document.querySelectorAll(".slides img");
  const dotsContainer = document.querySelector(".dots");

  let index = 0;
  let autoSlide;

  if (slides && images.length > 0 && dotsContainer) {

    images.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.className = "dot";
      if (i === 0) dot.classList.add("active");

      dot.addEventListener("click", () => {
        index = i;
        updateSlider();
        resetAutoSlide();
      });

      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot");

    function updateSlider() {
      slides.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach(dot => dot.classList.remove("active"));
      dots[index].classList.add("active");
    }

    function nextSlide() {
      index = (index + 1) % images.length;
      updateSlider();
    }

    function resetAutoSlide() {
      clearInterval(autoSlide);
      autoSlide = setInterval(nextSlide, 3000);
    }

    autoSlide = setInterval(nextSlide, 3000);
  }

  let startX = 0;
let endX = 0;
let isDragging = false;

// Touch (mobile)
slides.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

slides.addEventListener("touchend", (e) => {
  endX = e.changedTouches[0].clientX;
  handleSwipe();
});

// Mouse (desktop)
slides.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.clientX;
});

slides.addEventListener("mouseup", (e) => {
  if (!isDragging) return;
  isDragging = false;
  endX = e.clientX;
  handleSwipe();
});

function handleSwipe() {
  const diff = startX - endX;

  if (Math.abs(diff) < 50) return; // ignore small moves

  if (diff > 0) {
    // swipe left → next
    nextSlide();
  } else {
    // swipe right → previous
    index = (index - 1 + images.length) % images.length;
    updateSlider();
  }

  resetAutoSlide();
}


  /* ================= HAMBURGER MENU ================= */
  const hamburger = document.getElementById("hamburger");
  const navMobile = document.getElementById("navMobile");

  if (hamburger && navMobile) {
    hamburger.addEventListener("click", () => {
      navMobile.classList.toggle("open");
    });

    navMobile.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navMobile.classList.remove("open");
      });
    });
  }
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  const header = document.querySelector(".site-header");

  if (!navbar || !header) return;

  const triggerPoint = header.offsetHeight;

  if (window.scrollY >= triggerPoint) {
    navbar.style.position = "fixed";
    navbar.style.top = "0";
    navbar.style.left = "0";
    navbar.style.width = "100%";
    navbar.style.zIndex = "9999";
  } else {
    navbar.style.position = "relative";
  }
});

