import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./lib/fontawesome.js";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";
// import "lightbox2/dist/css/lightbox.min.css";
// import "lightbox2/dist/js/lightbox.min.js";
import App from "./App.jsx";
import "./assets/css/style.css";
import { BrowserRouter } from "react-router";
import { Provider } from "react-redux";
import store from "./store/store.js";

createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </Provider>
);
