'use client';
import React from "react";
import { Controller } from "react-hook-form";
import { TextField, Autocomplete } from "@mui/material";
import MDBox from "@/components/MDBox";

const SelectField = ({
  control,
  name,
  label,
  variant,
  error,
  fullWidth,
  disabled,
  placeholder,
  dropdownOptions,
  onSelectChange,
  mutltiple,
  required,
  ...rest
}) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value } }) => (
        <>
          <Autocomplete
            {...rest}
            mutltiple={mutltiple}
            fullWidth={fullWidth}
            options={dropdownOptions}
            disabled={disabled}
            value={value || ""}
            defaultValue={value}
            onChange={(event, item) => {
              onChange(item);
              onSelectChange && onSelectChange(item);
            }}
            sx={{
              "& input": {
                padding:
                  variant == "outlined" ? "1.5px 4px 4px 6px !important" : "",
              },
            }}
            onBlur={onBlur}
            renderInput={(params) => (
              <TextField
                {...params}
                label={
                  <>
                    {" "}
                    {label}{" "}
                    {required && <span style={{ color: "red" }}>*</span>}
                  </>
                }
                variant={variant}
                name={name}
                InputLabelProps={{ shrink: true }}
                placeholder={placeholder}
                onChange={onChange}
              />
            )}
          />
          <MDBox className="error-text" >
            {error[name]?.message}
          </MDBox>
        </>
      )}
    />
  );
};

export default SelectField;
