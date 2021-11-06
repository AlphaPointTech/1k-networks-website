import dynamic from "next/dynamic";
import React from "react";
import Head from "next/Head";
import LoadingScreen from "../components/LoadingScreen";

const StoreFinder = dynamic(() => import("../components/StoreFinder"), {
  loading: () => <LoadingScreen />,
  ssr: false,
});

const Nearest1KStore = () => {
  return (
    <React.Fragment>
      <Head>
        <title>Find nearest 1K Store | 1K kirana Bazaar</title>
      </Head>
      <StoreFinder />
    </React.Fragment>
  );
};

export default Nearest1KStore;
