import Document, { Head, Main, NextScript } from "next/document";
import theme from "../configs/theme";
import { ServerStyleSheets } from "@material-ui/core/styles";
import { ServerStyleSheet } from "styled-components";
import { GA_TRACKING_ID } from "../configs/gtag";
import getConfig from "next/config";

const { publicRuntimeConfig } = getConfig();

export default class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const styledComponentsSheet = new ServerStyleSheet();
    const materialSheets = new ServerStyleSheets();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            styledComponentsSheet.collectStyles(
              materialSheets.collect(<App {...props} />)
            ),
        });
      const initialProps = await Document.getInitialProps(ctx);

      // - To check the current app environment.
      const isEnvProduction = publicRuntimeConfig.NODE_ENV === "production";

      return {
        ...initialProps,
        isEnvProduction,
        styles: (
          <React.Fragment>
            {initialProps.styles}
            {materialSheets.getStyleElement()}
            {styledComponentsSheet.getStyleElement()}
          </React.Fragment>
        ),
      };
    } finally {
      styledComponentsSheet.seal();
    }
  }

  render() {
    const { isEnvProduction } = this.props;

    return (
      <html lang="en" dir="ltr">
        <Head>
          <meta charSet="utf-8" />
          {/* Use minimum-scale=1 to enable GPU rasterization */}
          <meta
            name="viewport"
            content="minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no"
          />
          <title>
            1K Kirana Bazaar | Changing the face of Local Kirana Stores
          </title>
          <meta property="og:type" content="website" />
          <meta
            property="og:title"
            content="1K Kirana Bazaar | Changing the face of Local Kirana Stores"
            key="og:title"
          />
          <meta
            property="og:description"
            content="Building India's first network of small sized modern format grocery stores for India's next billion consumers."
          />
          <meta property="og:site_name" content="1K Kirana Bazaar" />
          <meta
            name="title"
            content="1K Kirana Bazaar | Changing the face of Local Kirana Stores"
            key="title"
          />
          <meta
            name="keywords"
            content="1K Kirana,Kirana,Rural India,Rural,India,Retailer,Digital India"
          />
          <meta
            name="description"
            content="Building India's first network of small sized modern format grocery stores for India's next billion consumers."
          ></meta>

          <meta name="theme-color" content={theme.palette.primary.main} />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
          />

          {isEnvProduction && (
            <React.Fragment>
              <script
                async
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
              />
              <script
                dangerouslySetInnerHTML={{
                  __html: `
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());

                    gtag('config', '${GA_TRACKING_ID}', {
                      page_path: window.location.pathname,
                    });
                  `,
                }}
              />
            </React.Fragment>
          )}
        </Head>

        <body>
          <Main />
          <NextScript />
        </body>
      </html>
    );
  }
}
