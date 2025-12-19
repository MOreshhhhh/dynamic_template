import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api"
});

// Fetch all templates
export const fetchTemplates = () => API.get("/templates");

// Create a new template
export const createTemplate = (payload) => API.post("/templates", payload);

// Generate PDF
export const generatePDF = (payload) =>
  API.post("/generate-pdf", payload, { responseType: "blob" });
