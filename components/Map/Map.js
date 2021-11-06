import React, { useState } from "react";
import ReactMapGL from "react-map-gl";
import styled from "styled-components";
import getConfig from "next/config";

const { publicRuntimeConfig } = getConfig();

const Map = () => {
  const [vp, setVp] = useState({
    width: "100%",
    height: "100%",
    latitude: 28.4595,
    longitude: 77.0266,
    zoom: 11,
    interactive: false,
  });

  return (
    <ReactMapGL
      mapStyle="mapbox://styles/mapbox/streets-v9"
      mapboxApiAccessToken={publicRuntimeConfig.MAPBOX_TOKEN}
      {...vp}
    />
  );
};

export default Map;

const StyledReactMapGL = styled(ReactMapGL)`
  width: 100%;
  height: 100%;
  position: absolute;
`;
