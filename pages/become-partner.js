import React, { useState } from "react";
import Head from "next/Head";
import styled from "styled-components";
import becomePartnerPageContent from "../content/becomePartnerPageContent";
import {
  Box,
  Container,
  TextField,
  FormControl,
  Select,
  InputLabel,
  MenuItem,
  CircularProgress,
  FormHelperText,
} from "@material-ui/core";
import {
  Button,
  Image,
  Grid,
  Typography,
  PageHeading,
} from "../styles/stylings";
import { TextCenter } from "../styles/alignments";
import colors from "../configs/colors";
import dynamic from "next/dynamic";
import API from "../configs/api";
import { Fade } from "react-reveal";
import LoadingScreen from "../components/LoadingScreen";
import breakpoint from "../configs/breakpoint";
import validateFormData from "../utils/validateFormData";
import Alert from "@material-ui/lab/Alert";

const Map = dynamic(() => import("../components/Map"), {
  loading: () => <LoadingScreen />,
  ssr: false,
});

const BecomePartner = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    state: "",
    pincode: "",
    address: "",
    state: "",
    monthly_sale: "",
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
    // const messageValidation = await validateFormData(
    //   "text",
    //   "message",
    //   form.message
    // );

    const stateValidation = await validateFormData("text", "state", form.state);
    const monthySalesValidation = await validateFormData(
      "text",
      "monthly_sale",
      form.monthly_sale
    );
    const pincodeValidation = await validateFormData(
      "text",
      "pincode",
      form.pincode
    );
    const addressValidation = await validateFormData(
      "text",
      "address",
      form.address
    );

    if (stateValidation) {
      setFormErrors((prevValue) => ({
        ...prevValue,
        ...stateValidation,
      }));
    }

    if (monthySalesValidation) {
      setFormErrors((prevValue) => ({
        ...prevValue,
        ...monthySalesValidation,
      }));
    }

    if (pincodeValidation) {
      setFormErrors((prevValue) => ({
        ...prevValue,
        ...pincodeValidation,
      }));
    }

    if (addressValidation) {
      setFormErrors((prevValue) => ({
        ...prevValue,
        ...addressValidation,
      }));
    }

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

    // if (messageValidation) {
    //   setFormErrors((prevValue) => ({
    //     ...prevValue,
    //     ...messageValidation,
    //   }));
    // }

    if (
      phoneValidation ||
      nameValidation ||
      // messageValidation ||
      emailValidation
    ) {
      return false;
    } else return true;
  };

  const submitForm = async () => {
    setFormErrors(null);

    if (await validateForm()) {
      setIsLoading(true);

      await API.post(`email-partner-request`, {
        ...form,
      })
        .then((res) => {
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
        <title>Become a partner | 1K Kirana Bazaar</title>
      </Head>
      <Hero>
        <Container>
          <Grid container reverseonsmmd={true} spacing={4}>
            <Grid item xs={12} md={5}>
              <Fade bottom>
                <PageHeading variant="h1">
                  {becomePartnerPageContent.hero.title}
                </PageHeading>

                <Box pt={3} pb={3}>
                  <Typography variant="body2">
                    {becomePartnerPageContent.hero.description}
                  </Typography>
                </Box>
              </Fade>
            </Grid>

            <Grid
              item
              xs={12}
              md={7}
              style={{
                marginBottom: -10,
              }}
            >
              <TextCenter>
                <Fade bottom>
                  <Image
                    src={becomePartnerPageContent.hero.image}
                    width="100%"
                  />
                </Fade>
              </TextCenter>
            </Grid>
          </Grid>
        </Container>
      </Hero>

      <Box pt={15} pb={15}>
        <Container>
          <Grid container spacing={6} justify="space-between">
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

                        <Grid item xs={12} md={6}>
                          <FormControl
                            variant="outlined"
                            fullWidth
                            disabled={isLoading}
                          >
                            <InputLabel id="state">State</InputLabel>
                            <Select
                              labelId="state"
                              id="state"
                              value={form.state}
                              onChange={(e) => onInputChange("state", e)}
                              label="State"
                              required
                              error={formErrors && formErrors.state}
                            >
                              <MenuItem disabled default>
                                Select one of the below.
                              </MenuItem>
                              <MenuItem value="Haryana">Haryana</MenuItem>
                              <MenuItem value="Punjab">Punjab</MenuItem>
                              <MenuItem value="New Delhi">New Delhi</MenuItem>
                              <MenuItem value="Uttar Pradesh">
                                Uttar Pradesh
                              </MenuItem>
                            </Select>

                            {formErrors && formErrors.state && (
                              <FormHelperText>
                                {formErrors.state}
                              </FormHelperText>
                            )}
                          </FormControl>
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <TextField
                            id="pincode"
                            label="Pincode"
                            fullWidth
                            variant="outlined"
                            value={form.pincode}
                            onChange={(e) => onInputChange("pincode", e)}
                            required
                            error={formErrors && formErrors.pincode}
                            helperText={formErrors && formErrors.pincode}
                            disabled={isLoading}
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <TextField
                            id="address"
                            label="Address"
                            fullWidth
                            variant="outlined"
                            value={form.address}
                            onChange={(e) => onInputChange("address", e)}
                            required
                            error={formErrors && formErrors.address}
                            helperText={formErrors && formErrors.address}
                            disabled={isLoading}
                          />
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <FormControl
                            variant="outlined"
                            fullWidth
                            disabled={isLoading}
                          >
                            <InputLabel id="monthly-sales">
                              Monthly Sales
                            </InputLabel>
                            <Select
                              labelId="monthly-sales"
                              id="monthly-sales"
                              value={form.monthly_sale}
                              onChange={(e) => onInputChange("monthly_sale", e)}
                              label="Monthly Sales"
                              required
                              error={formErrors && formErrors.monthly_sale}
                              helperText={formErrors && formErrors.monthly_sale}
                            >
                              <MenuItem disabled>
                                Select one of the below.
                              </MenuItem>
                              <MenuItem value="Below that ₹10,000">
                                Below that ₹10,000
                              </MenuItem>
                              <MenuItem value="₹10,000 - ₹30,000">
                                ₹10,000 - ₹30,000
                              </MenuItem>
                              <MenuItem value="₹30,000 - ₹50,000">
                                ₹30,000 - ₹50,000
                              </MenuItem>
                              <MenuItem value="₹50,000 - ₹80,000">
                                ₹50,000 - ₹80,000
                              </MenuItem>
                              <MenuItem value="₹80,000 - ₹1,00,000">
                                ₹80,000 - ₹1,00,000
                              </MenuItem>
                              <MenuItem value="More than ₹1,00,000">
                                More than ₹1,00,000
                              </MenuItem>
                            </Select>

                            {formErrors && formErrors.monthly_sale && (
                              <FormHelperText>
                                {formErrors.monthly_sale}
                              </FormHelperText>
                            )}
                          </FormControl>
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
                              "Submit Application"
                            )}
                          </Button>
                        </Grid>
                      </Grid>
                    </Box>
                  </Fade>
                );
              })()}
            </Grid>

            <Grid item xs={12} md={5}>
              <Box pt={3}>
                <Fade bottom>
                  <MapContainer>
                    <Map />
                  </MapContainer>
                </Fade>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </React.Fragment>
  );
};

export default BecomePartner;

const Hero = styled.div`
  background-color: ${colors.footerBG};
  padding: 80px 0 0 0;
  border-bottom: 1px solid ${colors.border};

  ${breakpoint.md} {
    padding-bottom: 40px;
    padding-top: 40px;
  }
`;

const MapContainer = styled.div`
  width: 100%;
  height: 450px;
  position: relative;
  overflow: hidden;
`;
