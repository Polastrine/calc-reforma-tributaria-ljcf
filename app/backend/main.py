from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

from services.calculator import CalculatorService

service = CalculatorService()

@app.route("/health")
def health():
    return jsonify(status="ok")

@app.route("/simular", methods=["POST"])
def simular():
    return service.simular(request)

if __name__ == "__main__":
    app.run(debug=True)