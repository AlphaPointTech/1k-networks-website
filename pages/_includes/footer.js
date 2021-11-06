import styled from "styled-components";
import colors from "../../configs/colors";
import Link from "next/link";
import { useRouter } from "next/router";
import footerContent from "../../content/footerContent";
import { Grid, Container, Box, Typography, Avatar } from "@material-ui/core";
import { NavLink, Image } from "../../styles/stylings";
import { Fade } from "react-reveal";

const Footer = () => {
  const router = useRouter();

  return (
    <Main>
      <Container>
        <Box pt={10} pb={8}>
          <Grid container spacing={4} justify="space-between">
            <Grid item xs={12} md={4}>
              <Fade bottom>
                <Link href="/">
                  <Logo
                    src={footerContent.about.image}
                    alt={footerContent.about.title}
                  />
                </Link>

                <Box pt={2}>
                  <a
                    href={footerContent.about.downloadApp.link}
                    target="_blank"
                  >
                    <PlayStore
                      width="50%"
                      src={footerContent.about.downloadApp.image}
                      alt="Download 1K Kirana from Playstore"
                    />
                  </a>
                </Box>
              </Fade>
            </Grid>

            <Grid item xs={12} md={4}>
              <Fade bottom>
                <Typography variant="h6">
                  {footerContent.links.title}
                </Typography>
              </Fade>

              <Box pt={3}>
                <Grid container spacing={4}>
                  <Grid item xs={6}>
                    {footerContent.links.items.map((item, index) => (
                      <Box pb={1} key={index}>
                        <Fade bottom>
                          {(() => {
                            if (item.type && item.type === "external") {
                              return (
                                <a href={item.link} target="_blank">
                                  <NavLink
                                    variant="body2"
                                    fontcolor={colors.blackText.toString()}
                                    {...(router.pathname === item.link
                                      ? { active: "true" }
                                      : {})}
                                  >
                                    {item.title}
                                  </NavLink>
                                </a>
                              );
                            }

                            return (
                              <Link href={item.link}>
                                <NavLink
                                  variant="body2"
                                  fontcolor={colors.blackText.toString()}
                                  {...(router.pathname === item.link
                                    ? { active: "true" }
                                    : {})}
                                >
                                  {item.title}
                                </NavLink>
                              </Link>
                            );
                          })()}
                        </Fade>
                      </Box>
                    ))}
                  </Grid>

                  <Grid item xs={6}>
                    {footerContent.links.items2.map((item, index) => (
                      <Box pb={1} key={index}>
                        <Fade bottom>
                          <Link href={item.link}>
                            <NavLink
                              variant="body2"
                              fontcolor={colors.blackText.toString()}
                              {...(router.pathname === item.link
                                ? { active: "true" }
                                : {})}
                            >
                              {item.title}
                            </NavLink>
                          </Link>
                        </Fade>
                      </Box>
                    ))}
                  </Grid>
                </Grid>
              </Box>
            </Grid>

            <Grid item xs={12} md={3}>
              <Fade bottom>
                <Typography variant="h6">
                  {footerContent.contact.title}
                </Typography>
              </Fade>

              <Box pt={3}>
                <Fade bottom>
                  {/* <Typography variant="body2">
                    {footerContent.contact.address}
                  </Typography> */}

                  <Email href={footerContent.contact.email.link}>
                    {footerContent.contact.email.title}
                  </Email>
                </Fade>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>

      <SubFooter>
        <Container>
          <Grid container justify="space-between" alignItems="center">
            <Grid item xs={12} md="auto">
              <Fade bottom>
                <Typography variant="caption">
                  {footerContent.copyright.title}
                  {" | "}
                  <a href="https://stories.freepik.com/" rel="nofollow">
                    Illustration by Freepik Stories.
                  </a>
                </Typography>
              </Fade>
            </Grid>

            <Grid item xs={12} md="auto">
              <Grid container spacing={2} alignItems="center">
                <Grid item auto="true">
                  <Fade bottom>
                    <Typography variant="body2">
                      {footerContent.copyright.socialLinks.title}
                    </Typography>
                  </Fade>
                </Grid>

                <Grid item auto="true">
                  <Grid container spacing={2} alignItems="center">
                    {footerContent.copyright.socialLinks.items.map(
                      (item, index) => (
                        <Grid item auto="true" key={index}>
                          <Fade bottom>
                            <a
                              href={item.link}
                              alt={item.title}
                              target="_blank"
                            >
                              <SocialIcon type={item.type}>
                                {item.image}
                              </SocialIcon>
                            </a>
                          </Fade>
                        </Grid>
                      )
                    )}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </SubFooter>
    </Main>
  );
};

export default Footer;

const Main = styled.footer`
  background-color: ${colors.footerBG};
  color: ${colors.blackText};
  border-top: 1px solid ${colors.border};
`;

const SubFooter = styled.div`
  background-color: ${colors.subFooterBG};
  color: ${colors.blackText};
  padding: 15px 0;
`;

const Logo = styled.img`
  width: 150px;
  height: auto;
  cursor: pointer;
`;

const PlayStore = styled(Image)`
  margin-left: -13px;
`;

const SocialIcon = styled(Avatar)`
  color: #fff;
  height: 30px !important;
  width: 30px !important;
  transition-duration: 0.3s;

  &:hover {
    transition-duration: 0.3s;
  }

  ${(props) => {
    if (props.type === "facebook") {
      return `
        background-color: #3B5998 !important;

        &:hover {
          background-color: #fff !important;
          color: #3B5998;
        }
      `;
    }

    if (props.type === "linkedin") {
      return `
        background-color: #007AB9 !important;

        &:hover {
          background-color: #fff !important;
          color: #007AB9;
        }
      `;
    }
  }}
`;

const Email = styled.a`
  color: ${colors.primary};
  font-size: 16px;
  font-weight: 600;
`;
