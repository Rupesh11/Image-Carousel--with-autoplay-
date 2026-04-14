const images = [
  "https://images.unsplash.com/photo-1739993655680-4b7050ed2896",
  "https://images.unsplash.com/photo-1739477021967-e14dc3938e56",
  "https://images.unsplash.com/photo-1739382121077-7a20fed13566",
];

const previousBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
let imgIndex = document.getElementById("imageIndex");
let carouselImg = document.getElementById("carouselImage");

let currentIndex = 0;
let autoPlay = setInterval(slideshow, 3000);

function render() {
  carouselImg.src = images[currentIndex];
  imgIndex.textContent = `${currentIndex + 1}  / ${images.length}`;
}

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  clearInterval(autoPlay);
  render();
});

previousBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  clearInterval(autoPlay);
  render();
});

function slideshow() {
  currentIndex = (currentIndex + 1) % images.length;
  render();
}

render();
