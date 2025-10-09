// ===== Slider with auto & parallax effect =====
const slides = document.querySelector(".slides");
const slideImgs = document.querySelectorAll(".slides img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;

function showSlide(idx){
  const width = slideImgs[0].clientWidth;
  slides.style.transform = `translateX(${-width * idx}px)`;
}

// Buttons
nextBtn.addEventListener("click", () => {
  index = (index + 1) % slideImgs.length;
  showSlide(index);
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + slideImgs.length) % slideImgs.length;
  showSlide(index);
});

// Auto slide
setInterval(() => {
  index = (index + 1) % slideImgs.length;
  showSlide(index);
}, 4000);

// Update slide on resize
window.addEventListener("resize", () => showSlide(index));

// ===== Lightbox =====
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const lightboxTitle = document.querySelector(".lightbox-title");
const closeBtn = document.querySelector(".close");

galleryItems.forEach(item => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img").src;
    const title = item.dataset.title;

    lightboxImg.src = img;
    lightboxTitle.textContent = title;
    lightbox.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
  if(e.target === lightbox) lightbox.style.display = "none";
});
