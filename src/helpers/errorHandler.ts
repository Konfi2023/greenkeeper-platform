import { enqueueSnackbar } from "notistack";

export const GlobalErrorHandler = (error: any) => {
  console.log(error);
  if (error?.data?.message === "Access Error!") {
    // enqueueSnackbar(error?.data?.message, {
    //   variant: "error",
    // });
  } else if (
    error?.status === "FETCH_ERROR" &&
    error?.error === "TypeError: Failed to fetch"
  ) {
    enqueueSnackbar("Failed to connect to server", {
      variant: "error",
    });
  }
};
