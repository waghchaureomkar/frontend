"use client";
import React, { useContext } from "react";
import { DmoManagement } from "@/pageComponents/dmoManagement/CreateMerchantOnboarding";
import MDBox from "../MDBox";
import DeleteIcon from "@mui/icons-material/Delete";
//import { dmoManageStyle } from "../../styles/dmoManageStyles";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { usePathname } from "next/navigation";
import MDButton from "../MDButton";

const FieldClickWrapper = ({ children, fieldData, nestedindex }) => {
  const pathname = usePathname();
  const { setCurrentField, currentField, dmoObj, setDmoObj, pageType } =
    useContext(DmoManagement);

  const fieldSelect = (e) => {
    e.stopPropagation();
    if (!pathname.includes("view")) {
      setCurrentField(fieldData);
    }
  };

  const removeDynamicFields = (e) => {
    e.stopPropagation();
    setCurrentField();
    const updatedNestedFields = dmoObj?.[pageType].map((ele, i) => {
      if (nestedindex == i) {
        return {
          ...ele,
          content: [...ele?.content].filter(
            (el) => el.namekey !== fieldData?.namekey
          ),
        };
      }
      return ele;
    });

    setDmoObj((prev) => {
      return {
        ...prev,
        [pageType]:
          nestedindex !== undefined
            ? updatedNestedFields
            : prev[pageType]?.filter((v) => v.namekey !== fieldData?.namekey),
      };
    });
  };

  return (
    <MDBox
      className={`relative ${
        currentField?.namekey === fieldData?.namekey &&
        currentField?.removeButton
          ? "customeSelectedElement"
          : ""
      }`}
      onClick={fieldSelect}
      sx={{ cursor: "grab" }}
    >
      <MDBox
        className={`${pathname.includes("dmo-management") ? "readOnly" : ""}`}
      >
        {children}
      </MDBox>
      {currentField?.namekey === fieldData?.namekey && (
        <>
          {currentField?.removeButton ? (
            <MDButton
              className="fieldDeleteBtn-container"
              onClick={removeDynamicFields}
              endIcon={<DeleteOutlineIcon />}
            >
              Remove
            </MDButton>
          ) : (
            <DeleteIcon
              className="fieldDeleteBtn"
              onClick={removeDynamicFields}
            />
          )}
        </>
      )}
    </MDBox>
  );
};

export default FieldClickWrapper;
