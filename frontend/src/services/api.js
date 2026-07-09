import axios from "axios";

const API = axios.create({
  baseURL: "https://constituency-grievance-system.onrender.com/api",
});

export default API;