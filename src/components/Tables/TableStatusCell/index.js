// import PropTypes from "prop-types";
// import Icon from "@mui/material/Icon";
import { alpha } from "@mui/material";
import MDBox from "@/components/MDBox";
import MDButton from "@/components/MDButton";
import MDTypography from "@/components/MDTypography";
import colors from "@/assets/theme/base/colors";
import { borderRadius } from "@mui/system";
const TableStatusCell = ({ color, status }) => {
  const shadowColor = colors.lightBackgroundMap[color] || colors.lightBackgroundMap.primary;
  return (
    <MDBox
      display="flex"
      alignItems="center"
      sx={{ border: `1px solid ${color}` }}
    >
      <MDButton
        sx={{
          backgroundColor: shadowColor, borderRadius: "5px",
          "&:hover": {
            backgroundColor: shadowColor,
          },
        }}
        disableRipple
        variant="outlined"
        color={color}
        circular
        className="tableStatusCell"
      >
        <MDTypography
          variant="caption"
          fontWeight="medium"
          color={color}
          sx={{ lineHeight: 0, cursor: "default" }}
        >
          {status}
        </MDTypography>
      </MDButton>
    </MDBox>
  );
};

export default TableStatusCell;
