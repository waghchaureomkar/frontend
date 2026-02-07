export const layoutRoute = (pathname) => {
  let routesArr = [
    "/login",
    "/forgot-password",
    "/sign-up",
    "/not-found",
    "/",
    "/reset-password",
  ];
  return routesArr.includes(pathname) || pathname.includes("complete-kyc");
};
