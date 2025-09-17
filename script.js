document.querySelectorAll(".projeto-card a").forEach(link => {
  link.addEventListener("click", () => {
    alert("Abrindo projeto...");
  });
});




const ocean = document.querySelector(".ocean");


function createBubble() {
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");


  const size = Math.random() * 40 + 10;
  bubble.style.width = size + "px";
  bubble.style.height = size + "px";


  bubble.style.left = Math.random() * window.innerWidth + "px";


  bubble.style.bottom = Math.random() * 20 + "px";


  bubble.style.animationDuration = (Math.random() * 7 + 5) + "s";


  bubble.style.setProperty("--drift", Math.random() * 40 - 20 + "px"); // -20px a 20px


  ocean.appendChild(bubble);


  setTimeout(() => {
    bubble.remove();
  }, parseFloat(bubble.style.animationDuration) * 1000);
}


setInterval(createBubble, 300);

window.addEventListener("resize", () => {

});
