import React, { useState } from "react";
import styled from "styled-components";
import Slider from "react-slick";
import { Box, Typography, Grid } from "@material-ui/core";
import { Image } from "../../styles/stylings";
import homePageContent from "../../content/homePageContent";
import colors from "../../configs/colors";
import { Fade } from "react-reveal";
import { HiOutlineArrowLeft, HiArrowRight } from "react-icons/hi";
import breakpoint from "../../configs/breakpoint";

const TestimonialsSlider = () => {
  const [slider, setSlider] = useState(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    variableWidth: true,
    rows: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          variableWidth: false,
          dots: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          variableWidth: false,
          dots: true,
        },
      },
    ],
  };

  return (
    <Holder>
      <Box mt={5} mb={3}>
        <SliderHolder>
          <BackButton onClick={() => slider.slickPrev()}>
            <HiOutlineArrowLeft />
          </BackButton>

          <StyledSlider {...settings} ref={(c) => setSlider(c)}>
            {homePageContent.testimonials.items.map((item, index) => (
              <Box mr={1} key={index}>
                <Fade right>
                  <TestimonialBlock elevation={3}>
                    <Box p={3}>
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <Grid container spacing={2} alignItems="flex-start">
                            <Grid item xs="auto">
                              <StyledImage
                                src={item.image}
                                height="50px"
                                width="50px"
                              />
                            </Grid>

                            <Grid item xs="auto">
                              <Typography variant="h6">{item.title}</Typography>
                              {/* 
                            <StyledTypography variant="body2">
                              {item.subtitle}
                            </StyledTypography> */}

                              <StyledTypography variant="body2">
                                {item.subtitle}
                              </StyledTypography>
                            </Grid>
                          </Grid>
                        </Grid>

                        <Grid item xs={12}>
                          <Typography variant="body2">
                            {item.testimonial}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  </TestimonialBlock>
                </Fade>
              </Box>
            ))}
          </StyledSlider>

          <NextButton onClick={() => slider.slickNext()}>
            <HiArrowRight />
          </NextButton>
        </SliderHolder>
      </Box>
    </Holder>
  );
};

export default TestimonialsSlider;

const Holder = styled.div`
  padding: 20px 0;
  width: 100%;
`;

const StyledSlider = styled(Slider)`
  width: 100%;
  height: auto;
`;

const SliderHolder = styled.div`
  position: relative;
`;

const TestimonialBlock = styled.div`
  margin-top: 10px;
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  cursor: pointer;
  margin-right: 10px;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0px 4px 12px 2px rgba(0, 0, 0, 0.08);
  width: 500px;
  height: 300px;
  border: 1px solid ${colors.border};
`;

const StyledImage = styled(Image)`
  border-radius: 50px;
  border: 2px solid ${colors.primary};
`;

const BackButton = styled.div`
  border: 1px solid ${colors.primary};
  border-radius: 50px;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  position: absolute;
  z-index: 100;
  top: calc(50% - 25px);
  left: 25px;
  cursor: pointer;
  box-shadow: rgba(0, 0, 0, 0.25) 0px 4px 8px 0px;
  transition-duration: 0.2s;
  color: ${colors.primary};

  &:hover {
    background-color: ${colors.backgroundBodyBG};
    transition-duration: 0.2s;
  }

  ${breakpoint.sm} {
    display: none;
  }
`;

const NextButton = styled.div`
  border: 1px solid ${colors.primary};
  border-radius: 50px;
  display: flex;
  color: ${colors.primary};
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  position: absolute;
  background-color: #fff;
  top: calc(50% - 25px);
  right: 25px;
  z-index: 100;
  cursor: pointer;
  box-shadow: rgba(0, 0, 0, 0.25) 0px 4px 8px 0px;
  transition-duration: 0.2s;

  &:hover {
    background-color: ${colors.backgroundBodyBG};
    transition-duration: 0.2s;
  }

  ${breakpoint.sm} {
    display: none;
  }
`;

const StyledTypography = styled(Typography)`
  line-height: 1 !important;
`;
