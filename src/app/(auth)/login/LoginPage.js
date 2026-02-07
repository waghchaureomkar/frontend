"use client";
import InputField from "@/components/InputField/InputField";
import MDBox from "@/components/MDBox";
import MDButton from "@/components/MDButton";
import MDTypography from "@/components/MDTypography";
import { signInSchema } from "@/lib/validation/loginSchema";
import { commonApiFunction } from "@/services/commonApiFunction";
import { yupResolver } from "@hookform/resolvers/yup";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { Card } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

const LoginPage = ({ setIsOtp, setData, onLoginSuccess }) => {
  // states --- Omkar Waghchaure ---------------------------------------------->>>

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signInSchema),
    mode: "all",
  });

  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // api calling ----------------------------------------------->>>
  const onsubmit = async (values) => {
    try {
      // Map username to email for backend
      const payload = {
        email: values.username,
        password: values.password,
      };

      // Use direct login endpoint from backend
      const request = { key: "login", payload };
      const res = await commonApiFunction(request, true, true, false);

      // Backend response format: { success, code, message, data: { user, accessToken } }
      // Frontend expects: { statusCode, status, response }
      // The dynamic API route should handle this conversion
      const { statusCode, response, status } = res?.data;

      if (statusCode === 200 && status === "SUCCESS") {
        // Call success handler from parent
        if (onLoginSuccess) {
          onLoginSuccess(response);
        }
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
            Welcome Back!
          </MDTypography>
        </MDBox>
        <MDBox mt={1} lineHeight={1.1}>
          <MDTypography
            variant="h6"
            fontWeight="light"
            color="black"
            fontSize="15px"
          >
            Please sign in to continue
          </MDTypography>
        </MDBox>
        <MDBox mb={4} mt={3}>
          <InputField
            label={"Email ID/Mobile Number"}
            variant={"outlined"}
            placeholder="Enter your Email ID"
            fullWidth
            control={control}
            required
            name={"username"}
            error={errors}
            shrink
          />
        </MDBox>
        <MDBox mb={0.5}>
          <InputField
            label={"Password"}
            variant={"outlined"}
            type={showPassword ? "text" : "password"}
            fullWidth
            control={control}
            required
            name={"password"}
            placeholder="Enter your Password"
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
        <MDBox mb={3} sx={{ display: "flex", flexDirection: "row-reverse" }}>
          <MDTypography
            variant="button"
            sx={{
              color: "#111111",
              textTransform: "capitalize",
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: "4px",
              fontSize: "13px",
            }}
            onClick={() => {
              router.push("/forgot-password");
            }}
          >
            Forgot Password?
          </MDTypography>
        </MDBox>
        <MDButton type="submit" fullWidth variant="contained" color="mainColor">
          Log in
        </MDButton>
        <MDBox mt={1.5} display="flex" justifyContent="center">
          <Link href="/sign-up">
            <MDBox display="flex" className="pointer">
              <MDTypography
                sx={{
                  color: "#727272",
                  fontSize: "13px",
                  fontWeight: "fontWeightMedium",
                }}
              >
                Don&apos;t have an account? &nbsp;
              </MDTypography>
              <MDTypography
                sx={{
                  color: "#111111",
                  fontSize: "13px",
                  fontWeight: "bold",
                }}
              >
                Sign up
              </MDTypography>
            </MDBox>
          </Link>
        </MDBox>
      </Card>
    </MDBox>
  );
};

export default LoginPage;
