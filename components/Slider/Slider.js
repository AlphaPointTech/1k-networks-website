import { Swiper } from "swiper/react";

const Slider = ({
  slidesOnSm = 1,
  slidersOnMd = 2,
  slidersOnLg = 3,
  children,
}) => {
  console.log({ children });
  return (
    <Swiper
      spaceBetween={50}
      // slidesPerView={3}
      // navigation
      scrollbar={{ draggable: true }}
      breakpoints={{
        200: {
          width: 640,
          slidesPerView: slidesOnSm,
        },
        768: {
          width: 768,
          slidesPerView: slidersOnMd,
        },
        1100: {
          width: 1100,
          slidersPerView: slidersOnLg,
        },
      }}
    >
      {children}
    </Swiper>
  );
};

export default Slider;
