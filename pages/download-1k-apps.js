import styled from "styled-components";
import Head from "next/Head";
import { Container, Grid, Typography, Box, Paper } from "@material-ui/core";
import downloadAppPageContent from "../content/downloadAppPageContent";
import { TextRight } from "../styles/alignments";
import { Image, PageHeading } from "../styles/stylings";
import colors from "../configs/colors";
import { MdFileDownload } from "react-icons/md";
import { Fade, Zoom } from "react-reveal";

const Download1KApps = () => {
  return (
    <React.Fragment>
      <Head>
        <title>Download 1K Apps | 1K Kirana Bazaar</title>
      </Head>

      <Holder>
        <Container>
          <Grid container justify="space-between">
            <Grid item xs={12} md={4}>
              <Zoom>
                <Image
                  src={downloadAppPageContent.image}
                  alt={downloadAppPageContent.title}
                  width="100%"
                />
              </Zoom>
            </Grid>

            <Grid item xs={12} md={7}>
              <Fade bottom>
                <PageHeading variant="h1">
                  {downloadAppPageContent.title}
                </PageHeading>
              </Fade>
              <br />

              {downloadAppPageContent.items.map((item, index) => (
                <Box pt={2} key={index}>
                  <StyledPaper elevation={3}>
                    <Box pt={2} pb={2} pl={4} pr={4}>
                      <Grid
                        container
                        justify="space-between"
                        alignItems="center"
                      >
                        <Grid item auto>
                          <Fade bottom>
                            <Image
                              src={item.image}
                              alt={`Download 1K App for ${item.type}`}
                              height="45px"
                            />
                          </Fade>
                        </Grid>

                        <Grid item auto>
                          <Fade bottom>
                            <Typography variant="h6">
                              {item.title}{" "}
                              <PrimaryColorText>{item.type}</PrimaryColorText>
                            </Typography>
                          </Fade>
                        </Grid>
                      </Grid>

                      <Box pt={1} pb={2}>
                        <Fade bottom>
                          <Typography variant="body2">
                            {item.description}
                          </Typography>
                        </Fade>
                      </Box>

                      <TextRight>
                        <Fade bottom>
                          <DownloadLink
                            href={item.link}
                            target="_blank"
                            title={`Download 1K App for ${item.type}`}
                          >
                            Click to download{" "}
                            <DownloadIcon>
                              <MdFileDownload />
                            </DownloadIcon>
                          </DownloadLink>
                        </Fade>
                      </TextRight>
                    </Box>
                  </StyledPaper>
                </Box>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Holder>
    </React.Fragment>
  );
};

export default Download1KApps;

const Holder = styled.div`
  margin-top: 150px;
  margin-bottom: 150px;
`;

const PrimaryColorText = styled.span`
  color: ${colors.primary};
`;

const DownloadLink = styled.a`
  color: ${colors.secondary};
  font-size: 15px;
`;

const DownloadIcon = styled.span`
  background-color: ${colors.secondary};
  color: ${colors.white};
  border-radius: 50px;
  padding: 3px;
  height: 29px;
  width: 29px;
  text-align: center;
  display: inline-block;
  margin-left: 10px;
`;

const StyledPaper = styled(Paper)`
  border: 1px solid ${colors.border};
  border-radius: 12px !important;
`;
