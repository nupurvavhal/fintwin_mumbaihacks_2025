# backend/app.py
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Import blueprints
from routes.immune_system import immune_system_bp
# You can import other blueprints here as you create them
# from routes.freedom_fund import freedom_fund_bp

app = Flask(__name__)

# Configure CORS to allow requests from your frontend
CORS(app, resources={r"/api/*": {"origins": os.getenv("FRONTEND_URL", "http://localhost:5173")}})

@app.route('/')
def home():
    return "Flask Backend is running!"

# Register the blueprints with a URL prefix
app.register_blueprint(immune_system_bp, url_prefix='/api/immune')
# app.register_blueprint(freedom_fund_bp, url_prefix='/api/freedom-fund')


if __name__ == '__main__':
    # Use port 5001 to avoid conflict with the frontend
    app.run(debug=True, port=5001)