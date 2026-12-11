import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { App } from "./app/App.jsx";
import { createStore } from "./app/store.js";
import { createQueryClient } from "./app/queryClient.js";
import { ErrorBoundary } from "./shared/ErrorBoundary.jsx";
import "./styles/index.css";

const store = createStore();
const queryClient = createQueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </Provider>
    </ErrorBoundary>
  </StrictMode>,
);
