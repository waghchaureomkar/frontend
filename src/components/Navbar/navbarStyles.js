export const navSec = (theme, navbarType) => {
  const { boxShadows, functions, palette, borders, transitions, breakpoints } = theme;
  const { white, transparent, text } = palette;
  const { navbarBoxShadow } = boxShadows;
  const { rgba, pxToRem } = functions;
  const { borderRadius } = borders;

  return {
    boxShadow: navbarType == "fixed" ? "none" : navbarBoxShadow,
    backdropFilter:
      navbarType == "fixed" ? "none" : `saturate(200%) blur(${pxToRem(30)})`,
    backgroundColor:
      navbarType == "fixed"
        ? `${transparent.main} !important`
        : rgba(white.main, 0.8),
    color: text.main,
    top: navbarType == "fixed" ? 0 : pxToRem(12),
    minHeight: pxToRem(75),
    display: "grid",
    alignItems: "center",
    borderRadius: borderRadius.xl,
    paddingTop: pxToRem(8),
    paddingBottom: pxToRem(8),
    paddingRight: 0,
    paddingLeft: 0,
    top: "17px",

    "& .MuiToolbar-root": {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",

      [breakpoints.up("sm")]: {
        minHeight: "auto",
        padding: `${pxToRem(4)} ${
          navbarType == "absolute" ? pxToRem(16) : "0px"
        }`,
      },
    },
  };
};

export const navbarContainer = (theme) => {
  const { breakpoints } = theme;
  return {
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "space-between",
    pt: 0.5,
    pb: 0.5,

    [breakpoints.up("md")]: {
      flexDirection: "row",
      alignItems: "center",
      paddingTop: "0",
      paddingBottom: "0",
    },
  };
};

export const navbarRow = (theme, isMini) => {
  const { breakpoints } = theme;
  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",

    [breakpoints.up("md")]: {
      justifyContent: isMini == false ? "space-between" : "stretch",
      width: isMini == false ? "100%" : "max-content",
    },

    [breakpoints.up("xl")]: {
      justifyContent: "stretch !important",
      width: "max-content !important",
    },
  };
};

export const navAfterDiv = {
  position: "fixed",
  height:"26px",
  backgroundColor: "#f0f2f5",
  top: "0px",
  left: "0px",
  right: "0px",
  zIndex:"1000"
};
