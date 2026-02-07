import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Snackbar, Alert } from "@mui/material";
import MDBox from "../MDBox";
import { hideSnackbarSlice } from "@/store/slice/snackbar";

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
          {typeof snackBarProps?.message ==="object" ? snackBarProps?.type : snackBarProps?.message}
        </Alert>
      </MDBox>
    </Snackbar>
  );
};

export default SnackBar;
