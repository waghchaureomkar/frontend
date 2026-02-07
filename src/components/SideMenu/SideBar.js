"use client";
import React, { useEffect } from "react";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import SideBarRoot from "./SideBarRoot";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import Collapse from "@mui/material/Collapse";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import MDTypography from "../MDTypography";
import MDBox from "../MDBox";
import colors from "../../assets/theme/base/colors";
import Link from "next/link";
import {
  item,
  itemIcon,
  listStyle,
  collapseText,
  collapseItem,
} from "./sideNavitemStyle";
import { setLoggedInUser } from "../../store/slice/user";
import { useDispatch, useSelector } from "react-redux";
import { setLoader } from "../../store/slice/loader";
import { setSnackbarSlice } from "../../store/slice/snackbar";
import { commonApiFunction } from "../../services/commonApiFunction";

const SideBar = ({
  color,
  brand,
  brandName,
  routes,
  light,
  theme,
  sideBarOpen,
  setSidebarOpen,
  setDrawerOpen,
  isMobile,
  ...rest
}) => {
  // state variables-------------------------------------------->>>>
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const drawerOpen = useSelector((state) => state.config.drawerOpen);
  const userDetails = useSelector((state) => state.login.userDetails);
  const { functions, transitions, typography, breakpoints, borders } = theme;
  const { pxToRem, rgba } = functions;
  const { fontWeightMedium, size } = typography;
  const { white } = colors;
  const { borderRadius } = borders;
  const [active, setActive] = useState(null);
  const [subActive, setSubActive] = useState(null);
  const [userName, setUserName] = useState("safexpay");

  // functions-------------------------------------->>>

  const logout = async () => {
    try {
      dispatch(setLoader(true));
      let jwttoken = localStorage.getItem("token");
      const request = { key: "aurtehq", payload: { token: jwttoken } };
      const res = await commonApiFunction(request);
      const { code, description, response } = res.data;

      if (code == 200) {
        dispatch(setLoader(false));
        localStorage.removeItem("token");
        dispatch(setLoggedInUser({ loggedInUser: "" }));
        router.push("/login");
      } else {
        dispatch(setLoader(false));
      }
    } catch (error) {
      dispatch(setLoader(false));
    }
  };

  const handleMiniSidenav = () => {
    !isMobile && setSidebarOpen(!sideBarOpen);
    isMobile && setDrawerOpen(!drawerOpen);
  };

  // UI part ---------------------------------------->>

  const sidenavLogoLabel = {
    ml: 1.6,
    fontWeight: fontWeightMedium,
    wordSpacing: pxToRem(-1),
    opacity: sideBarOpen ? 0 : 1,
    display: sideBarOpen ? "none" : "block",
    transition: transitions.create("opacity", {
      easing: transitions.easing.easeInOut,
      duration: transitions.duration.standard,
    }),
  };
  const renderRoutes = routes(userDetails).map((ele, index) => {
    return (
      <MDBox key={index} sx={{ marginBottom: "3px" }}>
        <ListItem
          key={index}
          component="li"
          sx={{
            cursor:
              ele?.route !== null ? "pointer !important" : "default !important",
          }}
          onClick={() => {
            setSidebarOpen(false);
            setSubActive(null);
            setActive(active === index ? null : index);
            if (ele?.collapse?.length == 0) {
              if (ele?.route !== null) {
                router.push(ele?.route);
                isMobile && setDrawerOpen(!drawerOpen);
              }
            }
          }}
        >
          <MDBox
            display="flex"
            alignItems="center"
            sx={item(theme, colors, active, pathname, ele?.route, index)}
          >
            <ListItemIcon sx={itemIcon(theme, colors, active)}>
              {typeof ele.icon === "string" ? (
                <Icon>{ele.icon}</Icon>
              ) : (
                ele.icon
              )}
            </ListItemIcon>

            {sideBarOpen ? null : (
              <>
                <ListItemText
                  primary={ele.name}
                  sx={collapseText(theme, colors)}
                />

                {ele?.collapse?.length > 0 ? (
                  // <Icon sx={{ color: white.main }}>expand_less</Icon>
                  <KeyboardArrowDownIcon sx={{ color: white.main }} />
                ) : null}
              </>
            )}
          </MDBox>
        </ListItem>

        {ele?.collapse?.length > 0 && !sideBarOpen ? (
          <Collapse in={active === index ? true : false}>
            {ele?.collapse.map((el, i) => {
              return (
                <Link
                  href={`${el.route}`}
                  key={i}
                  sx={{ textDecoration: "none" }}
                >
                  <ListItem
                    component="li"
                    sx={{ margin: "8px 0px" }}
                    onClick={() => {
                      if (el.route === "/login") {
                        logout();
                      }
                    }}
                    // onClick={() => {
                    //   setSubActive(subActive === i ? null : i);
                    // }}
                  >
                    <MDBox
                      display="flex"
                      alignItems="center"
                      sx={collapseItem(theme, colors, subActive, i)}
                    >
                      {" "}
                      <ListItemText
                        primary={el.name}
                        sx={collapseText(theme, colors, subActive)}
                      />
                    </MDBox>
                  </ListItem>
                </Link>
              );
            })}
          </Collapse>
        ) : null}

        {index == 0 ? <Divider light={true} /> : null}
      </MDBox>
    );
  });

  return (
    <SideBarRoot
    {...rest}
      minisidenav={sideBarOpen?"true":undefined}
      variant="permanent"
    >
      <MDBox pt={2} px={3.5} textAlign="center" sx={{ display: "flex" }}>
        <MDBox color={"white"} sx={{ marginTop: "11px" }}>
          <IconButton
            size="small"
            disableRipple
            color="white"
            onClick={handleMiniSidenav}
          >
            {/* <Icon fontSize="medium" >{sideBarOpen ? "menu" : "menu_open"}</Icon> */}
            <MenuOpenIcon
              fontSize="medium"
              sx={{ transform: sideBarOpen ? "rotateY(180deg)" : "unset" }}
            />
          </IconButton>
        </MDBox>

        <MDBox display="flex" alignItems="center" sx={{ overflowX: "hidden" }}>
          <MDBox width={!brandName && "100%"} sx={sidenavLogoLabel}>
            {brand && brand.src ? (
              <MDBox
                component="img"
                src={brand.src}
                alt={brandName}                
                sx={{ marginTop: "15px" }}
              />
            ) : (
              <MDTypography
                component="h6"
                variant="button"
                fontWeight="medium"
                color={textColor}
              >
                {brandName}
              </MDTypography>
            )}
          </MDBox>
        </MDBox>
      </MDBox>
      <Divider light={true} />
      <List sx={listStyle()}>{renderRoutes}</List>
    </SideBarRoot>
  );
};

export default SideBar;
