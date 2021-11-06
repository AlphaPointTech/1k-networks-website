import React, { useState } from "react";
import Link from "next/link";
import styled from "styled-components";
import { useRouter } from "next/router";
import colors from "../../configs/colors";
import {
  Toolbar,
  Grid,
  Container,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Divider,
  Hidden,
  Drawer,
} from "@material-ui/core";
import { AppBar, NavLink, Button, Image } from "../../styles/stylings";
import { TextRight } from "../../styles/alignments";
import navigationContent from "../../content/navigationContent";
import { FiMenu } from "react-icons/fi";
import { GrClose } from "react-icons/Gr";

const Navbar = () => {
  const router = useRouter();
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const toggleDrawer = (bool) => setIsMobileDrawerOpen(bool);

  return (
    <React.Fragment>
      <StyledAppBar elevation={0} bgcolor={colors.white.toString()}>
        <Toolbar>
          <Container>
            <Grid container justify="space-between" alignItems="center">
              <Grid item xs={7} md={3} lg={3}>
                <Link href="/">
                  <Logo
                    height="38px"
                    src={navigationContent.logo}
                    alt="1K Networks"
                  />
                </Link>
              </Grid>

              <Grid item xs={5} md={8} lg={8}>
                <Hidden mdDown>
                  <Grid
                    container
                    spacing={5}
                    justify="flex-end"
                    alignItems="center"
                  >
                    {navigationContent.links.map((item, index) => (
                      <Grid item auto="true" key={index}>
                        <Link href={item.link}>
                          <NavLink
                            variant="body2"
                            weight={600}
                            size="14px"
                            fontcolor={colors.blackText.toString()}
                            {...(router.pathname === item.link
                              ? { active: "true" }
                              : {})}
                          >
                            {item.title}
                          </NavLink>
                        </Link>
                      </Grid>
                    ))}

                    <Grid item auto="true">
                      <Link href="/become-partner">
                        <Button
                          variant="contained"
                          color="primary"
                          disableElevation
                        >
                          Become Partner
                        </Button>
                      </Link>
                    </Grid>
                  </Grid>
                </Hidden>
                <Hidden mdUp>
                  <TextRight>
                    <IconButton
                      aria-label="menu"
                      onClick={() => setIsMobileDrawerOpen(!isMobileDrawerOpen)}
                    >
                      {!isMobileDrawerOpen ? (
                        <FiMenu size={30} />
                      ) : (
                        <GrClose size={20} />
                      )}
                    </IconButton>
                  </TextRight>
                </Hidden>
              </Grid>
            </Grid>
          </Container>
        </Toolbar>
      </StyledAppBar>

      <Hidden xlUp>
        <StyledDrawer
          variant="persistent"
          onClick={() => toggleDrawer(false)}
          onKeyDown={() => toggleDrawer(false)}
          open={isMobileDrawerOpen}
          onClose={() => toggleDrawer(false)}
          anchor="right"
        >
          <Toolbar />

          <List>
            {navigationContent.links.map((item, index) => (
              <ListItem button key={index}>
                <Link href={item.link}>
                  <NavLink
                    variant="body2"
                    fontcolor={colors.blackText.toString()}
                    {...(router.pathname === item.link
                      ? { active: "true" }
                      : {})}
                  >
                    <ListItemText primary={item.title} />
                  </NavLink>
                </Link>
              </ListItem>
            ))}
          </List>

          <Divider />

          <List>
            <ListItem button>
              <Link href="/nearest-1k-store">
                <NavLink
                  variant="body2"
                  fontcolor={colors.blackText.toString()}
                >
                  <ListItemText primary="Find Nearest Store" />
                </NavLink>
              </Link>
            </ListItem>
          </List>
        </StyledDrawer>
      </Hidden>
    </React.Fragment>
  );
};

export default Navbar;

const StyledAppBar = styled(AppBar)``;

const Logo = styled(Image)`
  cursor: pointer;
  transition-duration: 0.2s;

  &:hover {
    transform: scale(1.1);
    transition-duration: 0.2s;
  }
`;

const StyledDrawer = styled(Drawer)`
  width: 400px;
  * {
    z-index: 900 !important;
  }
`;
