import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { Toaster } from "react-hot-toast";
import keycloak from "./keycloak";

keycloak
  .init({
    onLoad: "login-required",
    checkLoginIframe: false,
  })
  .then((authenticated) => {
    if (!authenticated) {
      console.error("User not authenticated");
    }

    ReactDOM.createRoot(document.getElementById("root")).render(
      <App keycloak={keycloak} />
    );
  })
  .catch((error) => {
    console.error("Keycloak init failed", error);
  });