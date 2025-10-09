const places = [
  {
    id: 1,
    title: "Red Lifeguard Stand",
    image: "/images/image12.jpg",
  },
  {
    id: 2,
    title: "Mountain Camp",
    image: "/images/image2.jpg",
  },
  {
    id: 3,
    title: "Forest Hideout",
    image: "/images/image3.jpg",
  },
  {
    id: 4,
    title: "Beach Paradise",
    image: "/images/image4.jpg",
  },
];

const randomTexts = [
  "Escape the city noise and reconnect with nature in this peaceful destination. Here you can enjoy long walks through lush forests, breathe fresh mountain air, and listen to the calming sounds of birds and rivers. Whether you're camping or hiking, every moment brings tranquility and a chance to recharge your soul.",
  
  "Wake up to the sound of birds and the smell of fresh air — your dream camp awaits. Spend your days exploring hidden trails, discovering scenic viewpoints, and gathering around the campfire in the evening to share stories and laughter. This is the perfect place to relax and create unforgettable memories with loved ones.",
  
  "Adventure begins here! Enjoy hiking, campfires, and starry nights under the open sky. Discover secret spots for fishing, swimming, and outdoor fun, or simply sit quietly by a serene lake and watch the sunlight dance on the water. Every corner of this destination offers something new to explore and cherish.",
  
  "Find your perfect getaway and create unforgettable memories. Surrounded by untouched landscapes, you'll experience a peaceful escape from the hustle and bustle of daily life. Hike along winding trails, enjoy breathtaking panoramic views, and immerse yourself in the beauty of nature at its finest.",
  
  "Relax under the stars and let the gentle breeze calm your mind and soul. Spend the day exploring scenic paths, taking photos of stunning landscapes, and enjoying picnics in beautiful meadows. In the evening, cozy up near the campfire, roast marshmallows, and let the serenity of the night envelop you.",
];



const readMoreLinks = document.querySelectorAll(".place__link");

if (readMoreLinks.length > 0) {
  readMoreLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      
      const place = e.target.closest(".place");
      if (!place) return;

      const imgSrc = place.querySelector(".place__img").src;
      const title = place.querySelector(".place__title").textContent.trim();

      localStorage.setItem("selectedPlace", JSON.stringify({ imgSrc, title }));

      window.location.href = "html/destination.html";
    });
  });
}

if (window.location.pathname.includes("destination.html")) {
  const data = JSON.parse(localStorage.getItem("selectedPlace"));

  if (data) {
    const randomText =
      randomTexts[Math.floor(Math.random() * randomTexts.length)];

    document.getElementById("destination-img").src = data.imgSrc;
    document.getElementById("destination-img").alt = data.title;
    document.getElementById("destination-title").textContent = data.title;
    document.getElementById("destination-desc").textContent = randomText;
  }
}
