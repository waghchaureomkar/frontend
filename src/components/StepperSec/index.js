import * as React from "react";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import MDBox from "@/components/MDBox";

export default function StepperSec({ steps = [], activeStep = 0, onChange }) {
  return (
    <MDBox sx={{ width: "100%"  }}>
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label,index) => (
          <Step
            key={label}
            onClick={(e) => {
              onChange && onChange(label,index);
            }}
            >
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </MDBox>
  );
}
