from flask import Flask, Response, request, jsonify
from flask_cors import CORS
from twilio.jwt.access_token import AccessToken
from twilio.jwt.access_token.grants import VoiceGrant
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)


@app.route("/token", methods=["GET"])
def token():
    voice_grant = VoiceGrant(
        outgoing_application_sid=os.environ["TWIML_APP_SID"],
        incoming_allow=True
    )

    token = AccessToken(
        os.environ["TWILIO_ACCOUNT_SID"],
        os.environ["TWILIO_API_KEY"],
        os.environ["TWILIO_API_SECRET"],
        identity="browser-user"
    )

    token.add_grant(voice_grant)

    return jsonify(token=token.to_jwt())


@app.route("/voice", methods=["POST"])
def voice():
    print("Twilio webhook received")
    print(request.form)

    return Response(f"""
        <Response>
            <Dial callerId="{os.environ['TWILIO_PHONE_NUMBER']}">
                {os.environ['TWILIO_PHONE_NUMBER']}
            </Dial>
        </Response>
    """, mimetype="text/xml")


if __name__ == "__main__":
    app.run(port=5000, debug=True)
