"use client";
import InputField from "@/components/InputField/InputField";
import MDBox from "@/components/MDBox";
import MDButton from "@/components/MDButton";
import MDTypography from "@/components/MDTypography";
import { signUpHomeSchema } from "@/lib/validation/loginSchema";
import { commonApiFunction } from "@/services/commonApiFunction";
import { yupResolver } from "@hookform/resolvers/yup";
import { Card } from "@mui/material";
import Link from "next/link";
import { useForm } from "react-hook-form";

/**
 * Author: Omkar Waghchaure
 */

const ForgotPasswordForm = ({ setPageType, setData }) => {
  // states --- Omkar Waghchaure ---------------------------------------------->>>
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signUpHomeSchema),
    mode: "all",
  });

  // api calling --------------------------------------------------------------->>>
  const onsubmit = async (values) => {
    try {
      const request = { key: "forgtpwd", payload: values };
      const res = await commonApiFunction(request);
      const { statusCode, response, status } = res?.data;
      if (statusCode == 200 && status == "SUCCESS") {
        setData({ ...response, ...values });
        setPageType("otp");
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
            Forgot Password
          </MDTypography>
        </MDBox>
        <MDBox mt={1} lineHeight={1.1}>
          <MDTypography
            variant="h6"
            fontWeight="light"
            color="black"
            fontSize="15px"
          >
            Enter your email to reset password
          </MDTypography>
        </MDBox>
        <MDBox mb={4} mt={3}>
          <InputField
            label={"Email ID"}
            variant={"outlined"}
            placeholder="Enter your Email ID"
            fullWidth
            control={control}
            required
            name={"email"}
            error={errors}
            shrink
          />
        </MDBox>
        <MDButton type="submit" fullWidth variant="contained" color="mainColor">
          Send OTP
        </MDButton>
        <MDBox mt={1.5} display="flex" justifyContent="center">
          <Link href="/login">
            <MDBox display="flex" className="pointer">
              <MDTypography
                sx={{
                  color: "#727272",
                  fontSize: "13px",
                  fontWeight: "fontWeightMedium",
                }}
              >
                Remember password? &nbsp;
              </MDTypography>
              <MDTypography
                sx={{
                  color: "#111111",
                  fontSize: "13px",
                  fontWeight: "bold",
                }}
              >
                Back to Login
              </MDTypography>
            </MDBox>
          </Link>
        </MDBox>
      </Card>
    </MDBox>
  );
};

export default ForgotPasswordForm;
