import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// TODO (React): لف <App /> بـ <BrowserRouter> من react-router-dom
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
