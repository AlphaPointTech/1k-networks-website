import styled from "styled-components";
import Link from "next/link";
import Head from "next/Head";
import { Container, Box, Paper, Hidden } from "@material-ui/core";
import {
  Button,
  Image,
  Grid,
  Typography,
  HTMLButton,
  PageHeading,
} from "../styles/stylings";
import homePageContent from "../content/homePageContent";
import colors from "../configs/colors";
import { TextCenter } from "../styles/alignments";
import { Fade } from "react-reveal";
import TestimonialsSlider from "../components/TestimonialsSlider";
import { MdDone } from "react-icons/md";
// import EmbedYoutube from "../components/EmbedYoutube";
import breakpoint from "../configs/breakpoint";
import renderHTML from "../utils/renderHTML";

const Home = () => {
  return (
    <React.Fragment>
      <Head>
        <title>
          1K Kirana Bazaar | Changing the face of Local Kirana Stores
        </title>
      </Head>

      <Hero>
        <Container>
          <Grid
            container
            justify="flex-start"
            alignItems="center"
            spacing={10}
            reverseonsmmd={true}
          >
            <Grid item xs={12} md={6}>
              <Box pb={8}>
                <Fade bottom>
                  <PageHeading variant="h1">
                    {homePageContent.hero.title}
                  </PageHeading>

                  <Box pt={4} pb={4}>
                    <Typography variant="body1">
                      {homePageContent.hero.description}
                    </Typography>
                  </Box>

                  <Grid container spacing={3}>
                    {homePageContent.hero.actions.map((item, index) => {
                      if (item.type === "html") {
                        return (
                          <Grid item auto="true" key={index}>
                            <Fade bottom>
                              <Link href={item.link}>
                                <HTMLButton>
                                  {renderHTML(item.title)}
                                </HTMLButton>
                              </Link>
                            </Fade>
                          </Grid>
                        );
                      }

                      return (
                        <Grid item auto="true" key={index}>
                          <Fade bottom>
                            <Link href={item.link}>
                              <Button
                                variant={item.type}
                                color="primary"
                                disableElevation
                              >
                                {item.title}
                              </Button>
                            </Link>
                          </Fade>
                        </Grid>
                      );
                    })}
                  </Grid>
                </Fade>
              </Box>
            </Grid>

            <Grid
              item
              xs={12}
              md={6}
              style={{
                marginBottom: -10,
              }}
            >
              <TextCenter>
                <Image src={homePageContent.hero.image} width="100%" />
              </TextCenter>
            </Grid>
          </Grid>
        </Container>
      </Hero>

      {/* <HowWeWork>
        <Container>
          <TextCenter>
            <Fade bottom>
              <Typography variant="h4">
                {homePageContent.howWeWork.title}
              </Typography>
            </Fade>
          </TextCenter>

          <Box pt={7}>
            <Grid
              container
              spacing={4}
              alignItems="center"
              justify="space-around"
            >
              <Grid item xs={12} md={7}>
                <TextCenter>
                  <Fade bottom>
                    <EmbedYoutube src={homePageContent.howWeWork.video} />
                  </Fade>
                </TextCenter>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </HowWeWork> */}

      <WhatWeDo>
        <Grid container justify="space-around">
          <Grid item xs={11} md={6}>
            <TextCenter>
              <Fade bottom>
                <Typography variant="h4">
                  {homePageContent.whatWeDo.title}
                </Typography>
              </Fade>

              <Fade bottom>
                <Box pt={3}>
                  <Typography variant="body1">
                    {homePageContent.whatWeDo.description}
                  </Typography>
                </Box>
              </Fade>
            </TextCenter>
          </Grid>
        </Grid>

        <Box pt={8}>
          <Grid container justify="center" alignItems="center" spacing={7}>
            <Grid item xs={12} md={4} lg={3}>
              <Grid container direction="column" spacing={8}>
                <Grid item xs={12}>
                  <StyledPaper elevation={3}>
                    <WhatWeDoImage>
                      <Fade bottom>
                        <Image
                          src={homePageContent.whatWeDo.items[0].icon}
                          height="170px"
                        />
                      </Fade>
                    </WhatWeDoImage>

                    <WhatWeDoNumber>
                      <Fade bottom>
                        <Image
                          src={homePageContent.whatWeDo.items[0].image}
                          height="50px"
                        />
                      </Fade>
                    </WhatWeDoNumber>

                    <Box p={3} pt={17}>
                      <Fade bottom>
                        <Typography variant="h6">
                          {homePageContent.whatWeDo.items[0].title}
                        </Typography>
                      </Fade>

                      <Box pt={2}>
                        <Fade bottom>
                          <Typography variant="body2">
                            {homePageContent.whatWeDo.items[0].description}
                          </Typography>
                        </Fade>
                      </Box>
                    </Box>
                  </StyledPaper>
                </Grid>

                <Hidden lgUp="true">
                  <Grid item xs={12}>
                    <StyledPaper elevation={3}>
                      <WhatWeDoImage>
                        <Fade bottom>
                          <Image
                            src={homePageContent.whatWeDo.items[2].icon}
                            height="170px"
                          />
                        </Fade>
                      </WhatWeDoImage>

                      <WhatWeDoNumber>
                        <Fade bottom>
                          <Image
                            src={homePageContent.whatWeDo.items[2].image}
                            height="50px"
                          />
                        </Fade>
                      </WhatWeDoNumber>

                      <Box p={3} pt={17}>
                        <Fade bottom>
                          <Typography variant="h6">
                            {homePageContent.whatWeDo.items[2].title}
                          </Typography>
                        </Fade>

                        <Fade bottom>
                          <Box pt={2}>
                            <Typography variant="body2">
                              {homePageContent.whatWeDo.items[2].description}
                            </Typography>
                          </Box>
                        </Fade>
                      </Box>
                    </StyledPaper>
                  </Grid>
                </Hidden>

                <Grid item xs={12}>
                  <StyledPaper elevation={3}>
                    <WhatWeDoImage>
                      <Fade bottom>
                        <Image
                          src={homePageContent.whatWeDo.items[1].icon}
                          height="170px"
                        />
                      </Fade>
                    </WhatWeDoImage>

                    <WhatWeDoNumber>
                      <Fade bottom>
                        <Image
                          src={homePageContent.whatWeDo.items[1].image}
                          height="50px"
                        />
                      </Fade>
                    </WhatWeDoNumber>

                    <Box p={3} pt={17}>
                      <Fade bottom>
                        <Typography variant="h6">
                          {homePageContent.whatWeDo.items[1].title}
                        </Typography>
                      </Fade>

                      <Box pt={2}>
                        <Fade bottom>
                          <Typography variant="body2">
                            {homePageContent.whatWeDo.items[1].description}
                          </Typography>
                        </Fade>
                      </Box>
                    </Box>
                  </StyledPaper>
                </Grid>
              </Grid>
            </Grid>

            <Hidden mdDown="true">
              <Grid item xs={12} md={4} lg={3}>
                <Box mt={8}>
                  <Grid container direction="column" spacing={8}>
                    <Grid item xs={12}>
                      <StyledPaper elevation={3}>
                        <WhatWeDoImage>
                          <Fade bottom>
                            <Image
                              src={homePageContent.whatWeDo.items[2].icon}
                              height="170px"
                            />
                          </Fade>
                        </WhatWeDoImage>

                        <WhatWeDoNumber>
                          <Fade bottom>
                            <Image
                              src={homePageContent.whatWeDo.items[2].image}
                              height="50px"
                            />
                          </Fade>
                        </WhatWeDoNumber>

                        <Box p={3} pt={17}>
                          <Fade bottom>
                            <Typography variant="h6">
                              {homePageContent.whatWeDo.items[2].title}
                            </Typography>
                          </Fade>

                          <Fade bottom>
                            <Box pt={2}>
                              <Typography variant="body2">
                                {homePageContent.whatWeDo.items[2].description}
                              </Typography>
                            </Box>
                          </Fade>
                        </Box>
                      </StyledPaper>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Hidden>
          </Grid>
        </Box>
      </WhatWeDo>

      <TechEnabledKirana>
        <TextCenter>
          <Fade bottom>
            <Typography variant="h4">
              {homePageContent.techEnabled.title}
            </Typography>
          </Fade>
        </TextCenter>

        <Box pt={4} pb={4}>
          <Container>
            <Grid container spacing={4}>
              {homePageContent.techEnabled.items.map((item, index) => {
                if (index % 2 === 0) {
                  return (
                    <Grid item xs={12}>
                      <Grid
                        container
                        justify="space-between"
                        alignItems="center"
                        reverseonsmmd={true}
                      >
                        <Grid item xs={12} md={5}>
                          <Grid container spacing={3} alignItems="center">
                            <Grid item xs={3} md={2}>
                              <Fade bottom>
                                <Image src={item.icon} width="80%" />
                              </Fade>
                            </Grid>

                            <Grid item xs={9} md={10}>
                              <Fade bottom>
                                <Typography variant="h5">
                                  {item.title}
                                </Typography>
                              </Fade>

                              <Box pt={1}>
                                <Fade bottom>
                                  <Typography variant="body2">
                                    {item.description}
                                  </Typography>
                                </Fade>
                              </Box>
                            </Grid>
                          </Grid>

                          <Box pt={6}>
                            <Grid container spacing={3} alignItems="center">
                              {item.items.map((item2, index) => (
                                <>
                                  <Grid item xs={3} md={2}>
                                    <TextCenter>
                                      <Fade bottom>
                                        <Image src={item2.image} width="50%" />
                                      </Fade>
                                    </TextCenter>
                                  </Grid>

                                  <Grid item xs={9} md={10}>
                                    <Fade bottom>
                                      <Typography variant="body1" weight={600}>
                                        {item2.title}
                                      </Typography>
                                    </Fade>

                                    <Box pt={1}>
                                      <Fade bottom>
                                        <Typography variant="body2">
                                          {item2.description}
                                        </Typography>
                                      </Fade>
                                    </Box>
                                  </Grid>
                                </>
                              ))}
                            </Grid>
                          </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <Fade bottom>
                            <Image src={item.image} width="100%" />
                          </Fade>
                        </Grid>
                      </Grid>
                    </Grid>
                  );
                }

                return (
                  <Grid item xs={12}>
                    <Grid container justify="space-between" alignItems="center">
                      <Grid item xs={12} md={6}>
                        <Fade bottom>
                          <Image src={item.image} width="100%" />
                        </Fade>
                      </Grid>

                      <Grid item xs={12} md={5}>
                        <Grid container spacing={3} alignItems="center">
                          <Grid item xs={3} md={2}>
                            <Fade bottom>
                              <Image src={item.icon} width="80%" />
                            </Fade>
                          </Grid>

                          <Grid item xs={9} md={10}>
                            <Fade bottom>
                              <Typography variant="h5">{item.title}</Typography>
                            </Fade>

                            <Box pt={1}>
                              <Fade bottom>
                                <Typography variant="body2">
                                  {item.description}
                                </Typography>
                              </Fade>
                            </Box>
                          </Grid>
                        </Grid>

                        <Box pt={8}>
                          <Grid container spacing={3} alignItems="center">
                            {item.items.map((item2, index) => (
                              <React.Fragment key={index}>
                                <Grid item xs={3} md={2}>
                                  <TextCenter>
                                    <Fade bottom>
                                      <Image src={item2.image} width="50%" />
                                    </Fade>
                                  </TextCenter>
                                </Grid>

                                <Grid item xs={9} md={10}>
                                  <Fade bottom>
                                    <Typography variant="body1" weight={600}>
                                      {item2.title}
                                    </Typography>
                                  </Fade>

                                  <Box pt={1}>
                                    <Fade bottom>
                                      <Typography variant="body2">
                                        {item2.description}
                                      </Typography>
                                    </Fade>
                                  </Box>
                                </Grid>
                              </React.Fragment>
                            ))}
                          </Grid>
                        </Box>
                      </Grid>
                    </Grid>
                  </Grid>
                );
              })}
            </Grid>
          </Container>
        </Box>
      </TechEnabledKirana>

      <Propositions>
        <Container>
          <TextCenter>
            <Fade bottom>
              <Typography variant="h4">
                {homePageContent.propositions.title}
              </Typography>
            </Fade>
          </TextCenter>

          <Box pt={10}>
            <Grid container spacing={10}>
              {homePageContent.propositions.items.map((item, index) => {
                if (index % 2 === 0) {
                  return (
                    <Grid item xs={12} key={index}>
                      <HalfContainer key={index}>
                        <Grid
                          container
                          justify="space-between"
                          alignItems="center"
                        >
                          <Grid item xs={12} md={6}>
                            <TextCenter>
                              <Fade bottom>
                                <Box pb={2}>
                                  <Image src={item.image} width="50%" />
                                </Box>
                              </Fade>
                            </TextCenter>
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <Fade bottom>
                              <Typography variant="h5">{item.title}</Typography>
                            </Fade>

                            <TextCenter>
                              <Box pt={4}>
                                <ul>
                                  {item.items.map((list, index) => (
                                    <Fade bottom>
                                      <DoneHolder>
                                        <StyledMdDone size={20} />

                                        <StyledTypography variant="body1">
                                          {list}
                                        </StyledTypography>
                                      </DoneHolder>
                                    </Fade>
                                  ))}
                                </ul>
                              </Box>
                            </TextCenter>
                          </Grid>
                        </Grid>
                      </HalfContainer>
                    </Grid>
                  );
                }

                return (
                  <Grid item xs={12} key={index}>
                    <HalfContainer>
                      <Grid
                        container
                        justify="space-between"
                        alignItems="center"
                        reverseonsmmd={true}
                      >
                        <Grid item xs={12} md={6}>
                          <Fade bottom>
                            <Typography variant="h5">{item.title}</Typography>
                          </Fade>

                          <TextCenter>
                            <Box pt={4}>
                              <ul>
                                {item.items.map((list, index) => (
                                  <Fade bottom>
                                    <DoneHolder>
                                      <StyledMdDone size={20} />

                                      <StyledTypography variant="body1">
                                        {list}
                                      </StyledTypography>
                                    </DoneHolder>
                                  </Fade>
                                ))}
                              </ul>
                            </Box>
                          </TextCenter>
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <TextCenter>
                            <Fade bottom>
                              <Box pb={2}>
                                <Image src={item.image} width="50%" />
                              </Box>
                            </Fade>
                          </TextCenter>
                        </Grid>
                      </Grid>
                    </HalfContainer>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        </Container>
      </Propositions>

      <Testimonials>
        <Container>
          <Box pt={8} pb={8}>
            <Box pt={2} pb={0}>
              <TextCenter>
                <Fade bottom>
                  <Typography variant="h4">
                    {homePageContent.testimonials.title}
                  </Typography>
                </Fade>

                <Fade bottom>
                  <Typography variant="body1">
                    {homePageContent.testimonials.description}
                  </Typography>
                </Fade>
              </TextCenter>
            </Box>

            <TestimonialsSlider />
          </Box>
        </Container>
      </Testimonials>
    </React.Fragment>
  );
};

export default Home;

const Hero = styled.div`
  background-color: ${colors.backgroundBodyBG};
  padding: 70px 0 0 0;
  border-bottom: 1px solid ${colors.border};

  ${breakpoint.md} {
    padding-bottom: 70px;
  }
`;

const WhatWeDo = styled.div`
  padding: 100px 0;
`;

const Propositions = styled.div`
  padding: 50px 0 100px 0;
`;

const StyledPaper = styled(Paper)`
  position: relative;
  margin: 30px 0;

  ${breakpoint.md} {
    margin-left: 30px;
    margin-right: 30px;
  }
`;

const WhatWeDoImage = styled.div`
  position: absolute;
  margin-top: -70px;
  margin-left: 20px;
`;

const WhatWeDoNumber = styled.div`
  position: absolute;
  margin-top: -25px;
  right: 20px;
  background-color: ${colors.white};
`;

const HalfContainer = styled.div`
  width: 60%;
  margin: 0 auto;

  ${breakpoint.md} {
    width: 90%;
  }
`;

const Testimonials = styled.div`
  background-color: ${colors.backgroundBodyBG};
  border-top: 1px solid ${colors.border};
`;

const StyledMdDone = styled(MdDone)`
  color: ${colors.primary};
`;

const StyledTypography = styled(Typography)`
  line-height: 1 !important;
`;

const TechEnabledKirana = styled.div``;

const HowWeWork = styled.div`
  padding: 120px 0 70px 0;
`;

const DoneHolder = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 15px;
  text-align: left;

  svg {
    margin-right: 20px !important;
  }
`;
