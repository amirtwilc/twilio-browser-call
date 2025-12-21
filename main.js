import { Device } from "@twilio/voice-sdk";

let device;
let activeCall = null;
let timerInterval = null;
let startTime = null;

const callBtn = document.getElementById("call");
const hangupBtn = document.getElementById("hangup");
const statusEl = document.getElementById("status");
const timerEl = document.getElementById("timer");

async function setupDevice() {
  const res = await fetch("http://127.0.0.1:5000/token");
  const data = await res.json();

  device = new Device(data.token, {
    logLevel: 1,
    codecPreferences: ["opus", "pcmu"]
  });

  device.on("ready", () => {
    console.log("Device ready");
  });

  device.on("error", error => {
    console.error("Device error", error);
    setStatus("Error");
    resetUI();
  });
}

function setStatus(text) {
  statusEl.textContent = text;
}

function startTimer() {
  startTime = Date.now();
  timerInterval = setInterval(() => {
    const diff = Math.floor((Date.now() - startTime) / 1000);
    const min = String(Math.floor(diff / 60)).padStart(2, "0");
    const sec = String(diff % 60).padStart(2, "0");
    timerEl.textContent = `${min}:${sec}`;
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerEl.textContent = "00:00";
}

function resetUI() {
  callBtn.classList.remove("calling");
  hangupBtn.disabled = true;
  callBtn.disabled = false;
  stopTimer();
  setStatus("Ended");
}

callBtn.onclick = async () => {
  callBtn.disabled = true;
  callBtn.classList.add("calling");
  hangupBtn.disabled = false;
  setStatus("Calling…");

  if (!device) {
    await setupDevice();
  }

  activeCall = await device.connect();

  activeCall.on("accept", () => {
    setStatus("Connected");
    startTimer();
  });

  activeCall.on("disconnect", () => {
    activeCall = null;
    resetUI();
  });

  activeCall.on("cancel", resetUI);
  activeCall.on("error", resetUI);
};

hangupBtn.onclick = () => {
  if (activeCall) {
    activeCall.disconnect();
  }
};
