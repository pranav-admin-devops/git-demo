// Welcome Popup

const popup = document.getElementById("popup");

window.onload = () => {

  setTimeout(() => {
    popup.classList.add("show");
  },500);

  setTimeout(() => {
    popup.classList.remove("show");
  },3500);

};

// Shop Button Animation

const shopBtn = document.getElementById("shopBtn");

shopBtn.addEventListener("click", () => {

  shopBtn.innerText = "Loading...";

  setTimeout(() => {

    shopBtn.innerText = "Shop Now";

    alert("Welcome to Pranav Store 🛒");

  },1200);

});

// Scroll Reveal Animation

const features = document.querySelectorAll(".feature");

function revealFeatures(){

  features.forEach(feature => {

    const revealTop =
    feature.getBoundingClientRect().top;

    const windowHeight = window.innerHeight;

    if(revealTop < windowHeight - 100){
      feature.classList.add("active");
    }

  });

}

window.addEventListener(
  "scroll",
  revealFeatures
);

revealFeatures();

// 3D Mouse Effect

const card = document.querySelector(".card");

document.addEventListener("mousemove", (e) => {

  let x =
  (window.innerWidth / 2 - e.pageX) / 25;

  let y =
  (window.innerHeight / 2 - e.pageY) / 25;

  card.style.transform =
  `rotateY(${x}deg) rotateX(${-y}deg)`;

});
