import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ThemeProvider } from "@mui/material/styles";
import { appTheme } from "./theme/index.ts";
import { CssBaseline } from "@mui/material";

import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import ScrollRefreshComponent from "./ScrollRefreshComponent.tsx";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={appTheme}>
      {/* removes browser defaults */}
      <CssBaseline />
      <ScrollRefreshComponent component={<App />}/>
    </ThemeProvider>
  </StrictMode>,
);
