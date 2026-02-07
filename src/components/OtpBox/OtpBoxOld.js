"use client";
import { TextField } from "@mui/material";
import { useEffect, useState } from "react";
import MDBox from "@/components/MDBox";
import MDTypography from "../MDTypography";
// import { otpStyles } from "./otpBoxOldStyle";
import MDProgress from "../MDProgress";

const OtpBoxOld = ({ onChange, resendOtpClick, otplength = 4 }) => {
  const OTP_LENGTH = otplength;
  const [resendCount, setResendCount] = useState(0);
  const [otp, setOtp] = useState(Array(OTP_LENGTH));
  const [progress, setProgress] = useState(100);
  const [timer, setTimer] = useState(30);

  const onChangeInput = (e) => {
    let value = e.target.value;
    if (!/^[0-9]$/.test(value)) {
      e.target.value = "";
    }
    let name = e.target.name;
    let position = parseInt(name[name.length - 1]);
    let newOtp = [...otp];
    newOtp[position] = value;
    setOtp(newOtp);
    let otpVal = newOtp.join("").toString();
    onChange(e, otpVal);

    if (e.key === "Backspace") {
      shiftFocus(name, false);
    } else {
      shiftFocus(name, true);
    }
  };

  const shiftFocus = (name, shiftForward) => {
    let position = parseInt(name[name.length - 1]);
    position = shiftForward ? position + 1 : position - 1;

    if (position >= 0 && position < OTP_LENGTH) {
      const nextElement = document.querySelector("#otp_" + position);
      nextElement.focus();
    }
  };

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
        const percent = Math.floor((timer / 30) * 100);
        setProgress(percent);
      }, 1000);
      if (timer <= 9) {
        setTimer(timer.toString().padStart(2, "0"));
      }
    } else if (timer === 0) {
      setProgress(0);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  return (
    <MDBox>
      <MDBox component="form" textAlign="center" className="inputField">
        {Array.from(Array(OTP_LENGTH).keys()).map((ele, ind) => {
          return (
            <TextField
              key={ind}
              id={`otp_${ind}`}
              name={`otp_${ind}`}
              inputProps={{ maxLength: 1 }}
              autoFocus={ind == 0 ? true : false}
              className="inputFieldBox"
              onKeyUp={(e) => onChangeInput(e)}
            />
          );
        })}
      </MDBox>

      <MDBox className="resendProgress">
        {resendCount < 5 &&
          (timer ? (
            <MDBox>
              <MDProgress
                value={progress}
                sx={{ width: "auto" }}
                color="error"
              />
              <MDBox display="flex" alignItems="right" justifyContent="right">
                <MDTypography
                  variant="caption"
                  component="div"
                  color="secondary"
                  fontSize={"12px"}>
                  Resend OTP in {`${timer}`} sec
                </MDTypography>
              </MDBox>
            </MDBox>
          ) : (
            <MDTypography
              variant="h5"
              fontWeight="regular"
              fontSize="14px"
              color="info"
              sx={{ cursor: "pointer" }}
              onClick={() => {

                setTimer(30); // Set timer for 30 seconds
                setProgress(100);
                setResendCount((prev) => prev + 1);
                resendOtpClick();
              }}>
              Resend OTP
            </MDTypography>
          ))}
      </MDBox>
    </MDBox>
  );
};

export default OtpBoxOld;
