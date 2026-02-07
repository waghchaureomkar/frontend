export const item = (
  theme,
  colors,
  active,
  pathname,
  activePathname,
  index
) => {
  const { functions, borders } = theme;
  const { pxToRem, rgba } = functions;
  const { white, mainColor, error } = colors;
  const { borderRadius } = borders;

  return {
    display: "flex",
    alignItems: "center",
    width: "100%",
    padding: `${pxToRem(11)} ${pxToRem(12)}`,
    borderRadius: borderRadius.md,
    // cursor: activePathname !== null ? "pointer" : "default",
    cursor: "pointer",
    userSelect: "none",
    whiteSpace: "nowrap",
    justifyContent: "center",
    //backgroundColor: activePathname !== null && active === index || pathname === activePathname ? `color-mix(in srgb, ${mainColor.main},#fff 30%)` : "none",
    //backgroundColor: active === index ? rgba(white.main, 0.2) : "none",
    backgroundColor: activePathname !== null && active === index || pathname === activePathname ? error.main : "none",

    "&:hover, &:focus": {
      //backgroundColor: activePathname == null ? "none" : `color-mix(in srgb, ${mainColor.main},#fff 30%)`,
      //backgroundColor: rgba(white.main, 0.2),
      backgroundColor: activePathname == null ? "none" : error.main,
    },
  };
};

export const itemIcon = (theme, colors, active) => {
  const { functions, transitions, borders } = theme;
  const { pxToRem } = functions;
  const { white } = colors;
  const { borderRadius } = borders;

  return {
    minWidth: pxToRem(32),
    minHeight: pxToRem(32),
    color: colors.white.main,
    borderRadius: borderRadius.md,
    display: "grid",
    placeItems: "center",
    transition: transitions.create("margin", {
      easing: transitions.easing.easeInOut,
      duration: transitions.duration.standard,
    }),

    "& svg, svg g": {
      color: white.main,
    },
  };
};

export const collapseText = (theme, colors, active) => {
  const { typography } = theme;
  const { size } = typography;
  const { white } = colors;

  return {
    "& span": {
      fontSize: size.sm,
      color: white.main,
      marginLeft: "8px",
    },
  };
};

export const collapseItem = (theme, colors, active, index) => {
  const { functions, borders } = theme;
  const { pxToRem, rgba } = functions;
  const { white, mainColor, error } = colors;
  const { borderRadius } = borders;

  return {
    display: "flex",
    alignItems: "center",
    width: "100%",
    padding: `${pxToRem(12)}`,
    paddingLeft: "30px !important",
    borderRadius: borderRadius.md,
    cursor: "pointer",
    userSelect: "none",
    whiteSpace: "nowrap",
    backgroundColor: active === index ? `color-mix(in srgb, ${mainColor.main},#fff 30%)` : "none",
    //backgroundColor: active === index ? error.main : "none",

    "&:hover, &:focus": {
      backgroundColor: `color-mix(in srgb, ${mainColor.main},#fff 10%)`,
      //backgroundColor: rgba(white.main, 0.1),
      //backgroundColor: error.main,
    },
  };
};

export const listStyle = () => {
  return {
    overflowX: "hidden",
    overflowY: "auto",
    padding: "10px 15px",
    scrollbarWidth: "thin",
    "&::-webkit-scrollbar": {
      width: "0.3em",
      borderRadius: "4px",
    },
    "&::-webkit-scrollbar-track": {
      background: "none",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#888",
      cursor: "pointer",
      borderRadius: "4px",
    },
  };
};
