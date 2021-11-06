import { createMuiTheme } from "@material-ui/core/styles";
import colors from "./colors";

const theme = createMuiTheme({
  palette: {
    primary: {
      main: colors.primary,
    },
    secondary: {
      main: colors.secondary,
    },
    error: {
      main: colors.errorDefault,
    },
    background: {
      default: "#fff",
    },
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
    h3: {
      fontSize: "2.7rem",
      fontWeight: 600,
    },
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    body1: {
      fontSize: "1.2rem",
      lineHeight: 1.8,
    },
    body2: {
      fontSize: "1rem",
      lineHeight: 1.8,
    },
    caption: {
      fontSize: "0.8rem",
    },
  },
  overrides: {
    MuiButton: {
      root: {
        borderRadius: 4,
        textTransform: "capitalize",
      },
    },
    MuiPaper: {
      root: {
        borderRadius: 8,
      },
      elevation3: {
        boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)",
      },
    },
    MuiInput: {
      root: {
        paddingBottom: "0px",
      },
    },
    MuiInputLabel: {
      root: {
        fontSize: "16px",
        lineHeight: 1,
        height: 1,
      },
    },
  },
});

export default theme;
