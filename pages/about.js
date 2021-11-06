import React, { useState } from "react";
import Head from "next/Head";
import styled from "styled-components";
import colors from "../configs/colors";
import { TextCenter, TextRight } from "../styles/alignments";
import { Typography, Paper, Container, Box } from "@material-ui/core";
import aboutPageContent from "../content/aboutPageContent";
import { Image, Grid } from "../styles/stylings";
import { Fade } from "react-reveal";
import { FaLinkedin } from "react-icons/fa";

const About = () => {
  const [isTeamMembersVisible, setIsTeamMembersVisible] = useState(false);

  const handleTeamMembersClick = () =>
    setIsTeamMembersVisible(!isTeamMembersVisible);

  return (
    <React.Fragment>
      <Head>
        <title>About Us | 1K Kirana Bazaar</title>
      </Head>

      <Fade top>
        <Image src={aboutPageContent.hero.image} width="100%" />
      </Fade>

      <Box pt={15} pb={5}>
        <Container>
          <Grid
            container
            justify="flex-start"
            spacing={10}
            reverseonsmmd={true}
          >
            <Grid item xs={12} md={7}>
              <Grid container spacing={3} direction="column">
                <Grid item xs={12}>
                  <Fade bottom>
                    <Typography variant="h4">
                      {aboutPageContent.vision.title}
                    </Typography>
                  </Fade>
                </Grid>

                <Grid item xs={12}>
                  <Fade bottom>
                    <Typography variant="body1">
                      {aboutPageContent.vision.description}
                    </Typography>
                  </Fade>
                  <br />
                  <Fade bottom>
                    <Typography variant="body1">
                      {aboutPageContent.vision.description2}
                    </Typography>
                  </Fade>
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12} md={5}>
              <TextRight>
                <Fade bottom>
                  <Image src={aboutPageContent.vision.image} width="100%" />
                </Fade>
              </TextRight>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Box pt={15} pb={10}>
        <Container>
          <Grid container justify="space-around">
            <Grid item xs={12} md={8}>
              <TextCenter>
                <Fade bottom>
                  <Typography variant="h4">
                    {aboutPageContent.coreValues.title}
                  </Typography>
                </Fade>
                <br />
                <Fade bottom>
                  <Typography variant="body1">
                    {aboutPageContent.coreValues.description}
                  </Typography>
                </Fade>
              </TextCenter>
            </Grid>
          </Grid>

          <Box pt={7}>
            <Grid container spacing={5} justify="flex-start">
              {aboutPageContent.coreValues.items.map((item, index) => (
                <Grid item xs={12} md={4} key={index}>
                  <Paper elevation={3}>
                    <Box p={5}>
                      <TextCenter>
                        <Fade bottom>
                          <Image
                            height="44px"
                            src={item.image}
                            alt={item.title}
                          />
                        </Fade>

                        <Box pt={1} pb={1}>
                          <Fade bottom>
                            <Typography variant="h6">{item.title}</Typography>
                          </Fade>
                        </Box>

                        <Fade bottom>
                          <Typography variant="body2">
                            {item.description}
                          </Typography>
                        </Fade>
                      </TextCenter>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Container>
      </Box>

      <TeamBox pt={10} pb={15}>
        <Container>
          <Fade bottom>
            <Typography variant="h4">{aboutPageContent.team.title}</Typography>
          </Fade>
          <br />
          <Fade bottom>
            <Typography variant="body1">
              {aboutPageContent.team.description}
            </Typography>
          </Fade>

          <Box pt={7} pb={3}>
            <Grid container spacing={1} justify="center">
              {aboutPageContent.team.items.map((item, index) => (
                <Grid item xs={6} md={3} lg={2} key={index}>
                  <Fade bottom linear={true}>
                    <TeamAvatar src={item.image}>
                      <TeamAvatarContent className="content">
                        <Typography variant="body2">{item.title}</Typography>

                        <a href={item.linkedIn} target="_blank">
                          <StyledFaLinkedin />
                        </a>
                      </TeamAvatarContent>
                    </TeamAvatar>
                  </Fade>
                </Grid>
              ))}
            </Grid>

            {(() => {
              if (isTeamMembersVisible) {
                return (
                  <Grid container spacing={1}>
                    {aboutPageContent.team.items2.map((item, index) => (
                      <Grid item xs={6} md={3} lg={2} key={index}>
                        <Fade bottom linear={true}>
                          <TeamAvatar src={item.image}>
                            <TeamAvatarContent className="content">
                              <Typography variant="body2">
                                {item.title}
                              </Typography>
                            </TeamAvatarContent>
                          </TeamAvatar>
                        </Fade>
                      </Grid>
                    ))}
                  </Grid>
                );
              }

              return null;
            })()}
          </Box>

          {/* {(() => {
            if (!isTeamMembersVisible) {
              return (
                <TextCenter>
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() => handleTeamMembersClick()}
                  >
                    See all team members
                  </Button>
                </TextCenter>
              );
            }

            return null;
          })()} */}
        </Container>
      </TeamBox>
    </React.Fragment>
  );
};
export default About;

const WhatWeDo = styled.div`
  margin-top: -100px;
`;

const TeamBox = styled(Box)`
  background-color: ${colors.backgroundBodyBG};
`;

const TeamAvatar = styled.div`
  background: url(${(props) => props.src});
  background-size: cover;
  background-repeat: no-repeat;
  position: relative;
  height: 200px;

  &:hover {
    cursor: pointer;

    .content {
      visibility: visible;
    }
  }
`;

const TeamAvatarContent = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  visibility: hidden;
  padding: 20px 10px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  * {
    color: ${colors.white} !important;
    font-weight: 600 !important;
  }
`;

const StyledFaLinkedin = styled(FaLinkedin)`
  color: #0077b5 !important;
  margin-top: 10px;
  font-size: 20px;
`;
