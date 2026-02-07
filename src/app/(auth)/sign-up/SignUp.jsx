"use client";
import InputField from "@/components/InputField/InputField";
import MDBox from "@/components/MDBox";
import MDButton from "@/components/MDButton";
import MDTypography from "@/components/MDTypography";
import SelectField from "@/components/SelectField/SelectField";
import { signUpSchema } from "@/lib/validation/loginSchema";
import { commonApiFunction } from "@/services/commonApiFunction";
import { capitalizeWordsFormat } from "@/utils/commonFuntions";
import { yupResolver } from "@hookform/resolvers/yup";
import { Card } from "@mui/material";
import Link from "next/link";
import { useForm } from "react-hook-form";

/**
 * Author: Omkar Waghchaure
 */

const SignUp = ({ setPageType, setData, data }) => {
  // states--- Omkar Waghchaure ----------------------------------------------->>>

  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signUpSchema),
    mode: "all",
    defaultValues: { email: data?.email },
  });

  // api calling --------------------------------------------------------------->>>
  const onsubmit = async (values) => {
    try {
      const request = {
        key: "aurtehq",
        payload: { ...values, requestId: data?.requestId },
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
            Create Account
          </MDTypography>
        </MDBox>
        <MDBox mb={1} mt={3}>
          <InputField
            label={"Business Email"}
            variant={"outlined"}
            placeholder="Enter your Email ID"
            fullWidth
            control={control}
            required
            name={"email"}
            disabled
            error={errors}
            shrink
          />
        </MDBox>
        <MDBox mb={1} mt={1}>
          <InputField
            label={"Full Name"}
            variant={"outlined"}
            placeholder="Enter Full Name"
            fullWidth
            control={control}
            required
            name={"fullName"}
            onInputChange={(val) => {
              setValue("fullName", capitalizeWordsFormat(val));
            }}
            error={errors}
            shrink
          />
        </MDBox>
        <MDBox mb={1} mt={1}>
          <InputField
            label={"Mobile Number"}
            variant={"outlined"}
            type="mobile"
            placeholder="Enter Mobile Number"
            fullWidth
            control={control}
            required
            name={"mobileNum"}
            error={errors}
            shrink
          />
        </MDBox>
        <MDBox mb={1} mt={1}>
          <InputField
            label={"Company Name"}
            variant={"outlined"}
            placeholder="Enter Company Name"
            fullWidth
            control={control}
            required
            name={"companyName"}
            error={errors}
            shrink
          />
        </MDBox>
        <MDBox mb={1} mt={1}>
          <InputField
            label={"Company URL"}
            variant={"outlined"}
            placeholder="Enter Company URL"
            fullWidth
            control={control}
            required
            name={"companyUrl"}
            error={errors}
            shrink
          />
        </MDBox>
        <MDBox mb={2} mt={1}>
          <SelectField
            dropdownOptions={[
              "Proprietorship",
              "Individual",
              "Partnership",
              "Pvt.Ltd/Public",
              "LLP",
            ]}
            label={"Business Category"}
            placeholder="Select Business Category"
            variant={"outlined"}
            fullWidth
            required
            control={control}
            name={"businessCategory"}
            error={errors}
            disableClearable
            onSelectChange={(val) => {
              setValue("businessCategory", val);
            }}
          />
        </MDBox>
        <MDButton type="submit" fullWidth variant="contained" color="mainColor">
          Sign Up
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
                Already have an account? &nbsp;
              </MDTypography>
              <MDTypography
                sx={{
                  color: "#111111",
                  fontSize: "13px",
                  fontWeight: "bold",
                }}
              >
                Login
              </MDTypography>
            </MDBox>
          </Link>
        </MDBox>
      </Card>
    </MDBox>
  );
};

export default SignUp;
