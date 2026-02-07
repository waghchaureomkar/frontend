import React from "react";
import MDTypography from "../MDTypography";

const Heading = (ele) => {
  // const {namekey,type,props,form} = ele;
  const { props } = ele;

  return (
    <MDTypography
      variant={props?.variant}
      fontWeight={props?.variant == "p" ? 'normal' : props?.fontWeight}
      color={props?.color}
    // fontSize={props?.fontSize}
    >
      {props?.label}
    </MDTypography>
  );
};

export default Heading;
