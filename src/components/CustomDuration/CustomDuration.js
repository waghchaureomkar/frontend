"use client";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ClearIcon from "@mui/icons-material/Clear";
import FormControl from "@mui/material/FormControl";
import Grow from "@mui/material/Grow";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import { useEffect, useRef, useState } from "react";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css"; // main css file
import "react-date-range/dist/theme/default.css"; // theme css file
import MDBox from "@/components/MDBox";
import { clickOutside } from "./clickOutside";
import { format } from "date-fns";
import {
  formatDate,
  getLast7Days,
  getLastMonth,
  getToday,
  getYesterday,
} from "@/utils/dateFormats";

formatDate;

function CustomDuration({
  onDateChange,
  duration,
  setDuration,
  setDates,
  selectedDuration,
  setSelectedDuration,
  tabChange,
  ...rest
}) {
  const menuArr = [
    {
      label: "All",
      value: "All",
    },
    {
      label: "Today",
      value: "Today",
    },
    {
      label: "Yesterday",
      value: "Yesterday",
    },
    {
      label: "Last 7 Days",
      value: "Last 7 Days",
    },
    {
      label: "Month",
      value: "Month",
    },
    {
      label: "Custom",
      value: "Select Custom Date",
    },
  ];
  useEffect(() => {
    // Close the dropdown when the tab changes
    setOpen(false);
    setCustomDate(false);
  }, [tabChange]);

  useEffect(() => {
    if (duration === "All") {
      setDuration("All");
      setDates({ from_date: "", to_date: "" });
    }
    if (selectedDuration === "All") {
      setSelectedDuration("All");
    }
  }, [duration]);

  const wrapperRef = useRef();
  const [state, setState] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [open, setOpen] = useState(false);
  const [customDate, setCustomDate] = useState(false);

  const clearBtnFunc = () => {
    setCustomDate(false);
    setOpen(true);
    setDuration("All");
    setSelectedDuration("All");
    setDates({ from_date: "", to_date: "" });
    setState([
      {
        startDate: new Date(),
        endDate: new Date(),
        key: "selection",
      },
    ]);
  };

  const dateRangeChange = (ranges) => {
    const { selection } = ranges;
    setState([selection]);
    setDuration(
      `${ranges.selection.startDate
        .toDateString()
        .slice(3, 16)}  - ${ranges.selection.endDate
        .toDateString()
        .slice(3, 16)}`
    );
    setDates({
      from_date: format(ranges.selection.startDate, "yyyy-MM-dd"),
      to_date: format(ranges.selection.endDate, "yyyy-MM-dd"),
    });
  };

  const menuSelect = (ele) => {
    let dates = getDurationValues(ele.value);
    setDates(dates);
    setDuration(ele.value);
    setSelectedDuration(ele.label);
    setOpen(false);

    if (ele.label == "Custom") {
      setCustomDate(true);
    } else {
      setCustomDate(false);
    }
  };

  const openDropdown = () => {
    if (
      duration == "All" ||
      duration == "Month" ||
      duration == "Yesterday" ||
      duration == ""
    ) {
      setOpen(true);
    }
  };

  clickOutside(wrapperRef, () => {
    setOpen(false);

    if (duration == " ") {
      setDuration("All");
      setSelectedDuration("All");
      setDates({ from_date: "", to_date: "" });
    }
  });

  const getDurationValues = (value) => {
    switch (value) {
      case "Yesterday":
        return {
          from_date: getYesterday(),
          to_date: getYesterday(),
        };
      case "Today":
        return {
          from_date: getToday(),
          to_date: getToday(),
        };

      case "Last 7 Days":
        return {
          from_date: getLast7Days(),
          to_date: formatDate(new Date()),
        };

      case "Month":
        return {
          from_date: getLastMonth(),
          to_date: formatDate(new Date()),
        };
      case "Recent":
      default:
        return {
          from_date: "",
          to_date: "",
        };
    }
  };

  return (
    <MDBox className="relative" ref={wrapperRef}>
      <FormControl fullWidth className="relative">
        <TextField
          label="Duration"
          variant="outlined"
          autoComplete="off"
          fullWidth
          value={duration}
          className="customTextfield"
          onClick={openDropdown}
          InputProps={{
            readOnly: true,
            endAdornment: (
              <InputAdornment position="end" sx={{ minWidth: "10px" }}>
                {duration == "All" ||
                duration == "Month" ||
                duration == "Yesterday" ||
                duration == "" ? (
                  <ArrowDropDownIcon className="arrowIcon" />
                ) : (
                  <IconButton
                    size="small"
                    //disableRipple
                    onClick={clearBtnFunc}
                    sx={{ marginRight: "-5px", width: "25px" }}>
                    <ClearIcon className="cancelIcon" />
                  </IconButton>
                )}
              </InputAdornment>
            ),
          }}
        />

        <Grow in={customDate} {...(open ? { timeout: 150 } : {})}>
          <MDBox className="customRangeBox">
            <DateRange
              ranges={state}
              {...rest}
              maxDate={new Date()}
              onChange={dateRangeChange}
              onRangeFocusChange={(DateRange) => {
                if (JSON.stringify(DateRange) == JSON.stringify([0, 0])) {
                  setTimeout(() => {
                    setCustomDate(false);
                  }, 1000);
                }
              }}
            />
          </MDBox>
        </Grow>

        <Grow in={open} {...(open ? { timeout: 150 } : {})}>
          <MDBox className="customDropdownBox">
            {menuArr.map((ele, i) => {
              return (
                <MenuItem
                  key={i}
                  selected={duration == ele.label ? true : false}
                  value={ele.value}
                  onClick={() => menuSelect(ele)}
                  sx={{ minWidth: "auto" }}>
                  {ele.label}
                </MenuItem>
              );
            })}
          </MDBox>
        </Grow>
      </FormControl>
    </MDBox>
  );
}

export default CustomDuration;
