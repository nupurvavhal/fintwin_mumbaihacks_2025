// src/api.js

// --- NEW VERSION: Calls the local Flask backend ---
export const scanPhishing = async (text) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  try {
    // The backend server is running on port 5001, and the route is now namespaced
    const url = 'http://localhost:5001/api/immune/scan-phishing';

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: text }) // Send the text in the request body
    });

    if (!response.ok) {
      // If the server responds with an error, try to parse it for a reason
      const errorData = await response.json();
      console.error("Backend API Error:", errorData);
      return {
        risk_score: 50,
        verdict: "API Error",
        reason: errorData.reason || `Backend Error: ${response.statusText}`
      };
    }

    const data = await response.json();
    
    // The backend might return a stringified JSON, so parse it if needed.
    if (typeof data === 'string') {
      return JSON.parse(data);
    }
    
    return data;

  } catch (error) {
    console.error("Backend Connection Error:", error);
    return {
      risk_score: 0,
      verdict: "Connection Error",
      reason: "Could not reach local backend. Is it running?"
    };
  }
};


// ... Keep your other exports (triggerRageSave, getFreedomStatus) below ...
export const triggerRageSave = async () => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
        success: true,
        message: "Agent autonomously cancelled 'Netflix Standard' and moved ₹499 to Freedom Fund.",
        new_freedom_date: "2026-09-15"
    };
};

export const getFreedomStatus = async () => {
    return {
        freedom_date: "2026-10-12",
        days_remaining: 412,
        current_runway_months: 2.5
    };
};