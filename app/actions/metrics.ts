"use server";

import axios from "axios";

const API_URL = process.env.BACKEND_API_URL;
const API_KEY = process.env.APP_API_KEY;

export async function fetchSecureMetrics() {
  try {
    const response = await axios.get(`${API_URL}/metrics`, {
      headers: {
        "X-API-Key": API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch metrics securely:", error);
    throw new Error("Unauthorized or Backend Offline");
  }
}