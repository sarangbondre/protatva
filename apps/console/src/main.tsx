import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, staleTime: 15_000 } },
});

const style = document.createElement("style");
style.textContent = [
  "*{box-sizing:border-box}",
  "body{margin:0;background:#F6F8F5;color:#1A2220;",
  "font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;",
  "font-size:15px;line-height:1.5}",
].join("");
document.head.appendChild(style);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
