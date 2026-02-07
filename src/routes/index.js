import Image from "next/image";
import userAcessManageIcon from "@/assets/images/user-manage-sidebar-img.png";
// import productPricingIcon from "@/assets/images/product-price-sidebar-img.png";
import dmoManagementIcon from "@/assets/images/dmo-management-sidebar-img.png";
import onboardingMisIcon from "@/assets/images/onboard-mis-sidebar-img.png";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import { getActivity } from "./activityMaster";

export const defaultLandingPath = {
   ADMIN:"/admin/merchant-management",
   MERCHANT:"/admin/onboarding-mis"
}

let adminRoutes = [
  {
    type: "collapse",
    name: "Merchant Management",
    key: "merchant-management",
    route: "/admin/merchant-management",
    icon: (
      <Image
        src={userAcessManageIcon.src}
        alt="merchant Management"
        width={23}
        height={22}
      />
    ),
    collapse: [],
  },
];

let merchantRoutes = [
  {
    type: "collapse",
    name: "User Management",
    key: "user-management",
    route: "/admin/user-management",
    icon: (
      <Image
        src={userAcessManageIcon.src}
        alt="User Management"
        width={23}
        height={22}
      />
    ),
    collapse: [],
  },
  {
    type: "collapse",
    name: "Onboarding MIS",
    key: "onboarding-mis",
    route: "/admin/onboarding-mis",
    icon: (
      <Image
        src={onboardingMisIcon.src}
        alt="Onboarding MIS"
        width={24}
        height={23}
      />
    ),
    collapse: [],
  },
  {
    type: "collapse",
    name: "Dmo Management",
    key: "dmo-management",
    route: "/admin/dmo-management",
    icon: (
      <Image
        src={dmoManagementIcon.src}
        alt="Dmo Management"
        width={22}
        height={22}
      />
    ),
    collapse: [],
  },
];

const routes = (userDetails) => {
  console.log("====sidebar",userDetails);
  let arr = getActivity([1,2]);
  let array = [
    {
      type: "collapse",
      name: userDetails?.fullName || "Touras",
      key: "brooklyn-alice",
      route: null,
      icon: <AccountCircleOutlinedIcon sx={{ transform: "scale(1.4)" }} />,
      collapse: [
        {
          name: "Logout",
          key: "logout",
          route: "/login",
        },
      ],
    },
    ...arr,
  ];
  return array;
};

export default routes;
