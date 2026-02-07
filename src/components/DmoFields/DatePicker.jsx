import React, { useContext, useRef, useState } from "react";
import MDBox from "../MDBox";
import { Grow, InputAdornment } from "@mui/material";
import MDInput from "../MDInput";
import "react-date-range/dist/styles.css"; // main css file
import "react-date-range/dist/theme/default.css"; // theme css file
import { MerchantOnboard } from "@/pageComponents/dmo/CompleteKyc";
import { DmoManagement } from "@/pageComponents/dmoManagement/CreateMerchantOnboarding";
import { usePathname } from "next/navigation";
import { clickOutside } from "../CustomDuration/clickOutside";
import { dateOptions, getErrorMsg, nestedUpdateContentProps, showLabelFunc } from "../../lib/constants/dmoConstant";
import { Calendar } from "react-date-range";
import { format } from "date-fns";
import DateRangeIcon from "@mui/icons-material/DateRange";

const DatePicker = (ele) => {
  const pathname = usePathname();
  const { setDmoObj, dmoObj, pageType, currentField, previewModal } =
    useContext(
      pathname.includes("complete-kyc") ? MerchantOnboard : DmoManagement
    );

  const { namekey, props, dateSelection, form } = ele;
  const monthIndex = dateOptions.months.findIndex(
    (el) => el.key == dateSelection?.month
  );
  const isDefaultDateSelected =
    dateSelection?.month &&
    dateSelection?.year &&
    dateSelection?.disableDateType !== "none";

  const setDefaultMonth = () => {
    const defaultDate = new Date();
    defaultDate.setFullYear(dateSelection?.year);
    defaultDate.setMonth(monthIndex);
    defaultDate.setDate(
      dateSelection?.disableDateType == "disableFutureDates"
        ? dateOptions.months[monthIndex]?.days
        : 1
    );
    return defaultDate;
  };

  const wrapperRef = useRef();
  const [date, setDate] = useState(
    isDefaultDateSelected ? setDefaultMonth() : new Date()
  );
  const [open, setOpen] = useState(false);
  const [isDaySelected, setIsDaySelected] = useState(false);

  clickOutside(wrapperRef, () => {
    setOpen(false);
  });

  const validationFieldFunc = (value) => {
    setDate(value);
    setOpen(false);
    setIsDaySelected(true);

    setDmoObj((pre) => {
      return {
        ...pre,
        [pageType]: nestedUpdateContentProps(
          dmoObj[pageType],
          namekey,
          "value",
          format(value, "dd/MM/yyyy")
        ),
      };
    });
  };

  return (
    <MDBox sx={{ position: "relative" }}>
      <MDInput
        label={showLabelFunc(props?.label, props?.required)}
        variant={"outlined"}
        fullWidth
        {...ele?.styleProps}
        placeholder={"DD/MM/YYYY"}
        sx={{
          ...(pathname.includes("complete-kyc") && {
            "& input": {
              cursor: "pointer !important",
            },
            "& svg": {
              cursor: "pointer !important",
            },
          }),
        }}
        disabled={props?.disabled}
        InputProps={{
          readOnly: true,
          endAdornment: (
            <InputAdornment position="end">
              <DateRangeIcon sx={{ transform: "scale(1.4)" }} />
            </InputAdornment>
          ),
        }}
        name={namekey}
        value={props?.value}
        className={`customInputFieldBorder ${
          currentField?.namekey === namekey && !previewModal ? "active" : ""
        }`}
        InputLabelProps={{ shrink: true }}
        helperText={
          form?.errorMessage && (
            <span style={{ color: "red" }}>{form?.errorMessage}</span>
          )
        }
        onClick={() => {
          if (pathname.includes("complete-kyc")) {
            setOpen(true);
          }
        }}
      />

      {pathname.includes("complete-kyc") && open && (
        <Grow in={open} {...(open ? { timeout: 150 } : {})}>
          <MDBox ref={wrapperRef} className="customDateBox">
            <Calendar
              date={date}
              className={
                isDefaultDateSelected && !isDaySelected
                  ? "calendar-default-selected"
                  : ""
              }
              showDateDisplay={false}
              {...(isDefaultDateSelected
                ? {
                    ...(dateSelection?.disableDateType == "disableFutureDates"
                      ? { maxDate: setDefaultMonth() }
                      : { minDate: setDefaultMonth() }),
                  }
                : {})}
              onChange={(item) => {
                validationFieldFunc(item);
              }}
            />
          </MDBox>
        </Grow>
      )}
    </MDBox>
  );
};

export default DatePicker;
