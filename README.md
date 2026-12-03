# راهنمای ساخت بازی با HTML

**از صفر تا ساخت بازی‌های ساده مرورگری با HTML + CSS + JavaScript**

این مخزن یک راهنمای قدم‌به‌قدم و کاربردی برای کسانی است که می‌خواهند بازی‌های ساده تحت مرورگر بسازند.

---

## محتویات

- [مقدمه](#مقدمه)
- [پیش‌نیازها](#پیش‌نیازها)
- [ساختار اصلی یک بازی](#ساختار-اصلی-یک-بازی)
- [مرحله ۱: آماده‌سازی صفحه](#مرحله-۱-آماده‌سازی-صفحه)
- [مرحله ۲: حلقه بازی (Game Loop)](#مرحله-۲-حلقه-بازی-game-loop)
- [مرحله ۳: کنترل کیبورد](#مرحله-۳-کنترل-کیبورد)
- [مرحله ۴: حرکت و برخورد](#مرحله-۴-حرکت-و-برخورد)
- [مثال کامل: بازی ساده](#مثال-کامل-بازی-ساده)
- [ایده‌های بعدی](#ایده‌های-بعدی)

---

## مقدمه

برای ساخت بازی‌های ساده نیازی به موتورهای سنگین مثل Unity نیست.  
با همان HTML، CSS و JavaScript خالص می‌توانید بازی‌های ۲بعدی جالب بسازید که در مرورگر اجرا می‌شوند.

---

## پیش‌نیازها

- آشنایی خیلی پایه با HTML و CSS
- آشنایی اولیه با JavaScript (متغیر، تابع، شرط)
- یک ویرایشگر کد (VS Code پیشنهاد می‌شود)

---

## ساختار اصلی یک بازی

تقریباً همه بازی‌های ساده این بخش‌ها را دارند:

1. **Canvas** یا عناصر HTML برای نمایش
2. **Game Loop** (حلقه اصلی بازی)
3. **ورودی کاربر** (کیبورد یا ماوس)
4. **منطق بازی** (حرکت، برخورد، امتیاز)
5. **رسم / به‌روزرسانی صفحه**

---

## مرحله ۱: آماده‌سازی صفحه

یک فایل `index.html` بسازید:

```html
<!DOCTYPE html>
<html lang="fa">
<head>
  <meta charset="UTF-8">
  <title>بازی من</title>
  <style>
    body {
      margin: 0;
      background: #111;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }
    canvas {
      background: #222;
      border: 2px solid #444;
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

قلب هر بازی، حلقه‌ای است که مدام اجرا می‌شود:

```js
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

function update() {
  // منطق بازی اینجا نوشته می‌شود
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // رسم اشیاء اینجا انجام می‌شود
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
```

`requestAnimationFrame` بهترین روش برای اجرای نرم حلقه بازی است.

---

## مرحله ۳: کنترل کیبورد

```js
const keys = {};

window.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});
```

بعد در تابع `update` می‌توانید از آن استفاده کنید:

```js
if (keys["ArrowRight"]) player.x += 3;
if (keys["ArrowLeft"])  player.x -= 3;
```

---

## مرحله ۴: حرکت و برخورد

یک بازیکن ساده تعریف کنید:

```js
const player = {
  x: 200,
  y: 250,
  width: 40,
  height: 40,
  color: "#4ade80"
};
```

و در `draw` آن را بکشید:

```js
ctx.fillStyle = player.color;
ctx.fillRect(player.x, player.y, player.width, player.height);
```

برای برخورد ساده (مثلاً با دیوار):

```js
if (player.x < 0) player.x = 0;
if (player.x + player.width > canvas.width) {
  player.x = canvas.width - player.width;
}
```

---

## مثال کامل: بازی ساده

فایل‌های کامل یک بازی خیلی ساده (حرکت مربع با کیبورد) در پوشه `examples/simple-move` قرار دارد.

---

## ایده‌های بعدی

بعد از اینکه حرکت را یاد گرفتید، می‌توانید این‌ها را اضافه کنید:

- دشمنان که خودکار حرکت می‌کنند
- شلیک گلوله
- سیستم امتیاز
- صفحه شروع و تمام شدن بازی
- صدا (با Web Audio API)
- استفاده از تصویر به جای شکل ساده

---

## مجوز

MIT
