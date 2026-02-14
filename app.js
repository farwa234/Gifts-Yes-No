// function moveRandomEl(elm) {
//   elm.style.position = "absolute";
//   elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
//   elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
// }

// const moveRandom = document.querySelector("#move-random");

// moveRandom.addEventListener("mouseenter", function (e) {
//   moveRandomEl(e.target);
// });
// // Function to move the button randomly

// Function to move the No button randomly
function moveRandomEl(elm) {
  // Ensure button can move
  elm.style.position = "absolute";

  // Random position within window
  const top = Math.random() * (window.innerHeight - elm.offsetHeight);
  const left = Math.random() * (window.innerWidth - elm.offsetWidth);

  // Smooth movement
  elm.style.transition = "top 0.3s ease, left 0.3s ease";

  elm.style.top = top + "px";
  elm.style.left = left + "px";
}

// Select the No button
const moveRandom = document.querySelector("#move-random");

if (moveRandom) {
  moveRandom.addEventListener("mouseenter", function () {
    moveRandomEl(moveRandom);
  });

  // Optional: move on click too
  moveRandom.addEventListener("click", function (e) {
    e.preventDefault();
    moveRandomEl(moveRandom);
  });
}



