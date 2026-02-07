import PropTypes from "prop-types";
import MDBox from "../../MDBox";
import Icon from "@mui/material/Icon";
import colors from "../../../assets/theme/base/colors";
import borders from "../../../assets/theme/base/borders";

const DataTableHeadCell = ({
  width,
  children,
  sorted,
  column,
  align,
  className,
  ...rest
}) => {
  const { light } = colors;
  const { borderWidth } = borders;

  return (
    <MDBox
      component="th"
      width={width}
      py={1.5}
      px={2}
      sx={{
        borderBottom: `${borderWidth[1]} solid ${light.main}`,
        whiteSpace: "noWrap",        
      }}
      className={className}      
    >
      <MDBox
        {...rest}
        position="relative"
        textAlign={align}
        color={"secondary"}
        opacity={0.7}
        sx={{
          fontSize: "13px",
          fontWeight: "500",
          textTransform: "Capitalize",
          cursor: sorted && "pointer",
          userSelect: sorted && "none",
          pointerEvents: column == "Action" ? "none" : "auto"
        }}
      >
        {children}
        {sorted == true && column !== "Action" ? (
          <MDBox
            position="absolute"
            top={0}
            right={align !== "right" ? "16px" : 0}
            left={align === "right" ? "-5px" : "unset"}
            sx={({ typography: { size } }) => ({
              fontSize: size.lg              
            })}
          >
            <MDBox
              position="absolute"
              top={-6}
              color={"secondary"}
              opacity={1}
            >
              <Icon>arrow_drop_up</Icon>
            </MDBox>
            <MDBox
              position="absolute"
              top={0}
              color={"secondary"}
              opacity={1}
            >
              <Icon>arrow_drop_down</Icon>
            </MDBox>
          </MDBox>
        ): null}
      </MDBox>
    </MDBox>
  );
};

DataTableHeadCell.defaultProps = {
  width: "auto",
  sorted: "none",
  align: "left",
};

DataTableHeadCell.propTypes = {
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  children: PropTypes.node.isRequired,
  sorted: PropTypes.oneOf([false, "none", "asce", "desc"]),
  align: PropTypes.oneOf(["left", "right", "center"]),
};

export default DataTableHeadCell;
