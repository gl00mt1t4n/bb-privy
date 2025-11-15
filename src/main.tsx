import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { PrivyProvider } from "@privy-io/react-auth";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PrivyProvider
      appId="cmi0rw00q00vbla0c1ar7uer2"
      config={{
        loginMethods: ["wallet"],
        appearance: {
          theme: "dark",
          accentColor: "#6366F1",
        },
      }}
    >
      <App />
    </PrivyProvider>
  </React.StrictMode>
);
