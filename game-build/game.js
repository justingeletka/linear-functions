const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const resetBtn = document.getElementById("reset-btn");

let score = 0;
let target = { x: 300, y: 190, radius: 24 };

function randomTarget() {
  const padding = target.radius + 12;
  target.x = Math.random() * (canvas.width - padding * 2) + padding;
  target.y = Math.random() * (canvas.height - padding * 2) + padding;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  ctx.arc(target.x, target.y, target.radius, 0, Math.PI * 2);
  ctx.fillStyle = "#f43f5e";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#fda4af";
  ctx.stroke();
}

canvas.addEventListener("click", (event) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;

  const clickX = (event.clientX - rect.left) * scaleX;
  const clickY = (event.clientY - rect.top) * scaleY;

  const distance = Math.hypot(clickX - target.x, clickY - target.y);
  if (distance <= target.radius) {
    score += 1;
    scoreEl.textContent = String(score);
    randomTarget();
    draw();
  }
});

resetBtn.addEventListener("click", () => {
  score = 0;
  scoreEl.textContent = "0";
  randomTarget();
  draw();
});

draw();