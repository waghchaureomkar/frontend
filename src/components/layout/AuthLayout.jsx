"use client"
import MDBox from "@/components/MDBox";
import { useSelector } from "react-redux";
import Landing from "./Landing";
import { Grid } from "@mui/material";

// =======Auth: Omkar Waghchaure ==========================================>>

function AuthLayout({ children }) {
  // states ----------------------------------------------->>>
  const isMobile = useSelector((state) => state?.config?.isMobile); 

  // Ui section ---------------------------->>>

  return (
    <MDBox className="loginContainer">
      <Grid container spacing={2}
        sx={{ marginTop: 0, alignItems: "space-between", justifyContent: "center", height: "100%", }}
      >
        {!isMobile &&
          <Grid size={{ xs: 12, sm: 5.5, md: 5.5, lg: 5.5 }}
            sx={{
              position: "relative", marginBottom: "0px",

            }}
          >
            <Landing />
          </Grid>
        }
        <Grid size={{ xs: 12, sm: 6.5, md: 6.5, lg: 6.5 }}
          sx={{
            height: "100%",
            overflowY: "auto",
            WebkitOverflowScrolling: "touch",
            position: "relative",
          }}
        >
          <Grid
            container
            spacing={2}
            sx={{ height: "100%" }}
            justifyContent={"center"}
            alignItems={"center"}>
            {/* <Grid item lg={12} md={12} sm={12} xs={12} > */}
            {children}
            {/* </Grid> */}
          </Grid>
        </Grid>
      </Grid>
    </MDBox>
  )
}

export default AuthLayout