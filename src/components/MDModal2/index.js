import * as React from "react";
import CloseIcon from "@mui/icons-material/Close";
import { styled } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import PropTypes from "prop-types";
// import { makeStyles } from "@mui/styles";
import linearGradient from "@/assets/theme/functions/linearGradient";
import pxToRem from "@/assets/theme/functions/pxToRem";
import MDBox from "@/components/MDBox";
import MDButton from "@/components/MDButton";
import colors from "@/assets/theme/base/colors";
import borders from "@/assets/theme/base/borders";
import boxShadows from "@/assets/theme/base/boxShadows";
import { usePathname } from "next/navigation";

const { transparent, gradients } = colors;
const { borderRadius } = borders;
const { colored } = boxShadows;
// const blackBgBoxSx = {
//   background: linearGradient(gradients.dark.main, gradients.dark.state),
//   padding: `${pxToRem(8)} 0 ${pxToRem(8)}`,
//   borderRadius: borderRadius.lg,
//   boxShadow: colored.dark,
//   margin: '0 15px',
//   position: 'relative',
//   top: '-40px',
// };

const headTextSx = {
  fontWeight: 'regular',   // Or use theme.typography.fontWeightRegular as above
  fontSize: '16px',
  color: '#344767',
  display: 'inline',
};

export const ModalDialog2 = React.forwardRef((props, ref) => {
  const {
    modalOpen,
    onClose,
    dialogMaxWidth,
    noButtons,
    headerText,
    content,
    buttonText1,
    buttonText2,
    secondButton,
    children,
    onSubmit,
    ...rest
  } = props;

  const pathname = usePathname();

  // const useStyles = makeStyles({
  //   blackBgBox: {
  //     background: linearGradient(gradients.dark.main, gradients.dark.state),
  //     padding: `${pxToRem(8)} 0 ${pxToRem(8)}`,
  //     borderRadius: borderRadius.lg,
  //     boxShadow: colored.dark,
  //     margin: "0 15px",
  //     position: "relative",
  //     top: "-40px",
  //   },

  //   headText: {
  //     fontWeight: "regular",
  //     fontSize: "16px",
  //     color: "#344767",
  //     display: "inline",
  //   },
  // });

  // const classes = useStyles();

  return (
    <Dialog
      ref={ref} // forwarding the ref to Dialog
      open={modalOpen}
      keepMounted
      onClose={onClose}
      {...rest}
      maxWidth={dialogMaxWidth}
      fullWidth={true}
    >
      <MDBox
        className="dialog-header"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <DialogTitle textAlign="center" 
        // className={classes.headText}
        sx={headTextSx}
        >
          {headerText}
        </DialogTitle>

        <CloseIcon
          onClick={onClose}
          sx={{
            color: "rgba(0, 0, 0, 0.54)",
            fontSize: "21px !important",
            marginRight: "16px",
            cursor: "pointer",
          }}
        />
      </MDBox>

      <DialogContent sx={{ padding: 0 }}>{children}</DialogContent>

      {!noButtons && (
        <DialogActions>
          {secondButton == true ? (
            <>
              <MDButton variant="outlined" color="dark" onClick={onClose}>
                {buttonText1}
              </MDButton>
            </>
          ) : null}
          <MDButton
            variant="contained"
            color="mainColor"
            fontSize="15px"
            onClick={onSubmit}
            sx={{
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            {buttonText2}
          </MDButton>
        </DialogActions>
      )}
    </Dialog>
  );
});
