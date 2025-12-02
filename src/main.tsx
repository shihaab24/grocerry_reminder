import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'
import './index.css'

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
})

// Error logging for iframe environment
const logError = (error: any) => {
  try {
    window.parent?.postMessage({
      type: "iframe-console",
      level: "error",
      args: [error instanceof Error ? error.message : String(error)]
    }, "*");
  } catch (e) {
    console.error("Failed to send error to parent:", e);
  }
};

window.onerror = (msg, url, line, col, error) => {
  logError(error || msg);
};

window.onunhandledrejection = (event) => {
  logError(event.reason);
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
)