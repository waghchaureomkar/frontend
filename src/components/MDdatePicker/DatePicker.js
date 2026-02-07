'use client';
import React, { useState, useRef } from "react";
import InputField from "../InputField/InputField";
import { Calendar } from "react-date-range";
import "react-date-range/dist/styles.css"; // main css file
import "react-date-range/dist/theme/default.css"; // theme css file
import MDBox from "@/components/MDBox";
//import { customDateStyles } from "./DatePickerStyles";
import { Grow } from "@mui/material";
import { addDays, format } from "date-fns";
import { clickOutside } from "../CustomDuration/clickOutside";

const DatePicker = ({
  control,
  name,
  label,
  variant,
  error,
  maxLength,
  endAdornment,
  startAdornment,
  onChange,
  disabled,
  inputStyles,
  required,
  setValue,
  watch,
}) => {
  const wrapperRef = useRef();
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);

  clickOutside(wrapperRef, () => {
    setOpen(false);
  });


  return (
    <MDBox sx={{ position: "relative" }}>
      <InputField
        label={
          <>
            {" "}
            {label} {required && <span style={{ color: "red" }}>*</span>}
          </>
        }
        variant={variant}
        fullWidth
        control={control}
        name={name}
        error={error}
        maxLength={maxLength}
        disabled={disabled}
        readOnly={true}
        shrink
        onClick={() => {
          setOpen(true);
        }}
      />

      <Grow in={open} {...(open ? { timeout: 150 } : {})}>
        <MDBox ref={wrapperRef} className="customDateBox">
          <Calendar
            date={date}
            showDateDisplay={false}
            onChange={(item) => {              
              setDate(item);
              setValue(name, format(item, "dd/MM/yyyy"));
              setOpen(false);
              onChange && onChange(format(item, "dd/MM/yyyy"));
            }}
          />
        </MDBox>
      </Grow>
    </MDBox>
  );
};

export default DatePicker;
