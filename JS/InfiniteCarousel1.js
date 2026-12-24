const Container = document.querySelector(".container");
const carousel = document.querySelector(".carousel");
const left = document.querySelector(".left");
const right = document.querySelector(".right");
const indicator = document.querySelector(".indicator");
const root = document.documentElement;

const slides = [

  { image: "Hotels/hotel1.png", title: "Park Central Hotel", location: "Manhattan, New York", icon1: "Hotels/breakfast.svg", text1: "Breakfast", icon2: "Hotels/service.svg", text2: "Service", icon3: "Hotels/gym.svg", text3: "Gym", price: "$220", review: "4.5", number: "(153 reviews)", badge: "Hotels/like.svg", text: "Popular", color: "#A0763A" },
  { image: "Hotels/hotel2.png", title: "City Club Hotel", location: "Manhattan, New York", icon1: "Hotels/wifi.svg", text1: "WiFi", icon2: "Hotels/spa.svg", text2: "Spa", icon3: "Hotels/pool.svg", text3: "Pool", price: "$170", review: "4.6", number: "(168 reviews)", badge: "Hotels/like.svg", text: "Popular", color: "#A0763A" },
  { image: "Hotels/hotel3.png", title: "Riverside Tower", location: "Upper West Side, New York", icon1: "Hotels/service.svg", text1: "Service", icon2: "Hotels/gym.svg", text2: "Gym", icon3: "Hotels/spa.svg", text3: "Spa", price: "$160", review: "4.5", number: "(114 reviews)", badge: "Hotels/ticket.svg", text: "Value", color: "#002352" },
  { image: "Hotels/hotel4.png", title: "Hotel Scherman", location: "Midtown West, New York", icon1: "Hotels/wifi.svg", text1: "WiFi", icon2: "Hotels/breakfast.svg", text2: "Breakfast", icon3: "Hotels/pool.svg", text3: "Pool", price: "$250", review: "4.8", number: "(179 reviews)", badge: "Hotels/diamond.svg", text: "Luxury", color: "#310949" },
  { image: "Hotels/hotel5.png", title: "Arlo Midtown", location: "Manhattan, New York", icon1: "Hotels/gym.svg", text1: "Gym", icon2: "Hotels/spa.svg", text2: "Spa", icon3: "Hotels/wifi.svg", text3: "WiFi", price: "$280", review: "4.7", number: "(98 reviews)", badge: "Hotels/like.svg", text: "Popular", color: "#A0763A" },
  { image: "Hotels/hotel6.png", title: "Royalton Hotel", location: "Manhattan, New York", icon1: "Hotels/service.svg", text1: "Service", icon2: "Hotels/pool.svg", text2: "Pool", icon3: "Hotels/gym.svg", text3: "Gym", price: "$230", review: "4.6", number: "(126 reviews)", badge: "Hotels/ticket.svg", text: "Value", color: "#002352" },
  { image: "Hotels/hotel7.png", title: "West Side YMCA", location: "Upper West Side, New York", icon1: "Hotels/wifi.svg", text1: "WiFi", icon2: "Hotels/breakfast.svg", text2: "Breakfast", icon3: "Hotels/service.svg", text3: "Service", price: "$110", number: "(134 reviews)", review: "4.5", badge: "Hotels/ticket.svg", text: "Value", color: "#002352" },
  { image: "Hotels/hotel8.png", title: "The Empire Hotel", location: "Upper West Side, New York", icon1: "Hotels/pool.svg", text1: "Pool", icon2: "Hotels/breakfast.svg", text2: "Breakfast", icon3: "Hotels/spa.svg", text3: "Spa", price: "$280", review: "4.9", number: "(157 reviews)", badge: "Hotels/diamond.svg", text: "Luxury", color: "#310949" }

];


slides.forEach(slide => {

  carousel.innerHTML += `

    <li class="slide">

     <img class="image" src="${slide.image}">

     <div class="badge" style="background:${slide.color};">
      <img src="${slide.badge}">
      <span>${slide.text}</span>
     </div>

     <div class="details">

      <section class="info">

       <h1 class="title">${slide.title}</h1>

       <div class="price">
        <h1>${slide.price}</h1>
        <span>/night</span> 
       </div>
  
      </section>

      <div class="location">
       <img src="Hotels/location.svg">
       <h2>${slide.location}</h2> 
      </div>

      <ul class="features">

       <li>
        <img class="icon" src="${slide.icon1}">
        <span>${slide.text1}</span>
       </li>

       <li>
        <img class="icon" src="${slide.icon2}">
        <span>${slide.text2}</span>
       </li>

       <li>
        <img class="icon" src="${slide.icon3}">
        <span>${slide.text3}</span>
       </li>

      </ul>

      <section class="reviews">     

       <div class="review">
        <img src="Hotels/star.svg">
        <h1>${slide.review}</h1>
        <span>${slide.number}</span>
       </div>

       <button>
        <span>View Details</span>
        <img class="arrow" src="Hotels/arrow.svg">
       </button>

      </section>

     </div>

    </li>

    `;

});


let isDragging = false;
let startX = 0;
let SlidesPerView;
let previousSlidesPerView = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--x"));
let numberOfDots;
let activeIndex = 0;
let previousActiveIndex = 0;
let difference = 0;
let y;
let P = 0;


// Autoplay logic
let autoplayTimer = null;
let autoplayInterval = 3000;
let idleTimeout = null;

let totalRealSlides = document.querySelectorAll(".slide").length;

for (let i = 0; i < totalRealSlides; i++) {

  let clone = document.querySelectorAll(".slide")[i % totalRealSlides].cloneNode(true);

  carousel.appendChild(clone);

}

let currentIndex = totalRealSlides - 2;

function updateScroll() {

  for (let i = 0; i < document.querySelectorAll(".slide").length; i++) {

    document.querySelectorAll(".slide")[i].style.left = `calc(${i - currentIndex} * (var(--width) + var(--gap)) + 2*var(--gap))`;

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

  SlidesPerView = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--x"));

  numberOfDots = Math.floor(totalRealSlides / SlidesPerView);

  y = totalRealSlides % SlidesPerView;

  if (y != 0) { SlidesPerView = 1; numberOfDots = totalRealSlides; }

  activeIndex = Math.floor(activeIndex * previousSlidesPerView / SlidesPerView);

  indicator.innerHTML = "";

  for (let m = 0; m < numberOfDots; m++) {

    const dot = document.createElement("li");

    dot.classList.add("dot");

    if (m === activeIndex) { dot.classList.add("active"); }

    dot.addEventListener("click", () => {

      stopAutoplay();

      const totalDots = numberOfDots;

      const forwardDistance = (m - activeIndex + totalDots) % totalDots;

      const backwardDistance = (activeIndex - m + totalDots) % totalDots;

      const difference = forwardDistance <= backwardDistance
        ? forwardDistance
        : -backwardDistance;

      activeIndex = m;
      previousActiveIndex = activeIndex;


      const slides = carousel.querySelectorAll(".slide");

      for (let i = 0; i < Math.abs(difference * SlidesPerView); i++) {

        if (difference > 0) {

          carousel.append(slides[i]);

        } else if (difference < 0) {


          carousel.prepend(slides[slides.length - 1 - i]);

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

  document.querySelectorAll(".dot")[activeIndex].click();

  updateScroll();

  previousSlidesPerView = SlidesPerView;

}


updateLayout();
window.addEventListener("resize", updateLayout);


function forward() {

  activeIndex++;

  difference = Math.abs(previousActiveIndex - activeIndex);

  if (activeIndex > numberOfDots - 1) { activeIndex = 0; } else if (activeIndex < 0) { activeIndex = numberOfDots - 1; }

  previousActiveIndex = activeIndex;

  const slides = carousel.querySelectorAll(".slide");

  for (let i = 0; i < difference * SlidesPerView; i++) {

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

    document.querySelectorAll(".slide")[i].style.left = `calc(${i - currentIndex} * (var(--width) + var(--gap)) + 2*var(--gap) + ${dx}px)`;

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


function startAutoplay() {

  if (autoplayTimer) return;

  autoplayTimer = setInterval(() => {

    document.querySelectorAll(".slide").forEach(Slide => Slide.style.transition="0.4s");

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
