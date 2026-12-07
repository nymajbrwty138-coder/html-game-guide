# Complete Guide to Building Games with HTML + CSS + JavaScript

This is a practical, step-by-step guide. After reading it you should be able to create a simple, fully playable browser game.

---

## 1. Prerequisites

- Basic familiarity with HTML and CSS
- Understanding of variables, functions, and conditionals in JavaScript
- A code editor (VS Code recommended)
- A modern browser (Chrome / Firefox / Edge)

Nothing needs to be installed.

---

## 2. Core Structure of a 2D Game

Almost every simple game has these parts:

1. **Canvas** — the drawing surface
2. **Game Loop** — the continuous loop that runs the game
3. **Update** — game logic (movement, collisions, score)
4. **Draw** — render everything to the screen
5. **Input** — keyboard or mouse handling

---

## 3. Setting Up the Canvas

```html
<canvas id="game" width="480" height="320"></canvas>
<script>
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
</script>
```

`ctx` is the drawing context. Use it to draw rectangles, circles, text, and images.

---

## 4. The Game Loop

```js
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}
gameLoop();
```

`requestAnimationFrame` is the preferred way to run a smooth loop (usually ~60 FPS).

---

## 5. Keyboard Input

```js
const keys = {};

window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// Inside update:
if (keys["ArrowRight"]) player.x += speed;
```

---

## 6. Collision Detection

Simplest method for axis-aligned rectangles:

```js
function collide(a, b) {
  return a.x < b.x + b.w &&
         a.x + a.w > b.x &&
         a.y < b.y + b.h &&
         a.y + a.h > b.y;
}
```

---

## 7. Ready Examples

| Example | Description |
|---------|-------------|
| [simple-move](./examples/simple-move) | Basic player movement |
| [collect-coins](./examples/collect-coins) | Coin collection + timer + score |

Just open `index.html` in a browser.

---

## 8. Ideas for Expansion

- Add moving enemies
- Lives system
- Shooting projectiles
- Start screen and Game Over screen
- Use image sprites instead of shapes
- Save highest score with `localStorage`
- Add sound

---

## 9. Important Tips

- Always separate logic from rendering (`update` and `draw`)
- Prefer `requestAnimationFrame` over `setInterval`
- Clamp player position so it cannot leave the canvas
- For more complex games you can later move to libraries like Phaser, but master the fundamentals first.

Happy coding!
