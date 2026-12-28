import "./boot"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { HashRouter } from "react-router"
import { ThemeProvider } from "next-themes"
import { Toaster } from "@/components/ui/sonner"
import App from "@/App"
import "@/index.css"
import "./demo.css"
import { FIRST_PAGE } from "./data"

// The page lives in the hash (#/b/momo-dai/posts), so a refresh or a link to any page works on a plain file server.
if (!location.hash.startsWith("#/")) history.replaceState(null, "", `#${FIRST_PAGE}`)

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange storageKey="demo-tung:theme">
      <HashRouter>
        <App />
        <Toaster />
      </HashRouter>
    </ThemeProvider>
  </StrictMode>,
)
