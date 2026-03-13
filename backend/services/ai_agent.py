# backend/services/ai_agent.py
import google.generativeai as genai
import os
import json
from dotenv import load_dotenv

load_dotenv()

def scan_text_for_phishing(text: str):
    """
    Analyzes a given text for phishing using the Google Gemini API.
    """
    try:
        # Get the API key from environment variables
        api_key = os.getenv("VITE_GEMINI_API_KEY")
        if not api_key:
            raise ValueError("VITE_GEMINI_API_KEY is not set in the environment.")

        genai.configure(api_key=api_key)

        # FIX: Use a more recent and stable model name
        model = genai.GenerativeModel('gemini-1.5-pro-latest')

        # Define the prompt for the AI
        prompt = f"""
        Act as a cybersecurity AI. Analyze this text for phishing. 
        Text: "{text}"
        Return ONLY JSON with no markdown: {{ "risk_score": 0-100, "verdict": "Safe/Suspicious", "reason": "short explanation" }}
        """

        # Generate content
        response = model.generate_content(prompt)
        
        # Clean up the response text to ensure it's valid JSON
        clean_text = response.text.replace("```json", "").replace("```", "").strip()
        
        # Parse the cleaned text into a JSON object before returning
        return json.loads(clean_text)

    except Exception as e:
        print(f"Error calling Google AI: {e}")
        # In case of an API error, return a structured error message
        # that the frontend can understand.
        return {
            "risk_score": 50,
            "verdict": "API Error",
            "reason": str(e)
        }