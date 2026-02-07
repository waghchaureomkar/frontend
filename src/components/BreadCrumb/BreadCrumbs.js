import Link from "next/link";
import PropTypes from "prop-types";
import HomeIcon from '@mui/icons-material/Home';
import { Breadcrumbs as MuiBreadcrumbs } from "@mui/material";
import Icon from "@mui/material/Icon";
import MDBox from "@/components/MDBox";
import MDTypography from "@/components/MDTypography";

const BreadCrumbs = ({ icon, title, route, light }) => {
  return (
    <MDBox mr={{ xs: 0, xl: 8 }}>
      <MuiBreadcrumbs
        sx={{
          "& .MuiBreadcrumbs-separator": {
            color: ({ palette: { white, grey } }) =>
              light ? white.main : grey[600],
          },
        }}
      >
        <a>
          <MDTypography
            component="span"
            variant="body2"
            color={light ? "white" : "dark"}
            opacity={light ? 0.8 : 0.5}
            sx={{ lineHeight: 0 }}
          >
            {/* <Icon>{icon}</Icon> */}
            <HomeIcon />
          </MDTypography>
        </a>

        {route.map((el, i) => {
          return (
            <MDTypography
              component="span"
              //variant="button"
              fontSize="14px"
              fontWeight="regular"
              textTransform="capitalize"
              color={light ? "white" : "dark"}
              opacity={i == route.length - 1 ? 0.8 : 0.5}
              sx={{ lineHeight: 0 }}
              key={`breadcrumb-${i}`}
            >
              {el.split("-").join(" ").toLowerCase()}
            </MDTypography>
          );
        })}
      </MuiBreadcrumbs>
      <MDTypography
        fontWeight="bold"
        textTransform="capitalize"
        mt={1.3}
        variant="h6"
        color={light ? "white" : "dark"}
        noWrap
      >
        {title.split("-").join(" ").toLowerCase()}
      </MDTypography>
    </MDBox>
  );
};

BreadCrumbs.defaultProps = {
  light: false,
};

BreadCrumbs.propTypes = {
  icon: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  route: PropTypes.oneOfType([PropTypes.string, PropTypes.array]).isRequired,
  light: PropTypes.bool,
};

export default BreadCrumbs;
