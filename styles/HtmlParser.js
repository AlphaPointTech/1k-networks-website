import styled from "styled-components";

const HtmlParser = styled.div`
  padding-left: 0;
  font-family: CircularStd, sans-serif;

  p {
    font-size: 1.2rem;
    line-height: 1.8;
    font-weight: 400;
    color: #5f6368;
    margin-bottom: 10px;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    display: block;
    margin-block-start: 1em;
    margin-block-end: 0.5em;
    margin-inline-start: 0px;
    margin-inline-end: 0px;
    font-weight: bold;
    color: #000;
    font-weight: 600;
  }

  h2 {
    font-size: 38px;
  }

  h3 {
    font-size: 28px;
    color: #023073;
  }

  h4 {
    font-size: 22px;
    color: #023073;
  }

  h5 {
    font-size: 20px;
  }

  ul {
    li {
      list-style: disc;
      margin: 10px 15px;
      font-size: 18px;
      font-weight: 400;
      line-height: 1.5;
    }
  }

  a {
    color: #023073;
  }
`;

export default HtmlParser;
