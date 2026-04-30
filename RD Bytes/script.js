const heroSlides = [
  {
    role: "Graphic Designing",
    text: "We craft visually stunning and user-friendly designs that leave a lasting impression.",
    img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e"
  },
  {
    role: "Web Development",
    text: "We build responsive, fast, and modern websites tailored to your business needs.",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
  },
  {
    role: "Mobile App Development",
    text: "We create high-performance mobile apps for Android and iOS platforms.",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  {
    role: "Digital Marketing & SEO",
    text: "Boost your online presence with smart marketing and SEO strategies.",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f"
  },
  {
    role: "UI/UX Design",
    text: "We design intuitive and engaging user experiences that convert visitors into customers.",
    img: "https://images.unsplash.com/photo-1559028012-481c04fa702d"
  }
];

let heroIndex = 0;

function updateHero() {
  const role = document.getElementById("role");
  const desc = document.getElementById("description");
  const img = document.getElementById("hero-img");

  role.classList.add("fade");
  desc.classList.add("fade");
  img.classList.add("fade");

  setTimeout(() => {
    heroIndex = (heroIndex + 1) % heroSlides.length;

    role.textContent = heroSlides[heroIndex].role;
    desc.textContent = heroSlides[heroIndex].text;
    img.src = heroSlides[heroIndex].img;

    role.classList.remove("fade");
    desc.classList.remove("fade");
    img.classList.remove("fade");
  }, 300);
}

document.addEventListener("DOMContentLoaded", function () {

  const buttons = document.querySelectorAll(".filters button");
  const cards = document.querySelectorAll(".portfolio-card");

  buttons.forEach(button => {
    button.addEventListener("click", function () {

      const filterValue = this.dataset.filter;

      // Active button
      buttons.forEach(btn => btn.classList.remove("active"));
      this.classList.add("active");

      cards.forEach(card => {
        const category = card.dataset.category;

        if (filterValue === "all" || filterValue === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });

    });
  });

});
const slides = document.querySelector(".slides");

/* Duplicate content for infinite loop */
slides.innerHTML += slides.innerHTML;

let position = 0;
const speed = 0.5; // smaller = slower

function autoScroll() {
  position += speed;

  /* Reset when half reached (infinite loop) */
  if (position >= slides.scrollWidth / 2) {
    position = 0;
  }

  slides.style.transform = `translateX(-${position}px)`;

  requestAnimationFrame(autoScroll);
}

autoScroll();
