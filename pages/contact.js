import React, { useState } from "react";
import Head from "next/Head";
import styled from "styled-components";
import {
  Typography,
  Box,
  Container,
  TextField,
  CircularProgress,
} from "@material-ui/core";
import { Fade } from "react-reveal";
import { Button, Image, PageHeading, Grid } from "../styles/stylings";
import { TextCenter } from "../styles/alignments";
import validateFormData from "../utils/validateFormData";
import API from "../configs/api";
import colors from "../configs/colors";
import breakpoint from "../configs/breakpoint";
import contactPageContent from "../content/contactPageContent";
import Alert from "@material-ui/lab/Alert";

const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState(null);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  const onInputChange = (label, event) => {
    const { value } = event.target;

    setForm((prevValue) => ({
      ...prevValue,
      [label]: value,
    }));

    if (formErrors && formErrors[label]) {
      setFormErrors((prevValue) => ({
        ...prevValue,
        [label]: null,
      }));
    }
  };

  const validateForm = async () => {
    const phoneValidation = await validateFormData(
      "tel",
      "mobile",
      form.mobile
    );
    const emailValidation = await validateFormData(
      "email",
      "email",
      form.email
    );
    const nameValidation = await validateFormData("text", "name", form.name);
    const messageValidation = await validateFormData(
      "text",
      "message",
      form.message
    );

    if (phoneValidation) {
      setFormErrors((prevValue) => ({
        ...prevValue,
        ...phoneValidation,
      }));
    }

    if (emailValidation) {
      setFormErrors((prevValue) => ({
        ...prevValue,
        ...emailValidation,
      }));
    }

    if (nameValidation) {
      setFormErrors((prevValue) => ({
        ...prevValue,
        ...nameValidation,
      }));
    }

    if (messageValidation) {
      setFormErrors((prevValue) => ({
        ...prevValue,
        ...messageValidation,
      }));
    }

    if (
      phoneValidation ||
      nameValidation ||
      messageValidation ||
      emailValidation
    ) {
      return false;
    } else return true;
  };

  const submitForm = async () => {
    setFormErrors(null);

    if (await validateForm()) {
      setIsLoading(true);

      await API.post(`email-contact`, {
        ...form,
      })
        .then((res) => {
          // DisplaySuccess
          setIsLoading(false);
          setIsFormSubmitted(true);
        })
        .catch((err) => {
          if (err && err.response && err.response.data) {
            setFormErrors(err.response.data.errors);
          }
          // - TODO: DisplayError(err))
          setIsLoading(false);
        });
    }
  };

  return (
    <React.Fragment>
      <Head>
        <title>Contact Us | 1K Kirana Bazaar</title>
      </Head>

      <Hero>
        <Container>
          <Grid
            container
            reverseonsmmd={true}
            spacing={4}
            justify="space-between"
            alignItems="center"
          >
            <Grid item xs={12} md={5}>
              <Fade bottom>
                <PageHeading variant="h1">
                  {contactPageContent.hero.title}
                </PageHeading>

                <Box pt={3} pb={3}>
                  <Typography variant="body2">
                    {contactPageContent.hero.description}
                  </Typography>
                </Box>
              </Fade>
            </Grid>

            <Grid
              item
              xs={12}
              md={5}
              style={{
                marginBottom: -10,
              }}
            >
              <TextCenter>
                <Fade bottom>
                  <Image src={contactPageContent.hero.image} width="100%" />
                </Fade>
              </TextCenter>
            </Grid>
          </Grid>
        </Container>
      </Hero>

      <Box pt={10} pb={10}>
        <Container>
          <Grid container spacing={5} justify="space-between">
            <Grid item xs={12} md={7}>
              {(() => {
                if (isFormSubmitted) {
                  return (
                    <Alert severity="success">
                      You query has been submitted.
                    </Alert>
                  );
                }

                return (
                  <Fade bottom>
                    <Box pt={4}>
                      <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                          <TextField
                            id="name"
                            label="Name"
                            variant="outlined"
                            value={form.name}
                            fullWidth
                            onChange={(e) => onInputChange("name", e)}
                            autoComplete="name"
                            required
                            error={formErrors && formErrors.name}
                            helperText={formErrors && formErrors.name}
                            disabled={isLoading}
                          />
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <TextField
                            id="mobile"
                            label="Phone"
                            variant="outlined"
                            fullWidth
                            value={form.mobile}
                            onChange={(e) => onInputChange("mobile", e)}
                            autoComplete="phone"
                            required
                            error={formErrors && formErrors.mobile}
                            helperText={formErrors && formErrors.mobile}
                            disabled={isLoading}
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <TextField
                            id="email"
                            label="Email"
                            fullWidth
                            variant="outlined"
                            value={form.email}
                            onChange={(e) => onInputChange("email", e)}
                            autoComplete="email"
                            required
                            error={formErrors && formErrors.email}
                            helperText={formErrors && formErrors.email}
                            disabled={isLoading}
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <TextField
                            id="message"
                            label="Message"
                            fullWidth
                            variant="outlined"
                            placeholder="Type your message here..."
                            multiline
                            rows={4}
                            value={form.message}
                            onChange={(e) => onInputChange("message", e)}
                            required
                            error={formErrors && formErrors.message}
                            helperText={formErrors && formErrors.message}
                            disabled={isLoading}
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <Button
                            variant="contained"
                            color="primary"
                            fullWidth
                            size="large"
                            disableElevation
                            onClick={submitForm}
                            disabled={isLoading}
                          >
                            {isLoading ? (
                              <CircularProgress color="primary" size={20} />
                            ) : (
                              "Send a message"
                            )}
                          </Button>
                        </Grid>
                      </Grid>
                    </Box>
                  </Fade>
                );
              })()}
            </Grid>

            <Grid item xs={12} md={4}>
              <Fade bottom>
                <Typography variant="h6">
                  {contactPageContent.sidebar.title}
                </Typography>
                <br />
                <Typography variant="body1">
                  {contactPageContent.sidebar.description}
                </Typography>
              </Fade>
              <br />
              {contactPageContent.sidebar.items.map((item, index) => (
                <Fade bottom>
                  <Box pb={3} key={index}>
                    <Grid container spacing={4} alignItems="flex-start">
                      <Grid item xs={2} md={1}>
                        {item.image}
                      </Grid>

                      <Grid item xs={10} md={11}>
                        <AnchorLink href={item.link}>{item.text}</AnchorLink>
                      </Grid>
                    </Grid>
                  </Box>
                </Fade>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Box>
    </React.Fragment>
  );
};

export default Contact;

const Hero = styled.div`
  background-color: ${colors.footerBG};
  padding: 30px 0 0 0;
  border-bottom: 1px solid ${colors.border};

  ${breakpoint.md} {
    padding-bottom: 40px;
    padding-top: 40px;
  }
`;

const AnchorLink = styled.a`
  font-size: 16px;
  font-weight: 500;
  line-height: 1;
`;
