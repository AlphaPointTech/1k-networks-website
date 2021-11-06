import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Head from "next/Head";
import LoadingScreen from "../components/LoadingScreen";
import axios from "axios";
import {
  Box,
  Container,
  ButtonGroup,
  Button,
  CircularProgress,
  Grid,
} from "@material-ui/core";
import { Swiper, SwiperSlide } from "swiper/react";
import { useRouter } from "next/router";
import API from "../configs/api";

const Offers = ({ offersData, language: initalLanguage }) => {
  const router = useRouter();

  const [offers, setOffers] = useState(offersData.data);
  const [meta, setMeta] = useState(offersData.meta);
  const [language, setLanguage] = useState(initalLanguage);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getOffers();
  }, [language]);

  const getOffers = async () => {
    setIsLoading(true);

    const { data: newOfferData } = await API.get("app/components/home", {
      params: {
        page: 1,
        store_id: 1,
      },
      headers: {
        "X-version": 21100,
        "X-source": "android_app",
        "X-localization": language,
        "Content-Type": "application/json",
      },
    });

    if (newOfferData.data) {
      setOffers(newOfferData.data);
      setMeta(newOfferData.meta);
    }

    setIsLoading(false);
  };

  const switchLanguage = (value) => setLanguage(value);

  return (
    <Body>
      <Head>
        <title>1K Offers</title>
      </Head>

      <Container>
        <LanguageShiftHolder>
          <p>Choose Language:</p>

          <ButtonGroup disableElevation color="primary">
            <Button
              variant={language === "en" ? "contained" : "outlined"}
              color="primary"
              onClick={() => switchLanguage("en")}
              disabled={language === "en"}
            >
              English
            </Button>
            <Button
              variant={language === "hi" ? "contained" : "outlined"}
              color="primary"
              onClick={() => switchLanguage("hi")}
              disabled={language === "hi"}
            >
              Hindi
            </Button>
          </ButtonGroup>
        </LanguageShiftHolder>

        {(() => {
          if (isLoading) {
            return (
              <Grid
                container
                direction="row"
                justify="center"
                alignItems="center"
              >
                <Grid item xs={12}>
                  <CircularProgress />
                </Grid>
              </Grid>
            );
          }
          if (!offers.length) {
            return "No offers found";
          }

          return offers.map((data, key) => (
            <Box key={key} p={0}>
              {(() => {
                const { type, units, rows_count } = data;

                if (type === "grid" || type === "carousel") {
                  if (units && units.length === 1) {
                    return units.map((unit, index) => {
                      const { unit_object, ratio } = unit;

                      if (
                        unit_object &&
                        unit_object.images &&
                        unit_object.images.main
                      ) {
                        return (
                          <Box key={index}>
                            <Image
                              src={unit_object.images.main.path}
                              style={{
                                maxWidth: 350,
                                width: "100%",
                              }}
                            />
                          </Box>
                        );
                      }

                      return null;
                    });
                  }

                  if (units && units.length > 1) {
                    return (
                      <Swiper
                        // navigation
                        slidesPerColumnFill="row"
                        slidesPerColumn={rows_count}
                        pagination={
                          units.length > 1
                            ? {
                                clickable: true,
                              }
                            : false
                        }
                        breakpoints={{
                          0: {
                            width: 0,
                            slidesPerView: 1,
                          },
                          320: {
                            width: 320,
                            slidesPerView: 2,
                          },
                          640: {
                            width: 640,
                            slidesPerView: 3,
                          },
                          768: {
                            width: 768,
                            slidesPerView: 4,
                          },
                          1024: {
                            width: 768,
                            slidesPerView: 6,
                          },
                        }}
                      >
                        {units.map((unit, i) => {
                          const { unit_object, ratio } = unit;

                          if (
                            unit_object &&
                            unit_object.images &&
                            unit_object.images.main
                          ) {
                            return (
                              <SwiperSlide key={i}>
                                <Image
                                  src={unit_object.images.main.path}
                                  width={100 * ratio}
                                />
                              </SwiperSlide>
                            );
                          }

                          return null;
                        })}
                      </Swiper>
                    );
                  }

                  return null;
                }

                if (data.type === "product_grid") {
                  return "product_grid";
                }

                return "We are unable to process this offers. Please contact support.";
              })()}
            </Box>
          ));
        })()}
      </Container>
    </Body>
  );
};

Offers.getInitialProps = async ({ query }) => {
  const { language = "en" } = query;

  const { data: offersData } = await API.get(
    "app/components/home",
    // "http://api.niyoos.test/customer/v1/app/components/home",
    {
      params: {
        // page: 1,
        store_id: 1,
      },
      headers: {
        "X-version": 21100,
        "X-source": "android_app",
        "X-localization": language,
      },
    }
  );

  return { offersData, language };
};

export default Offers;

const Body = styled(Container)`
  padding-top: 50px;
  padding-bottom: 50px;
`;

const Image = styled.img`
  width: 100%;
  height: auto;
`;

const LanguageShiftHolder = styled.div`
  display: flex;
  align-items: center;
  justifycontent: center;
  margin-bottom: 30px;

  p {
    margin-right: 15px;
  }
`;
