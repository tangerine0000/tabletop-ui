import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../styles/tokens.css";
import "../styles/fonts.css";
import "../styles/motion.css";
import "../styles/ui.css";
import "../styles/themes/saigon.css";
import "../styles/themes/midnight-arcade.css";
import "../styles/themes/jade-imperial.css";
import "./showcase.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
