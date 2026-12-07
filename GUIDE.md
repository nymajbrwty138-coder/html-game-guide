# راهنمای کامل ساخت بازی با HTML + CSS + JavaScript

این راهنما قدم‌به‌قدم و عملی است. هدف این است که بعد از خواندن آن بتوانید یک بازی ساده و قابل‌اجرا در مرورگر بسازید.

---

## ۱. پیش‌نیازها

- آشنایی خیلی پایه با HTML و CSS
- آشنایی با متغیر، تابع و شرط در JavaScript
- یک ادیتور (VS Code پیشنهاد می‌شود)
- مرورگر مدرن (Chrome / Firefox / Edge)

نیازی به نصب هیچ چیزی نیست.

---

## ۲. ساختار اصلی یک بازی ۲بعدی

تقریباً همه بازی‌های ساده این بخش‌ها را دارند:

1. **Canvas** — صفحه رسم
2. **Game Loop** — حلقه‌ای که مدام اجرا می‌شود
3. **Update** — منطق بازی (حرکت، برخورد، امتیاز)
4. **Draw** — رسم همه چیز روی صفحه
5. **Input** — گرفتن ورودی کیبورد یا ماوس

---

## ۳. آماده‌سازی Canvas

```html
<canvas id="game" width="480" height="320"></canvas>
<script>
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
</script>
```

`ctx` ابزار رسم است. با آن مستطیل، دایره، متن و تصویر می‌کشیم.

---

## ۴. حلقه بازی (Game Loop)

```js
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}
gameLoop();
```

`requestAnimationFrame` بهترین روش برای اجرای نرم حلقه است (معمولاً ۶۰ فریم در ثانیه).

---

## ۵. کنترل کیبورد

```js
const keys = {};

window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// داخل update:
if (keys["ArrowRight"]) player.x += speed;
```

---

## ۶. برخورد (Collision)

ساده‌ترین روش برای مستطیل‌ها:

```js
function collide(a, b) {
  return a.x < b.x + b.w &&
         a.x + a.w > b.x &&
         a.y < b.y + b.h &&
         a.y + a.h > b.y;
}
```

---

## ۷. مثال‌های آماده

| مثال | توضیح |
|------|--------|
| [simple-move](./examples/simple-move) | حرکت ساده بازیکن |
| [collect-coins](./examples/collect-coins) | جمع‌آوری سکه + تایمر + امتیاز |

فقط فایل `index.html` را در مرورگر باز کنید.

---

## ۸. ایده‌های بعدی برای گسترش

- اضافه کردن دشمن که حرکت می‌کند
- سیستم جان (lives)
- شلیک گلوله
- صفحه شروع و Game Over
- استفاده از تصویر (Sprite) به جای شکل ساده
- ذخیره بالاترین امتیاز در `localStorage`
- اضافه کردن صدا

---

## ۹. نکات مهم

- همیشه منطق را از رسم جدا کنید (`update` و `draw`)
- از `requestAnimationFrame` استفاده کنید نه `setInterval`
- مرزهای صفحه را چک کنید تا بازیکن بیرون نرود
- برای بازی‌های پیچیده‌تر بعداً می‌توانید از کتابخانه‌هایی مثل Phaser استفاده کنید، اما اول مفاهیم پایه را مسلط شوید.

موفق باشید!
