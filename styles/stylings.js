import styled from "styled-components";
import {
  Button as MaterialButton,
  AppBar as MaterialAppBar,
  Typography as MaterialTypography,
  Grid as MaterialGrid,
} from "@material-ui/core";
import colors from "../configs/colors";
import breakpoint from "../configs/breakpoint";

const AppBar = styled(MaterialAppBar)`
  background-color: ${(props) => props.bgcolor || colors.white} !important;
  border-bottom: 1px solid ${colors.border};
`;

const Button = styled(MaterialButton)`
  ${(props) =>
    props.variant &&
    props.variant === "contained" &&
    `
        background: ${colors.primary};
        color: #fff !important;

        &:hover {
            background-color: ${colors.primaryHover};
        }
    `}
`;

const WhiteButton = styled(MaterialButton)`
  ${(props) =>
    props.variant &&
    props.variant === "contained" &&
    `
        background-color: ${colors.white};
        color: ${colors.white};

        &:hover {
            background-color: ${colors.greyText};
            color: ${colors.blackText};
        }
    `}
`;

const Image = styled.img`
  width: ${(props) => props.width || "auto"} !important;
  height: ${(props) => props.height || "auto"} !important;
`;

const Typography = styled(MaterialTypography)`
  ${(props) => {
    if (props.size) {
      return `
        font-size: ${props.size} !important;
      `;
    }
  }}

  ${(props) => {
    if (props.color) {
      return `
        color: ${props.color} !important;
      `;
    }
  }}

    ${(props) => {
    if (props.weight) {
      return `
         font-weight: ${props.weight} !important;
      `;
    }
  }}
`;

const NavLink = styled(Typography)`
  color: ${(props) =>
    (props.active ? colors.primary : props.fontcolor) ||
    props.primary} !important;
  padding-bottom: 2px;
  cursor: pointer;
  font-weight: ${(props) => props.weight || "500"} !important;
  transition-duration: 0.2s;

  &:hover {
    color: ${colors.primary} !important;
    transition-duration: 0.2s;
  }
`;

const Grid = styled(MaterialGrid)`
  ${(props) => {
    if (props.reverseonsmmd) {
      return `
        ${breakpoint.md} {
          flex-direction: column-reverse !important;
        }
      `;
    }
  }}
`;

const HTMLButton = styled.button`
  cursor: pointer;
  margin: 0;
  display: inline-flex;
  outline: 0;
  padding: 0;
  position: relative;
  align-items: center;
  user-select: none;
  vertical-align: middle;
  -moz-appearance: none;
  justify-content: center;
  text-decoration: none;
  -webkit-appearance: none;
  -webkit-tap-highlight-color: transparent;
  padding: 6px 16px;
  font-size: 0.875rem;
  min-width: 64px;
  font-family: Poppins, sans-serif;
  line-height: 1.75;
  border-radius: 4px;
  background-color: #f68410;
  box-shadow: null;
  color: #fff;
  border: 0;
`;

const PageHeading = styled(Typography)`
  font-size: 2.7rem !important;
  font-weight: 600 !important;
  line-height: 1.167 !important;
`;

export {
  Button,
  AppBar,
  WhiteButton,
  NavLink,
  Image,
  Typography,
  Grid,
  HTMLButton,
  PageHeading,
};
