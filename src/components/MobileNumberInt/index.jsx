import React, { useState, useMemo, useRef } from "react";
import "react-international-phone/style.css";
import { PhoneNumberUtil } from "google-libphonenumber";
import { Autocomplete, InputAdornment, TextField, Typography, createFilterOptions } from '@mui/material';
import {
  defaultCountries,
  FlagImage,
  parseCountry,
  usePhoneInput,
} from "react-international-phone";
import { extractLocalNumber } from "../../utils/comFunctions";

const phoneUtil = PhoneNumberUtil?.getInstance();

const isPhoneValid = (phone, region) => {
  try {
    return phoneUtil.isValidNumberForRegion(
      phoneUtil.parseAndKeepRawInput(phone),
      region
    );
  } catch {
    return true;
  }
};

const filterOptions = createFilterOptions({
  matchFrom: "any",
  stringify: (option) => `${option.name} +${option.dialCode}`,
});

function MobileNumberInt({ label, required, placeholder, onChange: onChangeHandler, error }) {

  // States Variables ------Omkar Waghchaure ==============================>>>

  const [errorMsg, setErrorMsg] = useState("");
  const previousValue = useRef("");
  const countryOptions = useMemo(() => defaultCountries.map((c) => parseCountry(c)), []);
  const { inputValue, handlePhoneValueChange, inputRef, country, setCountry } =
    usePhoneInput({
      value: "",
      defaultCountry: "in",
      countries: defaultCountries,
      // forceDialCode: true,
      disableDialCodeAndPrefix: true,
      onChange: (data) => {
        const isValid = isPhoneValid(data.phone, data.country.iso2.toUpperCase());
        const localNumber = extractLocalNumber(data.phone, data?.country?.dialCode);
        if (data?.inputValue !== previousValue?.current) {
          previousValue.current = data.inputValue;
          if (!localNumber && required) {
            setErrorMsg("Mobile Number is required");
          } else {
            setErrorMsg((isValid && data?.inputValue?.length > 5) ? "" : "Please enter valid Mobile Number");
          }
          onChangeHandler({
            mobileNo: data?.phone,
            country: data?.country?.iso2?.toUpperCase(),
            dialCode: data?.country?.dialCode,
            inputValue: data?.inputValue,
            localNumber,
            isValid: (isValid && data?.inputValue?.length > 5) ? true : false,
          })
        }
      },
    });

  // Ui Section -====================================================>>>

  return (
    <TextField
      variant="outlined"
      label={
        <>
          {label}
          {required && <span style={{ color: "red" }}> *</span>}
        </>
      }
      color="primary"
      placeholder={placeholder || "Enter mobile number"}
      value={inputValue}
      onChange={handlePhoneValueChange}
      type="tel"
      inputRef={inputRef}
      helperText={error ?? errorMsg}
      FormHelperTextProps={{
        sx: {
          color: "red !important",
          fontSize: "13px !important",
          marginTop: "2.5px",
          marginLeft:"0px"
        },
      }}
      sx={{ width: "100%" }}
      InputProps={{
        startAdornment: (
          <InputAdornment
            position="start"
            sx={{
              mr: "2px",
              ml: "-8px",
              maxWidth: "100px",
              "& .MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.css-1utn8nf-MuiAutocomplete-root .MuiAutocomplete-inputRoot":
              {
                pr: 0,
              },
            }}
          >
            <Autocomplete
              filterOptions={filterOptions}
              disableClearable
              options={countryOptions}
              getOptionLabel={(option) => `+${option.dialCode}`}
              value={country}
              onChange={(_, newValue) => newValue?.iso2 && setCountry(newValue?.iso2)}
              componentsProps={{
                popper: {
                  sx: {
                    width: "300px !important",
                  },
                },
              }}
              renderOption={(props, option) => (
                <li
                  {...props}
                  key={option.iso2}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "7px",
                  }}
                >
                  <FlagImage iso2={option.iso2} />
                  <Typography sx={{ flex: 1, fontSize: "14px", ml: 1 }}>
                    {option.name}
                  </Typography>
                  <Typography color="gray" sx={{ fontSize: "14px" }}>
                    +{option.dialCode}
                  </Typography>
                </li>
              )}
              renderInput={(params) => (
                <TextField
                  {...params}
                  variant="standard"
                  placeholder="Select country"
                  InputProps={{
                    ...params.InputProps,
                    disableUnderline: true,
                  }}
                  sx={{ width: "80px" }}
                />
              )}
              sx={{
                minWidth: "100%",
                "& .MuiInputBase-root": { padding: "4px" },
              }}
            />
          </InputAdornment>
        ),
      }}
    />
  );
}

export default MobileNumberInt