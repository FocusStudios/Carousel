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
let slidesInView;
let slidesPerView = Math.floor(Container.offsetWidth / (160 + 80 * (window.innerWidth - 360) / 1200));
let previousSlidesPerView;
let numberOfDots;
let currentIndex = 0;
let P = 0;
let y;
let x = 0;

// Autoplay logic
let autoplayTimer = null;
let autoplayInterval = 3000;
let idleTimeout = null;


function updateScroll() {

  if (currentIndex > (numberOfDots - 1)) { currentIndex = numberOfDots - 1; } else if (currentIndex < 0) { currentIndex = 0; }

  for (let i = 0; i < document.querySelectorAll(".slide").length; i++) {

    if (carousel.classList.contains("backward") && currentIndex == 0) { x = 0; } else if (carousel.classList.contains("forward") && currentIndex == numberOfDots - 1) { x = slidesInView - y; }

    if (y == 0) { x = 0; }

    document.querySelectorAll(".slide")[i].style.left = `clamp(
    calc(100vw - ${document.querySelectorAll(".slide").length - i} * var(--scrollWidth)),
    calc(${i - slidesInView * currentIndex + x} * var(--scrollWidth) + var(--gap) + var(--x)),
    calc(var(--gap) + ${i} * var(--scrollWidth))
  )`;


  }

  // Update Arrows
  if (currentIndex <= 0) { left.style.display = "none"; } else { left.style.display = "flex"; }
  if (currentIndex >= (numberOfDots - 1)) { right.style.display = "none"; } else { right.style.display = "flex"; }

  // Update dots
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });

}


function updateLayout() {

  if (window.innerHeight < Container.offsetHeight) {

    Container.style.position = "absolute";
    Container.style.top = "0";

  } else {

    Container.style.position = "relative";

  }

  slidesInView = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--slidesInView"));

  updateScroll();

  setTimeout(() => {

    previousSlidesPerView = slidesPerView;

    slidesPerView = Math.floor(Container.offsetWidth / (160 + 80 * (window.innerWidth - 360) / 1200));

    currentIndex = Math.floor((currentIndex * previousSlidesPerView) / slidesPerView);

    y = (document.querySelectorAll(".slide").length - slidesPerView) % slidesInView;

    numberOfDots = Math.floor((document.querySelectorAll(".slide").length - slidesPerView) / slidesInView + 1);

    if (y != 0) { numberOfDots++; }

    indicator.innerHTML = "";

    for (let i = 0; i < numberOfDots; i++) {

      const dot = document.createElement("li");

      dot.classList.add("dot");

      if (i === 0) { dot.classList.add("active"); }

      dot.addEventListener("click", () => {

        stopAutoplay();

        if (currentIndex < i) {

          carousel.classList.replace("backward", "forward");

        } else {

          carousel.classList.replace("forward", "backward");

        }

        currentIndex = i;

        updateScroll();

        resetAutoplayDelay();

        document.querySelectorAll(".dot").forEach(dot => {
          dot.classList.remove("active");
        });

        dot.classList.add("active");

      });

      indicator.appendChild(dot);

    }


    updateScroll();

  }, 300);


}


updateLayout();
window.addEventListener("resize", updateLayout);


function forward() {


  carousel.classList.replace("backward", "forward");
  currentIndex++;

  updateScroll();

}


function backward() {

  carousel.classList.replace("forward", "backward");
  currentIndex--;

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

  if (currentIndex <= 0 && dx > 0) dx = dx / 6; // resistance at start
  if (currentIndex >= (numberOfDots - 1) && dx < 0) dx = dx / 6; // resistance at end

  P = dx;


  for (let i = 0; i < document.querySelectorAll(".slide").length; i++) {

    document.querySelectorAll(".slide")[i].style.left = `clamp(
    calc(100vw - ${document.querySelectorAll(".slide").length - i} * var(--scrollWidth) + ${dx}px),
    calc(${i - slidesInView * currentIndex + x} * var(--scrollWidth) + var(--gap) + var(--x) + ${dx}px),
    calc(var(--gap) + ${i} * var(--scrollWidth) + ${dx}px)
  )`;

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

  stopAutoplay();

  document.querySelectorAll(".slide").forEach(Slide => {
    Slide.style.transition = "0.4s";
  });

  backward();

  resetAutoplayDelay();

});


right.addEventListener('click', () => {

  stopAutoplay();

  document.querySelectorAll(".slide").forEach(Slide => {
    Slide.style.transition = "0.4s";
  });

  forward();

  resetAutoplayDelay();

});



function startAutoplay() {

  if (autoplayTimer) return;

  autoplayTimer = setInterval(() => {

    document.querySelectorAll(".slide").forEach(Slide => Slide.style.transition = "0.4s");

    if (currentIndex >= numberOfDots - 1) {
      currentIndex = 0;
    } else {
      currentIndex++;
    }

    updateScroll();


  }, autoplayInterval);

}


/*let autoplayDirection = "forward";

function startAutoplay() {

 if (autoplayTimer) return;

 autoplayTimer = setInterval(() => {

   document.querySelectorAll(".slide").forEach(Slide => {
     Slide.style.transition = "0.4s";
   });

   if (autoplayDirection === "forward") {

     if (currentIndex >= numberOfDots - 1) {
       autoplayDirection = "backward";
     } else {
       forward();
     }

   } else {

     if (currentIndex <= 0) {
       autoplayDirection = "forward";
     } else {
       backward();
     }

   }

 }, autoplayInterval);

}*/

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
