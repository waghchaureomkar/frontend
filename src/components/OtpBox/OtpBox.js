"use client";
import { TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import MDBox from "@/components/MDBox";
import MDTypography from "../MDTypography";
import MDProgress from "../MDProgress";

const OtpBox = ({ onChange, resendOtpClick, otplength = 4 }) => {
  const OTP_LENGTH = otplength;
  const resendTime = 120;
  const { control, setValue, getValues } = useForm();
  const [resendCount, setResendCount] = useState(0);
  const [progress, setProgress] = useState(100);
  const [timer, setTimer] = useState(0);

  const triggerOtpChange = (e) => {
    const otpValues = Array(OTP_LENGTH)
      .fill("")
      .map((_, i) => getValues(`otp_${i}`) || "");
    const otpFinal = otpValues.join("");
    onChange(e, otpFinal);
  };

  const handleOtpChange = (e, index) => {
    const value = e.target.value;

    if (!/^[0-9]?$/.test(value)) {
      setValue(`otp_${index}`, ""); // clear invalid input
      return;
    }

    setValue(`otp_${index}`, value);
    triggerOtpChange(e);

    // Focus next
    if (value && index < OTP_LENGTH - 1) {
      const next = document.getElementById(`otp_${index + 1}`);
      if (next) next.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const currentValue = getValues(`otp_${index}`);
      if (currentValue) {
        setValue(`otp_${index}`, "");
        triggerOtpChange(e);
      } else if (index > 0) {
        const prev = document.getElementById(`otp_${index - 1}`);
        if (prev) prev.focus();
      }
    }
  };

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
        const percent = Math.floor(((timer - 1) / resendTime) * 100);
        setProgress(percent);
      }, 1000);
    } else {
      setProgress(0);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleResend = () => {
    setTimer(resendTime);
    setProgress(100);
    setResendCount((prev) => prev + 1);

    // Clear all OTP fields
    for (let i = 0; i < OTP_LENGTH; i++) {
      setValue(`otp_${i}`, "");
    }

    // Trigger parent with empty OTP
    const emptyEvent = { target: { name: "otp_clear" } };
    triggerOtpChange(emptyEvent);

    // Focus first box
    const firstInput = document.getElementById("otp_0");
    if (firstInput) firstInput.focus();

    // Trigger parent resend function
    resendOtpClick();
  };

  return (
    <MDBox>
      <MDBox component="form" textAlign="center" className="inputField">
        {Array.from({ length: OTP_LENGTH }).map((_, index) => (
          <Controller
            key={index}
            name={`otp_${index}`}
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField
                {...field}
                id={`otp_${index}`}
                name={`otp_${index}`}
                className="inputFieldBox"
                inputProps={{ maxLength: 1 }}
                autoFocus={index === 0}
                onChange={(e) => handleOtpChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            )}
          />
        ))}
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
              onClick={handleResend}
            >
              Resend OTP
            </MDTypography>
          ))}
      </MDBox>
    </MDBox>
  );
};

export default OtpBox;
