"use client";
import { useMemo, useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  useTable,
  usePagination,
  useGlobalFilter,
  useAsyncDebounce,
  useSortBy,
} from "react-table";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import MenuItem from "@mui/material/MenuItem";
import MDBox from "@/components/MDBox";
import MDTypography from "@/components/MDTypography";
import Image from "next/image";
import emptyTable from "@/assets/images/empty-table.png";
import TableActionCell from "../TableActionCell";
import Pagination from "@mui/material/Pagination";
import Select from "@mui/material/Select";
//import { dataTableStyles } from "./DataTableStyles";
import DataTableHeadCell from "./DataTableHeadCell";
import DataTableBodyCell from "./DataTableBodyCell";
import MDButton from "@/components/MDButton";
import TableStatusCell from "../TableStatusCell";
import TableDefaultCell from "../TableDefaultCell";

const DataTable = ({
  entriesPerPage,
  canSearch,
  showTotalEntries,
  tableData,
  isSorted = false,
  noEndBorder,
  actionOptions,
  singleButtonEvent,
  setPaging,
  paging,
}) => {
  const columnDatas = tableData?.columns.map((ele, i) => {
    if (ele.accessor == "status" || ele.accessor == "dmo_journey_status") {
      return {
        ...ele,
        Cell: ({ value }) => {
          let status;
          if (value === "APPROVED") {
            status = <TableStatusCell color="success" status="Approved" />;
          } else if (value == "REJECTED") {
            status = <TableStatusCell color="error" status="Rejected" />;
          } else if (value == "INACTIVE") {
            status = <TableStatusCell color="error" status="Inactive" />;
          } else if (value == "ACTIVE") {
            status = <TableStatusCell color="success" status="Active" />;
          } else if (value == "SUCCESS") {
            status = <TableStatusCell color="success" status="Success" />;
          } else if (value === "REFUNDED") {
            status = <TableStatusCell color="dark" status="Refunded" />;
          } else if (value === "PENDING") {
            status = <TableStatusCell color="warning" status="Pending" />;
          } else if (value === "Complete" || value === "COMPLETE") {
            status = <TableStatusCell color="success" status="Complete" />;
          } else if (value === "incomplete" || value === "INCOMPLETE") {
            status = <TableStatusCell color="error" status="Incomplete" />;
          } else {
            status = (
              <TableStatusCell icon="close" color="error" status="Failed" />
            );
          }
          return status;
        },
      };
    } else {
      return {
        ...ele,
        Cell: ({ value }) => <TableDefaultCell value={value} />,
      };
    }
  });

  const defaultValue = entriesPerPage?.defaultValue
    ? entriesPerPage?.defaultValue
    : 5;

  const columns = useMemo(() => columnDatas, [tableData]);
  const data = useMemo(() => tableData?.rows, [tableData]);

  const tableInstance = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0 },
      sortTypes: {
        alphanumeric: (row1, row2, columnName) => {
          const rowOneColumn = row1.values[columnName];
          const rowTwoColumn = row2.values[columnName];
          if (isNaN(rowOneColumn)) {
            return rowOneColumn.toUpperCase() > rowTwoColumn.toUpperCase()
              ? 1
              : -1;
          }
          return Number(rowOneColumn) > Number(rowTwoColumn) ? 1 : -1;
        },
      },
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    rows,
    page,
    pageOptions,
    gotoPage,
    setPageSize,
    setGlobalFilter,
    state: { pageIndex, pageSize, globalFilter },
  } = tableInstance;

  //console.log("pageOptions", pageOptions);

  //const [Entries, setEntries] = useState(defaultValue);
  const [search, setSearch] = useState(globalFilter);

  useEffect(
    () => setPageSize(paging?.pageSize || 5),
    [paging?.pageSize, setPageSize]
  );

  const setEntriesPerPage = (value) => setPageSize(value);

  // const onSearchChange = useAsyncDebounce((value) => {
  //   setGlobalFilter(value || undefined);
  // }, 100);

  const entriesStart =
    pageIndex === 0 ? pageIndex + 1 : pageIndex * pageSize + 1;

  let entriesEnd;

  if (pageIndex === 0) {
    entriesEnd = pageSize;
  } else if (pageIndex === pageOptions.length - 1) {
    entriesEnd = rows.length;
  } else {
    entriesEnd = pageSize * (pageIndex + 1);
  }

  return (
    <MDBox>
      {canSearch && (
        <MDBox sx={{ padding: "15px 25px" }}>
          <MDBox width="12rem">
            <MDInput
              placeholder="Search..."
              value={search}
              size="small"
              fullWidth
              onChange={({ currentTarget }) => {
                setSearch(search);
                onSearchChange(currentTarget.value);
              }}
            />
          </MDBox>
        </MDBox>
      )}
      <TableContainer className="tableContainer">
        <Table {...getTableProps()}>
          <MDBox component="thead">
            {headerGroups.map((headerGroup, keyH) => {
              const { key, ...restPropsHead } =
                headerGroup.getHeaderGroupProps();
              return (
                <TableRow key={keyH} {...restPropsHead}>
                  {headerGroup.headers.map((column, keyC) => {
                    const { key, ...restPropCell } = column?.getHeaderProps(
                      isSorted && column?.getSortByToggleProps()
                    );
                    return (
                      <DataTableHeadCell
                        key={keyC}
                        {...restPropCell}
                        width={column?.width ? column?.width : "auto"}
                        align={column?.align ? column?.align : "left"}
                        column={column?.Header}
                        sorted={isSorted}
                        className={
                          (typeof actionOptions() == "string" &&
                            column?.Header == "Action") ||
                          (typeof actionOptions() == "object" &&
                            column?.Header == "Action")
                            ? "actionSticky"
                            : "actionColumn"
                        }>
                        {column.render("Header")}
                      </DataTableHeadCell>
                    );
                  })}
                </TableRow>
              );
            })}
          </MDBox>

          <TableBody {...getTableBodyProps()}>
            {page.map((row, key) => {
              prepareRow(row);
              return (
                <TableRow key={key} role={row.getRowProps()?.role}>
                  {row.cells.map((cell,i) => {
                    const {key,...restC} = cell.getCellProps()
                    return (
                    <DataTableBodyCell
                      key={key+i}
                      {...restC}
                      noBorder={noEndBorder && rows.length - 1 === key}
                      align={cell?.column?.align ? cell?.column?.align : "left"}
                      className={
                        (typeof actionOptions() == "string" &&
                          cell?.column?.Header == "Action") ||
                        (typeof actionOptions() == "object" &&
                          cell?.column?.Header == "Action")
                          ? "actionSticky"
                          : "actionColumn"
                      }>
                      {typeof actionOptions() == "object" &&
                      cell.column.Header == "Action" ? (
                        <TableActionCell
                          options={() => actionOptions(row?.original)}
                        />
                      ) : typeof actionOptions() == "string" &&
                        cell.column.Header == "Action" ? (
                        <MDButton
                          disableRipple
                          className="actionOneButton"
                          onClick={() => {
                            singleButtonEvent(row?.original);
                          }}>
                          {actionOptions(row?.original)}
                        </MDButton>
                      ) : (
                        cell.render("Cell")
                      )}
                    </DataTableBodyCell>
                  )})}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>

        {rows.length == 0 && (
          <MDBox className="zeroData">
            <MDBox sx={{ textAlign: "center" }}>
              <Image alt="image" src={emptyTable} height={100} width={160} />
              <MDTypography className="zeroDataTxt" mt={1}>
                You have not added any user yet. Click below button to add new
                user.
              </MDTypography>
            </MDBox>
          </MDBox>
        )}
      </TableContainer>

      <MDBox
        mt={3}
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        sx={{ padding: "0px 20px", marginBottom: "35px" }}>
        {showTotalEntries && (
          <MDBox mb={{ xs: 3, sm: 0 }}>
            <MDTypography
              variant="button"
              color="secondary"
              fontWeight="regular">
              Showing {entriesStart} to {entriesEnd} of {paging?.totalPages}{" "}
              entries
            </MDTypography>
          </MDBox>
        )}

        <MDBox
          display="flex"
          justifyContent="space-between"
          alignItems="center">
          {paging?.totalPages > 5 && (
            <MDBox>
              <MDBox
                display="flex"
                justifyContent="space-between"
                alignItems="center">
                <Select
                  value={paging?.pageSize}
                  onChange={(e) => {
                    setPaging({ ...paging, pageSize: e.target.value });
                    setEntriesPerPage(e.target.value);
                  }}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        width: "100px",
                        "& .MuiMenuItem-root": {
                          minWidth: "84px",
                        },
                      },
                    },
                  }}
                  className="entriesSec">
                  <MenuItem value={5}>5</MenuItem>
                  {paging?.totalPages > 5 && <MenuItem value={10}>10</MenuItem>}
                  {paging?.totalPages > 10 && (
                    <MenuItem value={15}>15</MenuItem>
                  )}
                  {paging?.totalPages > 15 && (
                    <MenuItem value={20}>20</MenuItem>
                  )}
                  {paging?.totalPages > 20 && (
                    <MenuItem value={25}>25</MenuItem>
                  )}
                </Select>

                <MDTypography
                  variant="caption"
                  color="secondary"
                  fontSize="14px">
                  &nbsp;&nbsp;&nbsp;Entries per page
                </MDTypography>
              </MDBox>
            </MDBox>
          )}

          <MDBox sx={{ marginLeft: "50px" }}>
            {paging?.pages > 1 && (
              <Pagination
                count={paging?.pages}
                variant="outlined"
                className="paginationSec"
                onChange={(event, value) => {
                  setPaging({ ...paging, page: value });
                  gotoPage(Number(value - 1));
                }}
              />
            )}
          </MDBox>
        </MDBox>
      </MDBox>
    </MDBox>
  );
};

DataTable.defaultProps = {
  entriesPerPage: { defaultValue: 10, entries: [5, 10, 15, 20, 25] },
  canSearch: false,
  showTotalEntries: true,
  pagination: { variant: "gradient", color: "dark" },
  isSorted: true,
  noEndBorder: false,
};

DataTable.propTypes = {
  entriesPerPage: PropTypes.oneOfType([
    PropTypes.shape({
      defaultValue: PropTypes.number,
      entries: PropTypes.arrayOf(PropTypes.number),
    }),
    PropTypes.bool,
  ]),
  canSearch: PropTypes.bool,
  showTotalEntries: PropTypes.bool,
  tableData: PropTypes.objectOf(PropTypes.array).isRequired,
  pagination: PropTypes.shape({
    variant: PropTypes.oneOf(["contained", "gradient"]),
    color: PropTypes.oneOf([
      "primary",
      "secondary",
      "info",
      "success",
      "warning",
      "error",
      "dark",
      "light",
    ]),
  }),
  isSorted: PropTypes.bool,
  noEndBorder: PropTypes.bool,
};

export default DataTable;
