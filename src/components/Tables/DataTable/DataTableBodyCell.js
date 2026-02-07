import PropTypes from "prop-types";
import MDBox from "../../MDBox";
import colors from "../../../assets/theme/base/colors";
import borders from "../../../assets/theme/base/borders";
import typography from "../../../assets/theme/base/typography";

const DataTableBodyCell = ({ noBorder, align, children, className }) => {
  const { light } = colors;
  const { borderWidth } = borders;
  const { size } = typography;

  return (
    <MDBox
      component="td"
      textAlign={align}
      py={1.5}
      px={2.1}
      sx={{
        fontSize: size.sm,
        borderBottom: noBorder
          ? "none"
          : `${borderWidth[1]} solid ${light.main}`,
      }}
      className={className}
    >
      <MDBox
        display="inline-block"
        width="max-content"
        color="text"
        sx={{ verticalAlign: "middle" }}
      >
        {children}
      </MDBox>
    </MDBox>
  );
};

DataTableBodyCell.defaultProps = {
  noBorder: false,
  align: "left",
};

DataTableBodyCell.propTypes = {
  children: PropTypes.node.isRequired,
  noBorder: PropTypes.bool,
  align: PropTypes.oneOf(["left", "right", "center"]),
};

export default DataTableBodyCell;
