const Container = document.querySelector(".container");
const carousel = document.querySelector(".carousel");
const indicator = document.querySelector(".indicator");
const left = document.querySelector(".left");
const right = document.querySelector(".right");

const slides = [

  { image: "Teams/profile1.png", name: "Mark E.", display: "flex", job: "Front-End Developer", badge: "Teams/pen.svg", text: "HTML, CSS, JS" },
  { image: "Teams/profile2.png", name: "Parker K.", display: "none", job: "Full-Stack Developer", badge: "Teams/node.svg", text: "Node.js, React.js" },
  { image: "Teams/profile3.png", name: "Emma U.", display: "flex", job: "UI/UX Designer", badge: "Teams/adobe.svg", text: "Adobe XD, Illustrator" },
  { image: "Teams/profile4.png", name: "John M.", display: "flex", job: "Front-end Developer", badge: "Teams/code.svg", text: "HTML, CSS, JS" },
  { image: "Teams/profile5.png", name: "Samantha L.", display: "none", job: "Back-end Developer", badge: "Teams/server.svg", text: "PHP, MySQL" },
  { image: "Teams/profile6.png", name: "Diana S.", display: "none", job: "Back-end Developer", badge: "Teams/java.svg", text: "JS, Node.js" },
  { image: "Teams/profile7.png", name: "Adrian P.", display: "flex", job: "UI/UX Designer", badge: "Teams/figma.svg", text: "Figma, Illustrator" },
  { image: "Teams/profile8.png", name: "Talia A.", display: "flex", job: "Full-Stack Developer", badge: "Teams/vue.svg", text: "Vue.js, React.js" }

];


slides.forEach(slide => {

  carousel.innerHTML += `

    <li class="slide">

     <section class="details">

      <div class="circle">
       <img class="image" src="${slide.image}">
      </div>

      <div class="name">
       <h1>${slide.name}</h1>
       <img src="Teams/verified.svg" style="display:${slide.display};">
      </div>

      <h2>${slide.job}</h2>
        
      <div class="line"></div>

      <div class="badge">
       <img src="${slide.badge}">
       <span>${slide.text}</span>
      </div>

      </section>

    </li>

    `;

});


let isDragging = false;
let startX = 0;
let SlidesPerView;
let oldSlidesPerView;
let numberOfDots;
let activeIndex = 0;
let previousActiveIndex = 0;
let difference = 0;
let y;
let P = 0;


let totalRealSlides = document.querySelectorAll(".slide").length;

for (let i = 0; i < 2 * totalRealSlides; i++) {

  let clone = document.querySelectorAll(".slide")[i % (2 * totalRealSlides)].cloneNode(true);

  carousel.appendChild(clone);

}

let currentIndex = totalRealSlides;

function updateScroll() {

  for (let i = 0; i < document.querySelectorAll(".slide").length; i++) {

    document.querySelectorAll(".slide")[i].style.left = `calc(${i - currentIndex} * (var(--width) + var(--gap)) + var(--gap) + var(--x))`;

  }

  // Update dots
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === activeIndex);
  });

}

function updateLayout() {

  if (window.innerHeight < Container.offsetHeight) {

    Container.style.position = "absolute";
    Container.style.top = "0";

  } else {

    Container.style.position = "relative";

  }

  SlidesPerView = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--slidesInView"));

  numberOfDots = Math.floor(totalRealSlides / SlidesPerView);

  y = totalRealSlides % SlidesPerView;

  if (y != 0) { SlidesPerView = 1; numberOfDots = totalRealSlides; }

  indicator.innerHTML = "";

  for (let m = 0; m < numberOfDots; m++) {

    const dot = document.createElement("li");

    dot.classList.add("dot");

    if (m === 0) { dot.classList.add("active"); }

    dot.addEventListener("click", () => {

      stopAutoplay();

      activeIndex = m;

      difference = activeIndex - previousActiveIndex;

      previousActiveIndex = activeIndex;

      const slides = carousel.querySelectorAll(".slide");

      if (difference > 0) {

        for (let i = 0; i < Math.abs(difference * SlidesPerView); i++) {

          carousel.append(slides[i]);

        }

      } else {

        for (let i = 0; i < Math.abs(difference * SlidesPerView); i++) {

          carousel.prepend(slides[slides.length - i - 1]);

        }

      }



      updateScroll();

      document.querySelectorAll(".dot").forEach(dot => {
        dot.classList.remove("active");
      });

      dot.classList.add("active");

      resetAutoplayDelay();

    });

    indicator.appendChild(dot);

  }

  updateScroll();

}


updateLayout();
window.addEventListener("resize", updateLayout);


function forward() {

  activeIndex++;

  difference = Math.abs(previousActiveIndex - activeIndex);

  if (activeIndex > numberOfDots - 1) { activeIndex = 0; } else if (activeIndex < 0) { activeIndex = numberOfDots - 1; }

  previousActiveIndex = activeIndex;

  const slides = carousel.querySelectorAll(".slide");

  for (let i = 0; i < (difference * SlidesPerView); i++) {

    carousel.append(slides[i]);

  }

  updateScroll();

}


function backward() {

  activeIndex--;

  difference = Math.abs(previousActiveIndex - activeIndex);

  if (activeIndex > numberOfDots - 1) { activeIndex = 0; } else if (activeIndex < 0) { activeIndex = numberOfDots - 1; }

  previousActiveIndex = activeIndex;

  const slides = carousel.querySelectorAll(".slide");

  for (let i = 0; i < difference * SlidesPerView; i++) {

    carousel.prepend(slides[slides.length - i - 1]);

  }

  updateScroll();

}


function dragStart(e) {

  stopAutoplay();
  carousel.style.cursor = "grab";

  isDragging = false;

  document.querySelectorAll(".slide").forEach(Slide => Slide.style.transition = "0s");

  startX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;

}


function dragging(e) {

  carousel.style.cursor = "grabbing";

  let dx;

  dx = e.type.includes("touch") ? e.touches[0].clientX - startX : e.clientX - startX;

  isDragging = true;

  P = dx;

  for (let i = 0; i < document.querySelectorAll(".slide").length; i++) {

    document.querySelectorAll(".slide")[i].style.left = `calc(${i - currentIndex} * (var(--width) + var(--gap)) + var(--gap) + var(--x) + ${dx}px)`;

  }


}

function dragEnd() {

  carousel.style.cursor = "grab";

  if (!isDragging) return;
  isDragging = false;

  document.querySelectorAll(".slide").forEach(Slide => Slide.style.transition = "0.4s");

  if (P >= -60 && P <= 60) {

    updateScroll();

  } else if (P > 60) {

    backward();

  } else if (P < -60) {

    forward();

  }

  resetAutoplayDelay();

}


// Touch Events
carousel.addEventListener('touchstart', (e) => { dragStart(e); });
carousel.addEventListener('touchmove', (e) => { dragging(e); });
carousel.addEventListener('touchend', dragEnd);

let isMouseDown = false;

// Mouse Events
carousel.addEventListener('mousedown', (e) => {
  isMouseDown = true;
  dragStart(e);
});

carousel.addEventListener('mousemove', (e) => {
  if (!isMouseDown) return;
  dragging(e);
});

carousel.addEventListener('mouseup', () => {
  if (!isMouseDown) return;
  isMouseDown = false;
  dragEnd();
});

carousel.addEventListener('mouseleave', () => {
  if (!isMouseDown) return;
  isMouseDown = false;
  dragEnd();
});


// Arrows
left.addEventListener('click', () => {

  document.querySelectorAll(".slide").forEach(Slide => {
    Slide.style.transition = "0.4s";
  });

  backward();
  resetAutoplayDelay();

});


right.addEventListener('click', () => {

  document.querySelectorAll(".slide").forEach(Slide => {
    Slide.style.transition = "0.4s";
  });

  forward();
  resetAutoplayDelay();

});

// Autoplay logic
let autoplayTimer = null;
let autoplayInterval = 3000;
let idleTimeout = null;

function startAutoplay() {

  if (autoplayTimer) return;

  autoplayTimer = setInterval(() => {

    document.querySelectorAll(".slide").forEach(Slide => Slide.style.transition = "0.4s");

    forward();

  }, autoplayInterval);

}


function stopAutoplay() {

  clearInterval(autoplayTimer);
  autoplayTimer = null;
  clearTimeout(idleTimeout);

}

function resetAutoplayDelay() {

  stopAutoplay();
  clearTimeout(idleTimeout);

  idleTimeout = setTimeout(() => {
    startAutoplay();
  }, 5000);

}

resetAutoplayDelay();
