import theme from "@/assets/theme";
import Drawer from "@mui/material/Drawer";
import { styled } from "@mui/material/styles";

export default styled(Drawer)(({ minisidenav }) => {
  const { palette, boxShadows, transitions, functions } = theme;
  const sidebarWidth = 250;
  const { mainColor } = palette;
  const { xxl } = boxShadows;
  const { pxToRem } = functions;

  let backgroundValue = mainColor.main;

  const drawerOpenStyles = () => ({
    background: backgroundValue,
    width: sidebarWidth,
    transition: transitions.create(["width", "background-color"], {
      easing: transitions.easing.sharp,
      duration: transitions.duration.shorter,
    }),
  });

  const drawerCloseStyles = () => ({
    background: backgroundValue,
    width: pxToRem(96),
    transition: transitions.create(["width", "background-color"], {
      easing: transitions.easing.sharp,
      duration: transitions.duration.shorter,
    }),
  });

  return {
    "& .MuiDrawer-paper": {
      boxShadow: xxl,
      borderRadius: "7px",
      border: "none",
      overflowY: "unset",
      ...(minisidenav ? drawerCloseStyles() : drawerOpenStyles()),
    },
  };
});
