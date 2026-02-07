/**
 * Routes Configuration
 */

export const routes = {
  home: "/",
  login: "/login",
  signup: "/signup",
  dashboard: "/dashboard",
  profile: "/profile",
};

export const publicRoutes = [
  routes.home,
  routes.login,
  routes.signup,
];

export const privateRoutes = [
  routes.dashboard,
  routes.profile,
];
