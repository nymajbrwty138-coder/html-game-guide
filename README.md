# راهنمای ساخت بازی با HTML

**از صفر تا ساخت بازی‌های ساده مرورگری با HTML + CSS + JavaScript**

این مخزن یک راهنمای قدم‌به‌قدم و کاربردی برای ساخت بازی‌های ۲بعدی ساده در مرورگر است.

---

## محتویات

- [مقدمه](#مقدمه)
- [پیش‌نیازها](#پیش‌نیازها)
- [ساختار اصلی یک بازی](#ساختار-اصلی-یک-بازی)
- [مرحله ۱: آماده‌سازی صفحه](#مرحله-۱-آماده‌سازی-صفحه)
- [مرحله ۲: حلقه بازی (Game Loop)](#مرحله-۲-حلقه-بازی-game-loop)
- [مرحله ۳: کنترل کیبورد](#مرحله-۳-کنترل-کیبورد)
- [مرحله ۴: حرکت و برخورد](#مرحله-۴-حرکت-و-برخورد)
- [مثال کامل](#مثال-کامل)
- [ایده‌های بعدی](#ایده‌های-بعدی)

---

## مقدمه

برای ساخت بازی‌های ساده نیازی به موتورهای سنگین مثل Unity نیست.  
با HTML، CSS و JavaScript خالص می‌توانید بازی‌های ۲بعدی جالب بسازید که مستقیم در مرورگر اجرا می‌شوند.

---

## پیش‌نیازها

- آشنایی خیلی پایه با HTML و CSS
- آشنایی اولیه با JavaScript (متغیر، تابع، شرط)
- ویرایشگر کد (VS Code پیشنهاد می‌شود)

---

## ساختار اصلی یک بازی

تقریباً همه بازی‌های ساده این بخش‌ها را دارند:

1. **Canvas** برای نمایش
2. **Game Loop** (حلقه اصلی)
3. **ورودی کاربر** (کیبورد یا ماوس)
4. **منطق بازی** (حرکت، برخورد، امتیاز)
5. **رسم صفحه**

---

## مرحله ۱: آماده‌سازی صفحه

```html
<!DOCTYPE html>
<html lang="fa">
<head>
  <meta charset="UTF-8">
  <title>بازی من</title>
  <style>
    body {
      margin: 0;
      background: #0f172a;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }
    canvas {
      background: #1e293b;
      border: 2px solid #334155;
      border-radius: 8px;
    }
  </style>
</head>
<body>
  <canvas id="game" width="480" height="320"></canvas>
  <script src="game.js"></script>
</body>
</html>
```

---

## مرحله ۲: حلقه بازی (Game Loop)

```js
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

function update() {
  // منطق بازی
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // رسم اشیاء
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
```

---

## مرحله ۳: کنترل کیبورد

```js
const keys = {};

window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);
```

---

## مرحله ۴: حرکت و برخورد

```js
const player = {
  x: 200,
  y: 140,
  width: 40,
  height: 40,
  speed: 4,
  color: "#4ade80"
};

function update() {
  if (keys["ArrowRight"] || keys["d"]) player.x += player.speed;
  if (keys["ArrowLeft"]  || keys["a"]) player.x -= player.speed;
  if (keys["ArrowUp"]    || keys["w"]) player.y -= player.speed;
  if (keys["ArrowDown"]  || keys["s"]) player.y += player.speed;

  // محدود کردن به صفحه
  player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));
  player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));
}
```

---

## مثال کامل

یک مثال کامل و قابل اجرا در پوشه زیر قرار دارد:

**[examples/simple-move](./examples/simple-move)**

فقط فایل `index.html` را در مرورگر باز کنید.

---

## ایده‌های بعدی

- اضافه کردن دشمن
- سیستم امتیاز
- شلیک گلوله
- صفحه شروع و Game Over
- استفاده از تصویر به جای شکل ساده

---

## مجوز

MIT
