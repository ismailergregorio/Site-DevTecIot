import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import WebSocketProvider from "./context/WebSocket.tsx";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "./context/AuthProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <WebSocketProvider>
        <App />
        <ToastContainer />
      </WebSocketProvider>
    </AuthProvider>
  </StrictMode>,
);
