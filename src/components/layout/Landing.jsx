import colors from "@/assets/theme/base/colors";
import MDBox from "@/components/MDBox";
import MDTypography from "@/components/MDTypography";
import Image from "next/image";
import tourasLogo from "@/assets/images/touras_white_logo.svg";

/**
 * Author: Omkar Waghchaure
 */

function Landing() {
  const { mainColor } = colors;

  return (
    <MDBox className="leftSection" sx={{ background: mainColor.main }}>
      <MDBox className="gradientStyle" sx={{ padding: "0px 70px 0px 0px !important" }}>
        <MDBox >
          <Image alt="image" src={tourasLogo} height={45} width={130} />
        </MDBox>
        <MDTypography
          className="landingHead"
          mt="20px"
        >
          Why Choose APIX ?
        </MDTypography>

        <MDBox component="ul" ml={2} mt={2}>

          <MDBox component="li" mt="10px" mb={0.4} className="listItem">
            <MDTypography
              className="landingSubHead"
              
            >
              Integrate APIs Easily
            </MDTypography>
            <MDTypography
              className="landingText"
              mt="5px"
            >
              Tested REST APIs with clear documentation for easy integration.
            </MDTypography>
          </MDBox>

          <MDBox component="li" mt="10px" mb={0.4} className="listItem">
            <MDTypography
              className="landingSubHead"
              
            >
              Bank Switch Made Easy
            </MDTypography>
            <MDTypography
              className="landingText"
              mt="5px"
            >
              Our multi-vendor partnerships provide backup in case of transaction issues with any bank.
            </MDTypography>
          </MDBox>

          <MDBox component="li" mt="10px" mb={0.4} className="listItem">
            <MDTypography
              className="landingSubHead"
              
            >
              Partner Support System
            </MDTypography>
            <MDTypography
              className="landingText"
              mt="5px"
            >
              Partner support desk here to assist you or your business!
            </MDTypography>
          </MDBox>

          <MDBox component="li" mb={0.4} mt="10px" className="listItem">
            <MDTypography
              className="landingSubHead"
              
            >
              Uniform Verification
            </MDTypography>
            <MDTypography
              className="landingText"
              mt="5px"
            >
              Verify bank account numbers and holder names to avoid errors when sending money.
            </MDTypography>
          </MDBox>

        </MDBox>

      </MDBox>
    </MDBox>
  )
}

export default Landing