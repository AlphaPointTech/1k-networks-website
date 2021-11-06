import { SwiperSlide } from "swiper/react";
import styled from "styled-components";

const Slide = ({ imageURL }) => {
  return (
    <SwiperSlide>
      <Image src={imageURL} />
    </SwiperSlide>
  );
};

export default Slide;

const Image = styled.img`
  width: 100px;
  height: auto;
`;
