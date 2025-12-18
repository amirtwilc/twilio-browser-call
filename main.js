import { Device } from "@twilio/voice-sdk";

let device;
let activeCall = null;

async function setupDevice() {
  const res = await fetch("http://127.0.0.1:5000/token");
  const data = await res.json();

  device = new Device(data.token, {
    logLevel: 1,
    codecPreferences: ["opus", "pcmu"]
  });

  device.on("ready", () => {
    console.log("Twilio Device ready");
  });

  device.on("error", error => {
    console.error("Twilio Device error", error);
  });
}

document.getElementById("call").onclick = async () => {
  if (!device) {
    await setupDevice();
  }

  activeCall = await device.connect();
  console.log("Call started");
};

document.getElementById("hangup").onclick = () => {
  if (activeCall) {
    activeCall.disconnect();
    console.log("Call ended");
  }
};
