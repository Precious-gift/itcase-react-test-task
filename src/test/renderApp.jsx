import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "../app/App.jsx";
import { createStore } from "../app/store.js";
import { createQueryClient } from "../app/queryClient.js";

export function renderApp({
  entries = ["/"],
  store = createStore({
    getItem: () => null,
    setItem: () => {},
  }),
  controls,
} = {}) {
  const queryClient = createQueryClient();
  const view = render(
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={entries}>
          {controls}
          <AppRoutes />
        </MemoryRouter>
      </QueryClientProvider>
    </Provider>,
  );
  return { ...view, store, queryClient };
}
