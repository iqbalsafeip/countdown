const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');

// Token bot dari BotFather
const token = '7272460794:AAHnCX90f7jG278xSXOB9ffNqY8JaBAhUWY';

// ID grup komunitas (gunakan angka, misalnya: -1001234567890)
const groupChatId = '-1002976533456';

// Buat bot Telegram
const bot = new TelegramBot(token, { polling: false });

// Waktu peluncuran (misalnya 9 September 2025 pukul 23:00 WIB = 16:00 UTC)
const launchTime = new Date('2025-09-09T16:00:00Z');

// Fungsi utama untuk kirim countdown
function sendCountdown() {
  const now = new Date();
  const timeDiff = launchTime - now;

  if (timeDiff <= 0) {
    bot.sendMessage(groupChatId, '🚀 OnEXAGI Coin has already launched!');
    clearInterval(interval); // Stop pengiriman setelah launch
    return;
  }

  const hours = Math.floor(timeDiff / 1000 / 60 / 60);
  const minutes = Math.floor((timeDiff / 1000 / 60) % 60);
  const caption = `🧠 OnEXAGI Coin Launching Today\n⏳ ${hours} Hours ${minutes} Minutes Remaining\n $EXAGI : Coming Soon`;

  const imagePath = path.join(__dirname, 'image.png');

  bot.sendPhoto(groupChatId, fs.createReadStream(imagePath), { caption });
}

// Kirim pertama kali saat bot dijalankan
sendCountdown();

// Kirim ulang setiap 5 menit (300000 ms)
const interval = setInterval(sendCountdown, 5 * 60 * 1000);
