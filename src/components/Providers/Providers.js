"use client";
import { persistor, store } from "@/store";
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import theme from "@/assets/theme";

const clientSideEmotionCache = createCache({ key: "css", prepend: true });

export function Providers({ children }) {
  // ThemeProvider is outside Redux so it's available on both server and client
  return (
    <CacheProvider value={clientSideEmotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            {children}
          </PersistGate>
        </Provider>
      </ThemeProvider>
    </CacheProvider>
  );
}
