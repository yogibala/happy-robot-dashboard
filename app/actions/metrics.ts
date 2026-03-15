"use server";

import axios from "axios";

// Define the return type to match what the component expects
export async function fetchDashboardData() {
  const API_URL = process.env.BACKEND_API_URL || "http://localhost:8000";
  const API_KEY = process.env.APP_API_KEY;

  try {
    const response = await axios.get(`${API_URL}/metrics`, {
      headers: {
        "X-API-Key": API_KEY,
      },
    });
    
    return {
      stats: response.data,
      recentCalls: [
        { 
          id: "1", 
          mc: "123456", 
          load: "L-902", 
          rate: 2450, 
          outcome: "deal_closed" as const, // Use 'as const' to satisfy the union type
          sentiment: "positive" as const 
        },
        { 
          id: "2", 
          mc: "987654", 
          load: "L-441", 
          rate: null, 
          outcome: "deal_failed" as const, 
          sentiment: "negative" as const 
        },
        { 
          id: "3", 
          mc: "554433", 
          load: "L-112", 
          rate: 1800, 
          outcome: "deal_closed" as const, 
          sentiment: "neutral" as const 
        },
      ]
    };
  } catch (error) {
    console.error("BFF Error: Failed to fetch dashboard data:", error);
    return null;
  }
}