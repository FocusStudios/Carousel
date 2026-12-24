const Container = document.querySelector(".container");
const carousel = document.querySelector(".carousel");
const indicator = document.querySelector(".indicator");
const left = document.querySelector(".left");
const right = document.querySelector(".right");
const root = document.documentElement;

const slides = [

    { image: "Hotels/hotel1.png", title: "Park Central Hotel", location: "Manhattan, New York", icon1: "Hotels/breakfast.svg", text1: "Breakfast", icon2: "Hotels/service.svg", text2: "Service", icon3: "Hotels/gym.svg", text3: "Gym", price: "$220", review: "4.5", number: "(153 reviews)", badge: "Hotels/ticket.svg", text: "Value", color: "#002352" },
    { image: "Hotels/hotel2.png", title: "City Club Hotel", location: "Manhattan, New York", icon1: "Hotels/wifi.svg", text1: "WiFi", icon2: "Hotels/spa.svg", text2: "Spa", icon3: "Hotels/pool.svg", text3: "Pool", price: "$170", review: "4.6", number: "(168 reviews)", badge: "Hotels/like.svg", text: "Popular", color: "#A0763A" },
    { image: "Hotels/hotel3.png", title: "Riverside Tower", location: "Upper West Side, New York", icon1: "Hotels/service.svg", text1: "Service", icon2: "Hotels/gym.svg", text2: "Gym", icon3: "Hotels/spa.svg", text3: "Spa", price: "$160", review: "4.5", number: "(114 reviews)", badge: "Hotels/ticket.svg", text: "Value", color: "#002352" },
    { image: "Hotels/hotel4.png", title: "Hotel Scherman", location: "Midtown West, New York", icon1: "Hotels/wifi.svg", text1: "WiFi", icon2: "Hotels/breakfast.svg", text2: "Breakfast", icon3: "Hotels/pool.svg", text3: "Pool", price: "$250", review: "4.8", number: "(179 reviews)", badge: "Hotels/diamond.svg", text: "Luxury", color: "#310949" },
    { image: "Hotels/hotel5.png", title: "Arlo Midtown", location: "Manhattan, New York", icon1: "Hotels/gym.svg", text1: "Gym", icon2: "Hotels/spa.svg", text2: "Spa", icon3: "Hotels/wifi.svg", text3: "WiFi", price: "$280", review: "4.7", number: "(98 reviews)", badge: "Hotels/ticket.svg", text: "Value", color: "#002352" },
    { image: "Hotels/hotel6.png", title: "Royalton Hotel", location: "Manhattan, New York", icon1: "Hotels/service.svg", text1: "Service", icon2: "Hotels/pool.svg", text2: "Pool", icon3: "Hotels/gym.svg", text3: "Gym", price: "$230", review: "4.6", number: "(126 reviews)", badge: "Hotels/ticket.svg", text: "Value", color: "#002352" },
    { image: "Hotels/hotel7.png", title: "West Side YMCA", location: "Upper West Side, New York", icon1: "Hotels/wifi.svg", text1: "WiFi", icon2: "Hotels/breakfast.svg", text2: "Breakfast", icon3: "Hotels/service.svg", text3: "Service", price: "$110", number: "(134 reviews)", review: "4.5", badge: "Hotels/like.svg", text: "Popular", color: "#A0763A" },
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
let slidesInView;
let slidesPerView = slidesInView;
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
    calc(100vw - ${document.querySelectorAll(".slide").length - i} * (var(--width) + var(--gap)) - var(--gap)),
    calc(${i - slidesInView * currentIndex + x} * (var(--width) + var(--gap)) + 2*var(--gap)),
    calc(2*var(--gap) + ${i} * (var(--width) + var(--gap)))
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

    slidesInView = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--x"));

    updateScroll();

    setTimeout(() => {

        previousSlidesPerView = slidesPerView;

        slidesPerView = slidesInView;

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
    calc(100vw - ${document.querySelectorAll(".slide").length - i} * (var(--width) + var(--gap)) - var(--gap) + ${dx}px),
    calc(${i - slidesInView * currentIndex + x} * (var(--width) + var(--gap)) + 2*var(--gap) + ${dx}px),
    calc(2*var(--gap) + ${i} * (var(--width) + var(--gap)) + ${dx}px)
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
