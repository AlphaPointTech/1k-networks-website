import React, { useEffect, useState } from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
// - Components
import Navbar from "./_includes/navbar";
import Footer from "./_includes/footer";
import LoadingScreen from "../components/LoadingScreen";
import Router from "next/router";
import { SnackbarProvider } from "notistack";
import { pageview } from "../configs/gtag";
// - CSS
import { ThemeProvider } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import theme from "../configs/theme";
import "../styles/globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "swiper/swiper-bundle.css";

const MyApp = ({ Component, pageProps }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleStart = (url) => url !== Router.pathname && setLoading(true);

    const handleComplete = (url) => {
      if (url === Router.pathname) {
        setLoading(false);
      }

      pageview(url);
    };

    Router.events.on("routeChangeStart", handleStart);
    Router.events.on("routeChangeComplete", handleComplete);
    Router.events.on("routeChangeError", handleComplete);

    return () => {
      Router.events.off("routeChangeStart", handleStart);
      Router.events.off("routeChangeComplete", handleComplete);
      Router.events.off("routeChangeError", handleComplete);
    };
  });

  // - Remove the server-side injected CSS.
  useEffect(() => {
    const jssStyles = document.querySelector("#jss-server-side");

    if (jssStyles && jssStyles.parentElement) {
      jssStyles.parentElement.removeChild(jssStyles);
    }

    if (jssStyles && jssStyles.parentNode) {
      jssStyles.parentNode.removeChild(jssStyles);
    }
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Navbar />
      {(() => {
        if (loading) {
          return <LoadingScreen />;
        }

        return (
          <SnackbarProvider maxSnack={3}>
            <Body>
              <Component {...pageProps} />
            </Body>

            <Footer />
          </SnackbarProvider>
        );
      })()}
    </ThemeProvider>
  );
};

export default MyApp;

MyApp.propTypes = {
  Component: PropTypes.elementType.isRequired,
  pageProps: PropTypes.object.isRequired,
};

const Body = styled.div`
  margin-top: 64px;
`;
