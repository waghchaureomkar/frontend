import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import MDBox from "@/components/MDBox";
// import { makeStyles } from "@mui/styles";

import colors from "@/assets/theme/base/colors";
import borders from "@/assets/theme/base/borders";
import boxShadows from "@/assets/theme/base/boxShadows";

// NextJS Material Dashboard 2 PRO helper functions
import pxToRem from "@/assets/theme/functions/pxToRem";
import linearGradient from "@/assets/theme/functions/linearGradient";
import MDButton from "@/components/MDButton";

const { transparent, gradients, mainColor } = colors;
const { borderRadius } = borders;
const { colored } = boxShadows;

export default function ModalDialog(props) {
  // const useStyles = makeStyles({
  //   blackBgBox: {
  //     // background: `${linearGradient(mainColor.main, mainColor.main)} !important`,
  //     padding: `${pxToRem(8)} 0 ${pxToRem(8)}`,
  //     borderRadius: borderRadius.lg,
  //     boxShadow: colored.dark,
  //     margin: "0 15px",
  //     position: "relative",
  //     top: "-40px",

  //     // "&.MuiPaper-root": {
  //     //   backgroundColor: transparent.main,
  //     // },
  //   },
  // });

  // const classes = useStyles();

  const {
    modalOpen,
    onClose,
    dialogMaxWidth,
    headerText,
    headerStyle = null,
    content,
    buttonText1,
    buttonText2,
    buttonText3,
    buttonShow,
    func1,
    func2,
    func3,
    status,
    secondBtnHide,
    ...rest
  } = props;

  return (
    <div>
      <Dialog
        open={modalOpen}
        {...rest}
        keepMounted
        onClose={onClose}
        maxWidth={dialogMaxWidth}
        fullWidth={true}
        PaperProps={{
          style: {
            overflowY: "initial",
          },
        }}
      >
        <MDBox
          // className={classes.blackBgBox}
          sx={{
            ...(headerStyle
              ? { ...headerStyle }
              : {
                  background: `${linearGradient(
                    mainColor.main,
                    mainColor.main
                  )} !important`,
                }),
          }}
        >
          <DialogTitle color="#fff" textAlign="center">
            {headerText}
          </DialogTitle>
        </MDBox>
        <DialogContent sx={{ marginTop: "-30px" }}>{content}</DialogContent>
        {buttonShow ? null : (
          <DialogActions>
            <MDButton variant="outlined" color="dark" onClick={onClose}>
              {buttonText1}
            </MDButton>
            {secondBtnHide ? null : (
              <MDButton
                variant="contained"
                color="mainColor"
                fontSize="15px"
                onClick={func2}
              >
                {buttonText2}
              </MDButton>
            )}
          </DialogActions>
        )}
      </Dialog>
    </div>
  );
}
