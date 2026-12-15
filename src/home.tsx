import React from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import { Portfolio } from "./pages/Portfolio";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Portfolio />
  </React.StrictMode>,
);
