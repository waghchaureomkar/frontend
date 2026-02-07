
'use client'
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import { usePathname } from 'next/navigation';
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import BreadCrumbs from "@/components/BreadCrumb/BreadCrumbs";
import {
  navAfterDiv,
  navSec,
  navbarContainer,
  navbarRow,
} from "./navbarStyles";
import MDBox from "@/components/MDBox";

const Navbar = ({ routes, theme, isMini, isMobile, setDrawerOpen }) => {

  const route = usePathname().split("/").slice(1);
  const drawerOpen = useSelector((state)=> state.config.drawerOpen)
  const [navbarType, setNavbarType] = useState("fixed");


  const handleScroll = () => {
    const position = window.pageYOffset;

    if (position > 20) {
      setNavbarType("absolute");
    } else if (position < 20) {
      setNavbarType("fixed");
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <MDBox sx={navAfterDiv}></MDBox>
      <AppBar
        position={"sticky"}
        color="inherit"
        sx={navSec(theme, navbarType)}
      >
        {isMobile &&  <MenuOpenIcon fontSize="medium" sx={{ transform: "rotateY(180deg)"}} onClick={() => { setDrawerOpen(!drawerOpen) }} /> }
        <Toolbar sx={navbarContainer(theme)}>
          <MDBox
            color="inherit"
            mb={{ xs: 1, md: 0 }}
            sx={navbarRow(theme, isMini)}
          >
            <BreadCrumbs
              icon="home"
              title={route[route.length - 1]}
              route={route}
              light={false}
            />
          </MDBox>

          {/* <MDBox
            sx={{
              position: "relative",
              marginTop: navbarType !== "fixed" ? "unset" : "-14px",
            }}
          >
            <IconButton
              id="basic-button"
              aria-controls={open ? "basic-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
              onClick={handleClick}
              sx={{ padding: "0 !important" }}
            >
              <AccountCircleIcon sx={{ transform: "scale(1.2)" }} />
            </IconButton>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{
                "aria-labelledby": "basic-button",
              }}
              slotProps={{
                paper: { sx: { minWidth: 100, padding: "8px !important" } },
              }}
            >
              <MenuItem
                onClick={()=>{logout()}}
                sx={{ minWidth: "unset !important" }}
              >
                Logout
              </MenuItem>
            </Menu>
          </MDBox> */}
        </Toolbar>
      </AppBar>
    </>
  );
};

Navbar.defaultProps = {
  absolute: false,
  light: false,
  isMini: false,
};

Navbar.propTypes = {
  absolute: PropTypes.bool,
  light: PropTypes.bool,
  isMini: PropTypes.bool,
};

export default Navbar;
