const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");

const player = {
  x: 220,
  y: 140,
  size: 28,
  speed: 4.2,
  color: "#4ade80"
};

let coins = [];
let score = 0;
let timeLeft = 30;
let gameOver = false;
const keys = {};

function spawnCoin() {
  coins.push({
    x: Math.random() * (canvas.width - 20) + 10,
    y: Math.random() * (canvas.height - 20) + 10,
    size: 12,
    color: "#fbbf24"
  });
}

// Start with a few coins
for (let i = 0; i < 5; i++) spawnCoin();

window.addEventListener("keydown", (e) => {
  keys[e.key] = true;
  // Prevent page scrolling with arrow keys
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
    e.preventDefault();
  }
});
window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

function rectsCollide(a, b) {
  return (
    a.x < b.x + b.size &&
    a.x + a.size > b.x &&
    a.y < b.y + b.size &&
    a.y + a.size > b.y
  );
}

function update(dt) {
  if (gameOver) return;

  if (keys["ArrowRight"] || keys["d"] || keys["D"]) player.x += player.speed;
  if (keys["ArrowLeft"] || keys["a"] || keys["A"]) player.x -= player.speed;
  if (keys["ArrowUp"] || keys["w"] || keys["W"]) player.y -= player.speed;
  if (keys["ArrowDown"] || keys["s"] || keys["S"]) player.y += player.speed;

  // Boundaries
  player.x = Math.max(0, Math.min(canvas.width - player.size, player.x));
  player.y = Math.max(0, Math.min(canvas.height - player.size, player.y));

  // Coin collision
  for (let i = coins.length - 1; i >= 0; i--) {
    if (rectsCollide(player, coins[i])) {
      coins.splice(i, 1);
      score += 10;
      scoreEl.textContent = score;
      spawnCoin();
    }
  }

  // Timer
  timeLeft -= dt;
  timeEl.textContent = Math.max(0, Math.ceil(timeLeft));
  if (timeLeft <= 0) {
    gameOver = true;
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Player
  ctx.fillStyle = player.color;
  ctx.beginPath();
  ctx.roundRect(player.x, player.y, player.size, player.size, 6);
  ctx.fill();

  // Coins
  coins.forEach((c) => {
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(c.x + c.size / 2, c.y + c.size / 2, c.size / 2, 0, Math.PI * 2);
    ctx.fill();
  });

  if (gameOver) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.75)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 28px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Time's up!", canvas.width / 2, canvas.height / 2 - 10);
    ctx.font = "18px system-ui";
    ctx.fillText(`Final score: ${score}`, canvas.width / 2, canvas.height / 2 + 26);
  }
}

let last = performance.now();
function loop(now) {
  const dt = (now - last) / 1000;
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
