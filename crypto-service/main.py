from flask import Flask, request, jsonify
from utils.crypto_utils import simple_encrypt

app = Flask(__name__)

@app.route("/ping", methods=["GET"])
def ping():
    return jsonify({"message": "Crypto service alive!"})

@app.route("/encrypt", methods=["POST"])
def encrypt():
    data = request.get_json()
    message = data.get("message", "")
    encrypted = simple_encrypt(message)
    return jsonify({"encrypted": encrypted})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=7000)
