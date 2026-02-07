import React from "react";
import MDBox from "@/components/MDBox";
import Checkbox from "@mui/material/Checkbox";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
//import { dmoStyle } from "../../styles/dmoStyles";

const CheckBoxGroup = ({
  checkBtnKeys,
  setCheckBtnValue,
  onChange,
  ...rest
}) => {
  const handleCheckBoxes = (key, e) => {
    const { checked } = e.target;
    setCheckBtnValue({ ...checkBtnKeys, [key]: checked });
  };

  return (
    <MDBox>
      <FormGroup aria-label="position" className="checkBoxGroupSec">
        {Object.entries(checkBtnKeys).map(([key, value], i) => {
          return (
            <FormControlLabel
              {...rest}
              value={key}
              key={i}
              checked={value}
              control={<Checkbox />}
              label={key}
              className="checkBoxGroupLabel"
              labelPlacement="end"
              onChange={(e) => {
                handleCheckBoxes(key, e);
                onChange && onChange(key, e);
              }}
            />
          );
        })}
      </FormGroup>
    </MDBox>
  );
};

export default CheckBoxGroup;
