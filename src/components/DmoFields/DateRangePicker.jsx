import React, { useContext, useRef, useState } from "react";
import MDBox from "../MDBox";
import { Grid, Grow, InputAdornment } from "@mui/material";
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

const DateRangePicker = (ele) => {
  const pathname = usePathname();
  const { setDmoObj, dmoObj, pageType } = useContext(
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
  const dateList = ["startDate", "endDate"];
  const [startDate, setStartDate] = useState(
    isDefaultDateSelected ? setDefaultMonth() : new Date()
  );
  const [endDate, setEndDate] = useState(
    isDefaultDateSelected ? setDefaultMonth() : new Date()
  );
  const [isDaySelected1, setIsDaySelected1] = useState(false);
  const [isDaySelected2, setIsDaySelected2] = useState(false);
  const [open, setOpen] = useState({
    start_date: false,
    end_date: false,
  });

  const datesSelected = {
    startDate: !isDaySelected1,
    endDate: !isDaySelected2,
  };

  clickOutside(wrapperRef, () => {
    setOpen({ ...open, start_date: false, end_date: false });
  });

  const validationFieldFunc = (value, type) => {

    const dateValue = {};
    
    if (type == "startDate") {
      setStartDate(value);
      setIsDaySelected1(true);
      dateValue["startDate"] = format(value, "dd/MM/yyyy");
    } else {
      setEndDate(value);
      setIsDaySelected2(true);
      dateValue["endDate"] = format(value, "dd/MM/yyyy");
    }
    
    setOpen({ ...open, start_date: false, end_date: false });
    setDmoObj((pre) => {
      return {
        ...pre,
        [pageType]: nestedUpdateContentProps(
          dmoObj[pageType],
          namekey,
          "value",
          dateValue
        ),
      };
    });
  };

  const showCalendar = (ele) => {
    if (pathname.includes("complete-kyc")) {
      if (ele == "startDate") {
        setOpen({ ...open, start_date: true, end_date: false });
      } else {
        setOpen({ ...open, start_date: false, end_date: true });
      }
    }
  };

  return (
    <MDBox ref={wrapperRef} className='date-range-picker'>
      <Grid container spacing={2}>
        {dateList.map((ele, index) => {
          return (
            <Grid key={index} size={{lg:6, md:6, sm:6, xs:12}} position={"relative"}>
              <MDInput
                label={showLabelFunc(
                  ele == "startDate"
                    ? props?.start_date_label
                    : props?.end_date_label,
                  props?.required
                )}
                variant={"outlined"}
                fullWidth
                {...ele?.styleProps}
                placeholder={"DD/MM/YYYY"}
                sx={{
                  pointerEvents: "inherit",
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
                value={props?.value[ele]}
                InputLabelProps={{ shrink: true }}
                helperText={
                  form?.errorMessage[ele] && (
                    <span style={{ color: "red" }}>{form?.errorMessage?.[ele]}</span>
                  )
                }
                onClick={() => showCalendar(ele)}
              />
              {pathname.includes("complete-kyc") && (ele == "startDate" ? open.start_date : open.end_date) && (
                <Grow
                  in={ele == "startDate" ? open.start_date : open.end_date}
                  {...(ele == "startDate"
                    ? open.start_date
                    : open.end_date
                    ? { timeout: 150 }
                    : {})}
                >
                  <MDBox className="customDateBox start-calendar">
                    <Calendar
                      date={ele == "startDate" ? startDate : endDate}
                      className={
                        isDefaultDateSelected && datesSelected[ele]
                          ? "calendar-default-selected"
                          : ""
                      }
                      showDateDisplay={false}
                      {...(isDefaultDateSelected
                        ? {
                            ...(dateSelection?.disableDateType ==
                            "disableFutureDates"
                              ? { maxDate: setDefaultMonth() }
                              : { minDate: setDefaultMonth() }),
                          }
                        : {})}
                      onChange={(item) => {
                        validationFieldFunc(item, ele);
                      }}
                    />
                  </MDBox>
                </Grow>
              )}
            </Grid>
          );
        })}
      </Grid>
    </MDBox>
  );
};

export default DateRangePicker;
