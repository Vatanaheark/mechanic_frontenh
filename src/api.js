import axios from "axios";

export const api = axios.create({
  baseURL: "https://mechanic-api-jjg7.onrender.com",
});
