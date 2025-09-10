const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');

// TOKEN BOT TELEGRAM KAMU
const token = '8102754942:AAGzsoUBsxFjV2ykJbDEQNoBcUROiyhvU1w';
const bot = new TelegramBot(token, { polling: true });

// Ganti dengan chatId grup kamu (misalnya: -1003059447895)
const groupChatId = -1003059447895;

// Gambar yang akan dikirim
const imagePath = path.join(__dirname, 'banner.png');

// Fungsi untuk menentukan waktu peluncuran token (jam 9 WIB)
function getLaunchTime() {
  const now = new Date();
  const launch = new Date();
  launch.setHours(21, 0, 0, 0); // Jam 9:00 WIB hari ini

  if (now > launch) {
    launch.setDate(launch.getDate() + 1);
  }

  return launch;
}

// Format waktu menjadi hh:mm:ss
function formatCountdown(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

// Fungsi utama kirim pesan countdown
function sendCountdown() {
  const launchTime = getLaunchTime();
  const now = new Date();
  const timeLeft = launchTime - now;

  if (timeLeft <= 0) {
    bot.sendPhoto(groupChatId, imagePath, {
      caption: `🚀 *The token has launched!*\n\nVisit Pump.fun and join the race!`,
      parse_mode: 'Markdown',
    });
  } else {
    const countdown = formatCountdown(timeLeft);
    const message = `
🧱 *NFTetris Token Launch Countdown*  
🎮 Play-to-Earn meets Tetris. Built on Solana.  
  
⏳ Time left: *${countdown}*

🔗 Get ready at [Pump.fun](https://pump.fun)

Your score has value. Be early.
    `;

    bot.sendPhoto(groupChatId, imagePath, {
      caption: message,
      parse_mode: 'Markdown',
    });
  }
}

// Jalankan otomatis setiap 5 menit (300000 ms)
setInterval(sendCountdown, 5 * 60 * 1000);

// Jalankan juga sekali saat bot pertama kali aktif
sendCountdown();
