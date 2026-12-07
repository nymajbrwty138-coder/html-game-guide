const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const player = {
  x: 220,
  y: 140,
  width: 40,
  height: 40,
  speed: 4,
  color: "#4ade80"
};

const keys = {};

window.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

function update() {
  if (keys["ArrowRight"] || keys["d"] || keys["D"]) player.x += player.speed;
  if (keys["ArrowLeft"] || keys["a"] || keys["A"])  player.x -= player.speed;
  if (keys["ArrowUp"] || keys["w"] || keys["W"])    player.y -= player.speed;
  if (keys["ArrowDown"] || keys["s"] || keys["S"])  player.y += player.speed;

  // Keep player inside the canvas
  if (player.x < 0) player.x = 0;
  if (player.y < 0) player.y = 0;
  if (player.x + player.width > canvas.width) {
    player.x = canvas.width - player.width;
  }
  if (player.y + player.height > canvas.height) {
    player.y = canvas.height - player.height;
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
