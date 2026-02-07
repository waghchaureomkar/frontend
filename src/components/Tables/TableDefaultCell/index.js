
import MDTypography from "../../MDTypography";
//import { dataTableStyles } from "../DataTable/DataTableStyles";

const TableDefaultCell = ({ value, suffix, cursor, tableName }) => {
  return (
    <>
      <MDTypography
        variant="caption"
        fontWeight="medium"
        color="text"
        className='tableDefaultCell'
      >
        {value}
        {suffix && (
          <MDTypography variant="caption" fontWeight="medium" color="secondary">
            &nbsp;&nbsp;{suffix}
          </MDTypography>
        )}
      </MDTypography>
    </>
  );
};

export default TableDefaultCell;
