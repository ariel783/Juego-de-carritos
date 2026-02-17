const car = document.getElementById("car");
const obstacle = document.querySelector(".obstacle");

let carLeft = 125;

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && carLeft > 0) {
    carLeft -= 25;
  }
  if (e.key === "ArrowRight" && carLeft < 250) {
    carLeft += 25;
  }
  car.style.left = carLeft + "px";
});

function moveObstacle() {
  let top = -100;
  let left = Math.floor(Math.random() * 250);
  obstacle.style.left = left + "px";

  let interval = setInterval(() => {
    top += 5;
    obstacle.style.top = top + "px";

    if (top > 400) {
      top = -100;
      left = Math.floor(Math.random() * 250);
      obstacle.style.left = left + "px";
    }

    // choque
    if (
      top > 300 &&
      left < carLeft + 50 &&
      left + 50 > carLeft
    ) {
      alert("💥 ¡Chocaste!");
      clearInterval(interval);
    }
  }, 30);
}

moveObstacle();