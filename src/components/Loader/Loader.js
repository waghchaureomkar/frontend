import React from "react";
import { CircularProgress } from "@mui/material";
import MDBox from "@/components/MDBox";
//import { loaderStyle } from "../../styles/loaderStyles";
import MDTypography from "../MDTypography";

const Loader = ({ open }) => {
  return (
    <MDBox className="loaderSec" sx={{ display: open ? "flex" : "none" }}>
      <MDBox sx={{ textAlign: "center" }}>
        <MDBox mb={4}>
          <MDTypography variant="span" color="light" fontSize="20px">
            Your request is initiated, please wait...
          </MDTypography>
        </MDBox>
        <CircularProgress color="white" />
      </MDBox>
    </MDBox>
  );
};

export default Loader;
