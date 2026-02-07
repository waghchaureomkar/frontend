"use client";
import React from "react";
import { Controller } from "react-hook-form";
import { InputAdornment, TextField } from "@mui/material";
import MDBox from "@/components/MDBox";
import { handleKeyDownMobile } from "@/utils/commonFuntions";

const InputField = ({
  control,
  name,
  shrink,
  label,
  variant,
  error,
  maxLength,
  endIcon,
  startIcon,
  onInputChange,
  readOnly,
  fullWidth,
  disabled,
  inputStyles,
  required,
  noError,
  errorMsg,
  type,
  ...rest
}) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value } }) => (
        <>
          <TextField
            {...rest}
            type={type==="mobile"?"number":type}
            label={
              label ? (
                <>
                  {" "}
                  {label} {required && <span style={{ color: "red" }}>*</span>}
                </>
              ) : null
            }
            variant={variant}
            value={value || ""}
            fullWidth={fullWidth}
            InputLabelProps={{ shrink }}
            sx={{ ...inputStyles }}
            disabled={disabled}
            name={name}
            onChange={(event) => {
              onChange(event.target.value);
              onInputChange && onInputChange(event.target.value);
            }}
            onBlur={onBlur}
            onKeyDown={(e)=>{
              type =="mobile" && handleKeyDownMobile(e);
            }}
            inputProps={{ maxLength: maxLength, }}
            InputProps={{
              readOnly: readOnly,
              ...(startIcon && {
                startAdornment: (
                  <InputAdornment position="start">{startIcon}</InputAdornment>
                ),
              }),
              ...(endIcon && {
                endAdornment: (
                  <InputAdornment position="end">{endIcon}</InputAdornment>
                ),
              }),
            }}
          />

          {noError ? null : (
            <MDBox className="error-text" >
              {errorMsg ? errorMsg : error[name]?.message}
            </MDBox>
          )}
        </>
      )}
    />
  );
};

export default InputField;
