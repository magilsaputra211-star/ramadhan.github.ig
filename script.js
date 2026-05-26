const targetDate = new Date("May 27, 2026 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    document.querySelector(".countdown").innerHTML =
      "<h2>✨ Selamat Hari Raya Idul Adha ✨</h2>";
    return;
  }

  document.getElementById("days").innerText =
    Math.floor(distance / (1000 * 60 * 60 * 24));

  document.getElementById("hours").innerText =
    Math.floor((distance / (1000 * 60 * 60)) % 24);

  document.getElementById("minutes").innerText =
    Math.floor((distance / (1000 * 60)) % 60);

  document.getElementById("seconds").innerText =
    Math.floor((distance / 1000) % 60);
}

setInterval(updateCountdown, 1000);
updateCountdown();

function showGreeting() {
  document.getElementById("message").innerText =
    "🌙 Taqabbalallahu minna wa minkum. Selamat Idul Adha, semoga penuh berkah.";
}

function setAlarm() {
  const alarmText = document.getElementById("alarmText");

  const now = new Date();
  const alarmTime = new Date();

  alarmTime.setHours(6);
  alarmTime.setMinutes(30);
  alarmTime.setSeconds(0);

  if (alarmTime <= now) {
    alarmTime.setDate(alarmTime.getDate() + 1);
  }

  const timeToAlarm = alarmTime.getTime() - now.getTime();

  alarmText.innerText =
    "🔔 Alarm berhasil disetel untuk jam 06:30.";

  if ("Notification" in window) {
    Notification.requestPermission();
  }

  setTimeout(() => {
    playAlarm();

    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Waktu Sholat Idul Adha", {
        body: "Saatnya bersiap melaksanakan Sholat Idul Adha.",
      });
    }

    alert("🔔 Waktu Sholat Idul Adha! Saatnya bersiap.");
  }, timeToAlarm);
}

function playAlarm() {
  const audio = new Audio(
    "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
  );

  audio.play();
}