const img = document.querySelector(".header-img");
const dots = document.querySelectorAll(".dot");

let srcs = ["../imgs/car-1880381_1280.jpg","../imgs/car-7275386_1280.jpg","../imgs/auto-2179220_1280.jpg"]

let i=0;

  setInterval(() => {
    img.src = srcs[i];
    i+=1;
    if(i == 3) {
      i=0;
    }
  }, 5000 );  


dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    img.src = srcs[index];
  })
  
});
