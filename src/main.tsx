import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth-context";
import { GachaProvider } from "./gacha-context";
import "./styles.css";
import "./gacha.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <GachaProvider>
          <App />
        </GachaProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
