import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const TabsButtons = ({ tabValue, handleSetTabValue, tabsList }) => {
 
  return (
    <Tabs
      value={tabValue}
      orientation={"horizontal"}
      onChange={handleSetTabValue}
      mb={3}
      defaultValue={0}
    >
      {tabsList.map((tab, index) => {
        return <Tab key={index} label={tab} {...a11yProps(index)} />;
      })}
    </Tabs>
  );
};

export default TabsButtons;
