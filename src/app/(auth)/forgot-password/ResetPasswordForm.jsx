"use client";
import InputField from "@/components/InputField/InputField";
import MDBox from "@/components/MDBox";
import MDButton from "@/components/MDButton";
import MDTypography from "@/components/MDTypography";
import { commonApiFunction } from "@/services/commonApiFunction";
import { yupResolver } from "@hookform/resolvers/yup";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { Card, IconButton } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

/**
 * Author: Omkar Waghchaure
 */

const resetPasswordSchema = yup.object().shape({
  password: yup
    .string()
    .required("Password is required")
    .min(12, "Password Must Contain 12 Characters")
    .max(30, "Password must not exceed 30 characters")
    .matches(/[A-Z]/, "Password must contain at least one capital letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain at least one special character"
    )
    .matches(/^\S*$/, "Password must not contain spaces"),
  confirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password")], "Passwords must match"),
});

const ResetPasswordForm = ({ setPageType, data }) => {
  // states --- Omkar Waghchaure ---------------------------------------------->>>
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
    mode: "all",
  });

  // api calling --------------------------------------------------------------->>>
  const onsubmit = async (values) => {
    try {
      const request = {
        key: "resetpwd",
        payload: { ...values, email: data?.email },
      };
      const res = await commonApiFunction(request);
      const { statusCode, status } = res?.data;
      if (statusCode == 200 && status == "SUCCESS") {
        setPageType("success");
      }
    } catch (error) {
      console.error("=====error::", error);
    }
  };

  // UI Parts ---------------------------------------------------------------->>>

  return (
    <MDBox
      component="form"
      className="formSec"
      onSubmit={handleSubmit(onsubmit)}
    >
      <Card variant="outlined" sx={{ padding: "25px" }}>
        <MDBox lineHeight={1.1}>
          <MDTypography
            variant="h5"
            fontWeight="bold"
            color="black"
            fontSize="22px"
          >
            Reset Password
          </MDTypography>
        </MDBox>
        <MDBox mt={1} lineHeight={1.1}>
          <MDTypography
            variant="h6"
            fontWeight="light"
            color="black"
            fontSize="15px"
          >
            Create your new password
          </MDTypography>
        </MDBox>
        <MDBox mb={2} mt={3}>
          <InputField
            label={"New Password"}
            variant={"outlined"}
            type={showPassword ? "text" : "password"}
            placeholder="Enter new password"
            fullWidth
            control={control}
            required
            name={"password"}
            error={errors}
            maxLength={32}
            shrink
            endIcon={
              <IconButton
                sx={{ padding: "0 !important" }}
                disableRipple
                onClick={() => {
                  setShowPassword(!showPassword);
                }}
              >
                {showPassword ? (
                  <VisibilityOffOutlinedIcon
                    sx={{
                      transform: "scale(1)",
                      padding: "0px !important",
                    }}
                  />
                ) : (
                  <VisibilityOutlinedIcon
                    sx={{
                      transform: "scale(1)",
                      padding: "0px !important",
                    }}
                  />
                )}
              </IconButton>
            }
          />
        </MDBox>
        <MDBox mb={3}>
          <InputField
            label={"Confirm Password"}
            variant={"outlined"}
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Re-enter password"
            fullWidth
            control={control}
            required
            name={"confirmPassword"}
            error={errors}
            maxLength={32}
            shrink
            endIcon={
              <IconButton
                sx={{ padding: "0 !important" }}
                disableRipple
                onClick={() => {
                  setShowConfirmPassword(!showConfirmPassword);
                }}
              >
                {showConfirmPassword ? (
                  <VisibilityOffOutlinedIcon
                    sx={{
                      transform: "scale(1)",
                      padding: "0px !important",
                    }}
                  />
                ) : (
                  <VisibilityOutlinedIcon
                    sx={{
                      transform: "scale(1)",
                      padding: "0px !important",
                    }}
                  />
                )}
              </IconButton>
            }
          />
        </MDBox>
        <MDButton type="submit" fullWidth variant="contained" color="mainColor">
          Reset Password
        </MDButton>
      </Card>
    </MDBox>
  );
};

export default ResetPasswordForm;
