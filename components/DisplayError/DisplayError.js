import { useSnackbar } from "notistack";

const DisplayError = (err) => {
  const { enqueueSnackbar } = useSnackbar();

  if (err && err.response && err.response.data) {
    return enqueueSnackbar(err.response.data.message, "error");
  }

  return enqueueSnackbar("Something went wrong. Please try again.", "error");
};

export default DisplayError;
