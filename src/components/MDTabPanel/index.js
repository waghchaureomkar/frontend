import * as React from 'react';
import PropTypes from 'prop-types';
import MDBox from '../MDBox';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <MDBox
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <MDBox sx={{ p: 0 }}>
         {children}
        </MDBox>
      )}
    </MDBox>
  );
}

export default TabPanel;

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

