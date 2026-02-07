"use client";
import { useState } from "react";
import Icon from "@mui/material/Icon";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MDBox from "@/components/MDBox";
import MDTypography from "@/components/MDTypography";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const TableActionCell = ({ options }) => {
  const ITEM_HEIGHT = 45;

  let option = options();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <MDBox display="flex" alignItems="center">
      <MDTypography color="secondary" onClick={handleClick}>
        <MoreVertIcon
          fontSize="default"
          color="info"
          sx={{
            borderColor: "info",
          }}
          className="tableActionCell"
        />
      </MDTypography>

      <Menu
        id="long-menu"
        MenuListProps={{
          "aria-labelledby": "long-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          style: {
            maxHeight: ITEM_HEIGHT * 4.5,
          },
        }}
      >
        {option?.map((opt, index) => (
          <MenuItem
            key={index}
            onClick={() => {
              opt?.click();
              handleClose();
            }}
          >
            {opt?.label}
          </MenuItem>
        ))}
      </Menu>
    </MDBox>
  );
};

export default TableActionCell;
