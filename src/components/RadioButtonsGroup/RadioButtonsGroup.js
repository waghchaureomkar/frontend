import * as React from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";

export default function RadioButtonsGroup({
  options,
  selectedValue,
  setSelectedValue,
  onChange
}) {
  const handleChange = (event) => {
    setSelectedValue !== undefined && setSelectedValue(event.target.value);
    onChange !== undefined && onChange(event.target.value);
  };

  return (
    <FormControl>
      <RadioGroup
        row
        value={selectedValue}
        defaultValue={options[0]?.value}
        onChange={handleChange}
      >
        {options?.map((ele, i) => {
          return (
            <FormControlLabel
              key={i}
              value={ele?.value}
              control={<Radio />}
              label={ele?.label}
              sx={{
                "&.MuiFormControlLabel-root": {
                  marginRight: "30px !important",

                  "& .MuiFormControlLabel-label": {
                    fontWeight: "500 !important",
                  },
                },
              }}
            />
          );
        })}
      </RadioGroup>
    </FormControl>
  );
}
