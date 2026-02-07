"use client";
import React, { useEffect, useMemo } from "react";
import SideBar from "@/components/SideMenu/SideBar";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar/Navbar";
import MDBox from "@/components/MDBox";
import { useState } from "react";
import theme from "@/assets/theme";
import routes from "@/routes";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { Drawer } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setDrawerOpen, setIsMobile } from "@/store/slice/config";
import Loader from "@/components/Loader/Loader";
import SnackBar from "@/components/SnackBar/SnackBar";
import { layoutRoute } from "@/lib/constants/layoutPath";

const LayoutPage = ({ sideBarProps, children }) => {
  // Omkar W--- ----------->>>
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { brandLogo, brandName } = sideBarProps;

  const noLayout = layoutRoute(pathname);
  
  const isMobile = useSelector((state) => state?.config?.isMobile);
  const drawerOpen = useSelector((state) => state.config.drawerOpen);
  const loaderOpen = useSelector((state) => state?.loader?.open);
  const [sideBarOpen, setSidebarOpen] = useState(false);
  const [direction, setDirection] = useState("ltl");
  const [rtlCache, setRtlCache] = useState(null);

  const getLayout = () => {
    return isMobile ? true : noLayout;
  };

  const handleDrawer = (isOpen) => {
    dispatch(setDrawerOpen(isOpen));
  };

  // for screen width ------Omkar W.-------------------->
  useEffect(() => {
    const handleResize = () => {
      dispatch(
        setIsMobile({
          isMobile: window.innerWidth < 768,
          screenWidth: window.innerWidth,
        })
      );
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  // for screen width end-------------------->

  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
    dispatch(setDrawerOpen(false));
  }, [pathname]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Loader open={loaderOpen} />
      <SnackBar />
      <div>
        {getLayout() ? null : (
          <SideBar
            theme={theme}
            sideBarOpen={sideBarOpen}
            setSidebarOpen={setSidebarOpen}
            routes={routes}
            color={"red"}
            brand={brandLogo}
            brandName={brandName}
          />
        )}
        <MDBox
          sx={({ breakpoints, transitions, functions: { pxToRem } }) => ({
            p: pathname.includes('dmo-management/') ? 0 : { xs: 2.2, md: 3, sm: 2.2, lg: 3 },
            paddingBottom: pathname.includes('dmo-management/') ? 0 : "50px !important",
            position: "relative",
            marginLeft: getLayout()
              ? "0px"
              : sideBarOpen
              ? pxToRem(120)
              : pxToRem(274),
            transition: transitions.create(["margin-left", "margin-right"], {
              easing: transitions.easing.easeInOut,
              duration: transitions.duration.standard,
            }),
          })}
        >
          {noLayout ? null : (
            <Navbar
              setDrawerOpen={handleDrawer}
              isMobile={isMobile}
              theme={theme}
              routes={routes}
              isMini={sideBarOpen}
            />
          )}
          {children}
        </MDBox>
        {isMobile && (
          <Drawer
            anchor={"left"}
            open={drawerOpen}
            onClose={() => {
              handleDrawer(false);
            }}
          >
            <SideBar
              isMobile={isMobile}
              theme={theme}
              sideBarOpen={isMobile ? false : sideBarOpen}
              setSidebarOpen={setSidebarOpen}
              routes={routes}
              color={"red"}
              brand={brandLogo}
              brandName={brandName}
              setDrawerOpen={handleDrawer}
            />
          </Drawer>
        )}
      </div>
    </ThemeProvider>
  );
};

export default LayoutPage;
