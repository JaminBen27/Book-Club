/**
 * The _app.js helps to initiatize pages. This includes things like:
 *  - layout elements (e.g., global header/footer)
 *  - context wrapping (e.g., theme, redux)
 *  - HTML <head> injection (e.g., page title, external stylesheets that can't be imported via npm)
 */

import React from "react";
import Head from "next/head";
import type { AppProps } from "next/app";
import { Provider as ReduxProvider } from "react-redux";

import { AppCacheProvider } from "@mui/material-nextjs/v15-pagesRouter";
import { CssBaseline } from "@mui/material";

import { BookClubThemeProvider } from "@/utils/theme";
import store from "@/utils/redux";

import "@/styles/globals.css";

import 'leaflet/dist/leaflet.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ReduxProvider store={store}>
      <AppCacheProvider>
        <Head>
          <meta
            name="viewport"
            content="minimum-scale=1, initial-scale=1, width=device-width"
          />
          <link rel="icon" href="/favicon.ico" />
          <link href="https://fonts.googleapis.com/css2?family=Special+Elite&display=swap" rel="stylesheet" />
        </Head>

        <BookClubThemeProvider>
          {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
          <CssBaseline />

          <Component {...pageProps} />
        </BookClubThemeProvider>
      </AppCacheProvider>
    </ReduxProvider>
  );
}
