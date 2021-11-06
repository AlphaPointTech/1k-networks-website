import React from "react";
import styled from "styled-components";
import colors from "../../configs/colors";
import { Image } from "../../styles/stylings";

const LoadingScreen = () => {
  // - #TODO: ADDED PROPER LOADING SCREEN.
  return (
    <Holder>
      <LoadingLogo src="/assets/icons/1k-logo.svg" width="200px" />
    </Holder>
  );
};

export default LoadingScreen;

const Holder = styled.div`
  width: 100vw;
  height: 100vh;
  background: ${colors.white};
  color: ${colors.gradient};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999999;
`;

const LoadingLogo = styled(Image)`
  @keyframes animate {
    0% {
      transform: scale(0.75);
    }
    20% {
      transform: scale(1);
    }
    40% {
      transform: scale(0.75);
    }
    60% {
      transform: scale(1);
    }
    80% {
      transform: scale(0.75);
    }
    100% {
      transform: scale(0.75);
    }
  }

  animation: animate 2.5s infinite;
`;
