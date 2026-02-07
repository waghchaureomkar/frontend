import { Autocomplete, TextField } from "@mui/material";
import React, { useContext } from "react";
import { usePathname } from "next/navigation";
import { DmoManagement } from "@/pageComponents/dmoManagement/CreateMerchantOnboarding";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { MerchantOnboard } from "@/pageComponents/dmo/CompleteKyc";
import { getErrorMsg, nestedUpdateContentProps, showLabelFunc } from "../../lib/constants/dmoConstant";

function Selectfield(ele) {
  const pathname = usePathname();
  const { namekey, props, form } = ele;
  const { previewModal, currentField, setDmoObj, dmoObj, pageType } =
    useContext(
      pathname.includes("complete-kyc") ? MerchantOnboard : DmoManagement
    );

  const onSelectChange = (event, data, reason) => {
    const selectValue = reason == "clear" ? "" : data?.value;

    setDmoObj((pre) => {
      return {
        ...pre,
        [pageType]: nestedUpdateContentProps(
          dmoObj[pageType],
          namekey,
          "value",
          selectValue
        ),
      };
    });
  };

  return (
    <Autocomplete
      fullWidth
      value={{
        label: props?.value,
        value: props?.value,
      }}
      disableClearable={!pathname.includes("complete-kyc")}
      options={props?.options}
      className={`customSelectFieldBorder ${
        currentField?.namekey === namekey &&
        !currentField?.nonCustomizable &&
        !previewModal
          ? "active"
          : ""
      }`}
      getOptionDisabled={(option) => pathname.includes("dmo-management")}
      isOptionEqualToValue={(option, value) => option.value === value.value}
      popupIcon={
        <ArrowDropDownIcon sx={{ pointerEvents: "auto !important" }} />
      }
      disabled={props?.disabled}
      onChange={(event, data, reason) => {
        onSelectChange(event, data, reason);
      }}
      // onBlur={(event, data, reason) => {
      //   onSelectChange(event, data, reason);
      // }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={showLabelFunc(props?.label, props?.required)}
          variant={"outlined"}
          name={namekey}
          InputLabelProps={{ shrink: true }}
          placeholder={
            props?.placeholder == ""
              ? "Enter your placeholder"
              : props?.placeholder
          }
          helperText={
            form?.errorMessage && (
              <span style={{ color: "red" }}>{form?.errorMessage}</span>
            )
          }
        />
      )}
      renderOption={(prop, option) => <li {...prop}>{option.label}</li>}
    />
  );
}

export default Selectfield;
