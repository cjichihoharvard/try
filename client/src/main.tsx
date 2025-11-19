import { createRoot } from "react-dom/client";
import { Router } from "wouter";
import App from "./App";
import "./index.css";

// Detect base path for GitHub Pages subdirectory deployment
const pathSegments = window.location.pathname.split("/").filter(Boolean);
const basePath = pathSegments.length > 0 ? `/${pathSegments[0]}` : "";

createRoot(document.getElementById("root")!).render(
  <Router base={basePath}>
    <App />
  </Router>
);
