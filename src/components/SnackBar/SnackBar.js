import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Snackbar, Alert } from "@mui/material";
import MDBox from "@/components/MDBox";
import { hideSnackbarSlice } from "@/store/slice/snackbar";
import { sanitizeText } from "@/utils/sanitize";

const SnackBar = () => {
  const dispatch = useDispatch();
  const snackBarProps = useSelector((state) => state?.snackbar);

  const handleClose = () => {
    dispatch(hideSnackbarSlice());
  };

  useEffect(() => {
    setTimeout(() => {
      handleClose();
    }, 2000);
  }, [snackBarProps?.open]);

  // Sanitize message to prevent XSS attacks
  const getSafeMessage = () => {
    if (typeof snackBarProps?.message === "object") {
      return snackBarProps?.type;
    }
    // Sanitize the message before displaying
    return sanitizeText(snackBarProps?.message || '');
  };

  return (
    <Snackbar
      open={snackBarProps?.open}
      sx={{ zIndex: "1800" }}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <MDBox className="animatedItem">
        <Alert
          onClose={handleClose}
          severity={snackBarProps?.type == "success" ? "success" : "error"}
          variant="filled"
          className="alert"
        >
          {getSafeMessage()}
        </Alert>
      </MDBox>
    </Snackbar>
  );
};

export default SnackBar;
