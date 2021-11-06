import {
  Typography,
  Grid,
  Container,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
} from "@material-ui/core";
import Head from "next/Head";
import styled from "styled-components";
import { TextCenter } from "../styles/alignments";
import faqPageContent from "../content/faqPageContent";
import { MdExpandMore } from "react-icons/md";

const FAQ = () => {
  return (
    <React.Fragment>
      <Head>
        <title>Frequently Asked Questions | 1K Kirana Bazaar</title>
      </Head>

      <Holder>
        <Hero>
          <TextCenter>
            <Grid container justify="space-around">
              <Grid item xs={12} md={7}>
                <Typography variant="h4">{faqPageContent.title}</Typography>

                <Box pt={3}>
                  <Typography variant="body1">
                    {faqPageContent.description}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </TextCenter>
        </Hero>

        <Container maxWidth="md">
          {faqPageContent.items.map((item, index) => (
            <Accordion fullWidth key={index}>
              <AccordionSummary
                expandIcon={<MdExpandMore />}
                aria-controls="panel1a-content"
                id="panel1a-header"
              >
                <Typography variant="body1">{item.title}</Typography>
              </AccordionSummary>

              <AccordionDetails>
                <Typography variant="body2">{item.description}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Container>
      </Holder>
    </React.Fragment>
  );
};

export default FAQ;

const Holder = styled.div`
  padding-top: 30px;
  padding-bottom: 100px;
`;

const Hero = styled.div`
  padding-top: 60px;
  padding-bottom: 100px;
`;
