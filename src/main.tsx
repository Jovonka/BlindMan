import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import SecondPart from "./SecondPart";
import "./App.css"; // affects only main
import "./SecondPart.css"; // affects only second page

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/secondpart" element={<SecondPart />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
