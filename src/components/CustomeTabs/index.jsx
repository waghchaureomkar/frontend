import React, { useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

const CustomeTabs = ({ tabs = [], defaultValue = "", getValue, maxWidth = "Auto", sx = {} }) => {
  const [value, setValue] = useState(defaultValue || tabs[0]?.value);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    if (getValue) getValue(newValue, event); // send selected value to parent
  };

  return (
    <Box {...sx} maxWidth={maxWidth} >
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="generic tabs"
      >
        {tabs.map((tab, index) => (
          <Tab
            key={tab.value}
            value={tab.value}
            label={tab.label}
            wrapped={tab.wrapped || false}
          />
        ))}
      </Tabs>
    </Box>
  );
};

export default CustomeTabs;
