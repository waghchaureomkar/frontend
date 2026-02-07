import React, { useState, useEffect, useCallback } from "react";
import {
  Button,
  LinearProgress,
  Box,
  Typography,
  Snackbar,
} from "@mui/material";

const DynamicProgressBar = () => {
  const [timer, setTimer] = useState(0);
  const [progress, setProgress] = useState(0);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const resendOTP = useCallback(() => {
    setTimer(30); // Set timer for 30 seconds
    setProgress(60);
    setOpenSnackbar(true);
  }, []);

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
        setProgress((prevTimer) => ((prevTimer - 1) * 100) / 30);
      }, 1000);
    } else if (timer === 0) {
      setProgress(0);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      p={2}
    >
      {timer ? (
        " "
      ) : (
        <Typography variant="h6" gutterBottom onClick={resendOTP}>
          Resend OTP
        </Typography>
      )}
      {/* <Button
        variant="contained"
        color="primary"
        onClick={resendOTP}
        disabled={timer > 0}
      >
        Resend OTP
      </Button> */}

      {timer > 0 && (
        <Box width="100%" mt={2}>
          <LinearProgress variant="determinate" value={progress} />
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            mt={1}
          >
            <Typography variant="caption" component="div" color="textSecondary">
              {`${timer}s`}
            </Typography>
          </Box>
        </Box>
      )}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        message="OTP Resent Successfully"
      />
    </Box>
  );
};

export default DynamicProgressBar;
