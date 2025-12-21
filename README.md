# Make Twilio calls from your browser
By installing this app and following the guidelines, you can make a Twilio phone call from the browser, 
removing the need for a sim card and allowing to make free calls even to other Twilio regions

## Overview
This project demonstrates how to initiate a phone call from a web browser using the Twilio Voice JavaScript SDK v2, a Flask backend, and a TwiML App.
The call flow is:
```
Browser → Twilio → TwiML App → Local Flask app → Phone number / other app
```

## Install and run

### Prerequisites
#### 1. Python (3.9+)
check:
```bash
python --version
```
If not installed:
https://www.python.org/downloads/

#### 2. Node.js (18+ recommended)
Check:
```bash
node --version
npm --version
```
If not installed: https://nodejs.org/

#### 3. Tunneling service (Recommended - Cloudflared)
Windows
```bash
winget install Cloudflare.cloudflared
```
macOS
```bash
brew install cloudflared
```

Linux
```bash
sudo apt install cloudflared
```

Verify:
```bash
cloudflared --version
```

#### 4. Twilio account
https://www.twilio.com/try-twilio

### Step 1: Clone project
```bash
git clone <repository-url>
cd twilio-browser-call
```

### Step 2: Copy environment file (to be updated next)
```bash
cp .env.example .env
```

### Step 3: Buy a Twilio phone number with voice capability
Twilio Console → Phone Numbers → Buy a number \
Edit `TWILIO_PHONE_NUMBER` inside `.env` file, with the new number

### Step 4: Create a TwiML App
Twilio Console → Voice → TwiML Apps → Create new

Fill in:
- Friendly Name: Local Voice App
- Voice Request URL: (you will fill this after starting cloudflared)
- HTTP Method: POST

Edit `TWIML_APP_SID` inside `.env` file, with the new TwiML App SID (AP...)

### Step 5: Create an API Key
Twilio Console → Account → API Keys & Tokens
Edit `TWILIO_API_KEY` and `TWILIO_API_SECRET` inside `.env`, with the corresponding key and secret

### Step 6: Create and activate backend virtual environment
```bash
python -m venv venv
```
Windows:
```bash
venv\Scripts\activate
```
macOS / Linux:
```bash
source venv/bin/activate
```

### Step 7: Install Python dependencies
```bash
pip install flask flask-cors python-dotenv twilio
```

### Step 8: Start Flask server
```bash
python app.py
```
Flask runs on: http://127.0.0.1:5000

### Step 9: Expose Backend with cloudflared
In a new Terminal:
```bash
cloudflared tunnel --url http://localhost:5000
```
You will get a public URL such as: https://example-name.trycloudflare.com

### Step 10: Update TwiML App Voice URL
Go back to Twilio Console → TwiML App \
Set Voice Request URL to: https://example-name.trycloudflare.com/voice \
Save.

### Step 11: Frontend - install dependencies and run
In a new Terminal, from twilio-browser-call directory:
```bash
npm install
npm run dev
```
Open via browser: http://localhost:5173
Press 'Call' to start a call
Press 'Hang Up' to cancel the call
