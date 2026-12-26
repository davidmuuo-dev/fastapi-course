import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { UserProvider } from "./UserContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SuccessMessageProvider } from "./Components/utils/SuccessMessageContext.jsx";
import { PostsProvider } from "./Components/utils/PostsContext.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <SuccessMessageProvider>
          <TooltipProvider>
            <PostsProvider>
              <App />
            </PostsProvider>
          </TooltipProvider>
        </SuccessMessageProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode>,
);
