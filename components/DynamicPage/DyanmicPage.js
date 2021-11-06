import { Container, Box } from "@material-ui/core";
import { Typography } from "../../styles/stylings";
import styled from "styled-components";
import PropTypes from "prop-types";
import renderHTML from "../../utils/renderHTML";

const DynamicPage = ({ data }) => {
  return (
    <Holder>
      <Container>
        <Box pb={4} pl={4} pr={4}>
          {/* {data.title && <Typography variant="h6">{data.title}</Typography>} */}
          {data.content && renderHTML(data.content)}
        </Box>
      </Container>
    </Holder>
  );
};

DynamicPage.propTypes = {
  data: PropTypes.object.isRequired,
};

export default DynamicPage;

const Holder = styled.div`
  padding: 50px 0;
`;
