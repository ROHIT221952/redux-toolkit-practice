import { StrictMode } from "react";

// Import Redux Provider
import { Provider } from "react-redux";

// Import Redux Store
import { store } from "./app/store";

import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Making the Redux store available throughout the entire React app
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
