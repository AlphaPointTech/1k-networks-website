import React, { Component } from "react";
import ReactMapGL, { Popup, Marker, Source, Layer } from "react-map-gl";
import styled from "styled-components";
import colors from "../../configs/colors";
import { MdLocationOn } from "react-icons/md";
import { Stores } from "../../public/assets/maps/stores";
import getConfig from "next/config";

const { publicRuntimeConfig } = getConfig();

class StoreFinder extends Component {
  state = {
    vp: {
      width: "100%",
      height: "100%",
      latitude: 28.3531675,
      longitude: 76.9331145,
      zoom: 9,
    },
    showPopup: false,
    activePopup: null,
    markers: [],
  };

  _onClickMarker = (store) => {
    this.setState((prevValue) => ({ ...prevValue, activePopup: store }));
  };

  _renderPopup() {
    const { activePopup } = this.state;

    return (
      activePopup && (
        <Popup
          tipSize={5}
          anchor="top"
          longitude={Number(activePopup.longitude)}
          latitude={Number(activePopup.latitude)}
          closeOnClick={false}
          onClose={() => this.setState({ activePopup: null })}
          dynamicPosition={false}
        >
          {activePopup.name} ({activePopup.city}, {activePopup.state})
        </Popup>
      )
    );
  }

  render() {
    const { vp } = this.state;

    return (
      <MapContainer>
        {/* <AddressSearch /> */}

        <ReactMapGL
          mapStyle="mapbox://styles/mapbox/streets-v9"
          mapboxApiAccessToken={publicRuntimeConfig.MAPBOX_TOKEN}
          onViewportChange={(viewport) =>
            this.setState((prevValue) => ({
              ...prevValue,
              vp: {
                ...prevValue.vp,
                ...viewport,
              },
            }))
          }
          {...vp}
        >
          {/* {Stores && Stores.features && Stores.features.length > 0
            ? Stores.features.map((m, i) => {
                if (m.geometry.type === "Point") {
                  return (
                    <Marker
                      {...m}
                      key={`marker-${i}`}
                      latitude={Number(m.geometry.coordinates[1])}
                      longitude={Number(m.geometry.coordinates[0])}
                    >
                      <StyledMdStoreMallDirectory size="1.6em" />
                    </Marker>
                  );
                }
              })
            : null} */}

          <Source type="geojson" data={Stores}>
            <Layer
              {...{
                id: "data",
                type: "fill",
                paint: {
                  "fill-color": "#db4437",
                  "fill-opacity": 0.3,
                },
              }}
            />
          </Source>
        </ReactMapGL>
      </MapContainer>
    );
  }
}

export default StoreFinder;

const MapContainer = styled.div`
  width: 100vw;
  height: 600px;
  position: relative;
  overflow: hidden;
`;

const StyledReactMapGL = styled(ReactMapGL)`
  width: 100%;
  height: 100%;
  position: absolute;
`;

const StyledMdStoreMallDirectory = styled(MdLocationOn)`
  color: ${colors.primary};
  cursor: pointer;
`;
