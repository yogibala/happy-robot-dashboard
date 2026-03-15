import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000",
  headers: {
    "X-API-Key": process.env.APP_API_KEY,
  },
});

export async function getMetrics() {
  const res = await API.get("/metrics");
  return res.data;
}