import Successful from "@/assets/images/Successful.png";
import MDBox from "@/components/MDBox";
import MDButton from "@/components/MDButton";
import MDTypography from "@/components/MDTypography";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { Card } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";

/**
 * Author: Omkar Waghchaure
 */

const PasswordResetSuccess = () => {
  const router = useRouter();

  return (
    <MDBox>
      <Card variant="outlined" sx={{ padding: "50px" }}>
        <MDBox display="flex" justifyContent="center">
          <Image
            alt="Successful"
            src={Successful}
            style={{ width: "100px", height: "auto" }}
          />
        </MDBox>
        <MDBox lineHeight={2} mt={2} display="flex" justifyContent="center">
          <MDTypography
            variant="h5"
            fontWeight="bold"
            color="black"
            fontSize="22px"
          >
            Password Reset!
          </MDTypography>
        </MDBox>
        <MDBox lineHeight={2} mt={2} display="flex" justifyContent="center">
          <MDTypography
            variant="h6"
            color="black"
            fontSize="14px"
            textAlign="center"
          >
            Your password has been reset successfully.
          </MDTypography>
        </MDBox>
        <MDBox lineHeight={2} mt={2} display="flex" justifyContent="center">
          <MDButton
            type="submit"
            variant="contained"
            color="mainColor"
            sx={{ minWidth: "150px" }}
            onClick={() => {
              router.push("/login");
            }}
            endIcon={<KeyboardArrowRightIcon />}
          >
            Back to Login
          </MDButton>
        </MDBox>
      </Card>
    </MDBox>
  );
};

export default PasswordResetSuccess;
