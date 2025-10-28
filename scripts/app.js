const navBtn = document.querySelector(".nav__btn")
const navMenu = document.querySelector(".nav-menu")
document.addEventListener('DOMContentLoaded', () => {
  const likeIcons = document.querySelectorAll('.place__like-icon');

  likeIcons.forEach(icon => {
    icon.addEventListener('click', () => {
      icon.classList.toggle('place__like-icon--fill');
    });
  });
});

let navOpen = false;
navBtn.addEventListener("click", function () {
    if (navOpen) {
        navBtn.classList.remove("nav__btn--open")
        navMenu.classList.remove("nav-menu--open")

        navOpen = false
    } else {
        navBtn.classList.add("nav__btn--open")
        navMenu.classList.add("nav-menu--open")
        navOpen = true
    }
})
// ===== Destinations "View All" =====
document.addEventListener("DOMContentLoaded", () => {
  const viewAllBtn = document.querySelector(".destinations__btn");
  const placesContainer = document.querySelector(".destinations__places");


  const allPlaces = Array.from(placesContainer.children);


  const initialCount = 8;

 
  function showInitialPlaces() {
    placesContainer.innerHTML = "";
    allPlaces.forEach((place, index) => {
      if (index < initialCount) placesContainer.appendChild(place);
    });
  }

  showInitialPlaces();

  viewAllBtn.addEventListener("click", (e) => {
    e.preventDefault();


    if (placesContainer.children.length === allPlaces.length) {
      showInitialPlaces();
      viewAllBtn.textContent = "View all";
    } else {
      
      placesContainer.innerHTML = "";
      allPlaces.forEach(place => placesContainer.appendChild(place));
      viewAllBtn.textContent = "View less";
    }
  });
});
