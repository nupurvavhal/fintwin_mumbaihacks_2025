from flask import Blueprint, request, jsonify
from services.ai_agent import scan_text_for_phishing

immune_system_bp = Blueprint('immune_system_bp', __name__)

@immune_system_bp.route('/scan-phishing', methods=['POST'])
def scan_phishing_route():
    """
    Endpoint to scan a piece of text for phishing.
    Expects a JSON body with a "text" key.
    """
    data = request.get_json()
    if not data or 'text' not in data:
        return jsonify({"error": "Text to scan is required"}), 400
    
    text_to_scan = data['text']
    
    try:
        result = scan_text_for_phishing(text_to_scan)
        return jsonify(result)
    except Exception as e:
        print(f"Error in phishing scan route: {e}")
        return jsonify({
            "risk_score": 50,
            "verdict": "API Error",
            "reason": f"An error occurred on the backend: {str(e)}"
        }), 500
