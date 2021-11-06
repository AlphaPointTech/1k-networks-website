import React from "react";
import styled from "styled-components";

const EmbedYoutube = ({ src }) => {
  return (
    <Frame
      src={src}
      frameborder="0"
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    ></Frame>
  );
};

export default EmbedYoutube;

const Frame = styled.iframe`
  width: 100%;
  height: 450px;
  outline: 0;
  box-shadow: none;
`;
