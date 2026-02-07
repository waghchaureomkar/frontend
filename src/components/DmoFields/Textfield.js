import React, { useContext } from "react";
import MDInput from "../MDInput";
import { DmoManagement } from "@/pageComponents/dmoManagement/CreateMerchantOnboarding";
//import { customizeFieldSelected } from "../../styles/dmoManageStyles";
import { usePathname } from "next/navigation";
import { MerchantOnboard } from "@/pageComponents/dmo/CompleteKyc";
import {
  nestedUpdateContentProps,
  showLabelFunc,
} from "../../lib/constants/dmoConstant";

function Textfield(ele) {
  const pathname = usePathname();
  const { previewModal, setDmoObj, dmoObj, pageType, currentField } =
    useContext(
      pathname.includes("complete-kyc") ? MerchantOnboard : DmoManagement
    );
  const { namekey, props, form, label } = ele;

  const validationFieldFunc = (e) => {
    if (form?.maxLength && e.target.value.length > form?.maxLength) {
      return;
    }
    setDmoObj((pre) => {
      return {
        ...pre,
        [pageType]: nestedUpdateContentProps(
          dmoObj[pageType],
          namekey,
          "value",
          e.target.value
        ),
      };
    });
  };

  return (
    <MDInput
      label={showLabelFunc(props?.label, props?.required)}
      variant={"outlined"}
      fullWidth
      {...ele?.styleProps}
      placeholder={
        props?.placeholder == "" ? "Enter your placeholder" : props?.placeholder
      }
      disabled={props?.disabled}
      InputProps={{
        readOnly: pathname.includes("dmo-management"),
      }}
      name={namekey}
      value={props?.value}
      className={`customInputFieldBorder ${
        currentField?.namekey === namekey && !previewModal ? "active" : ""
      }`}
      InputLabelProps={{ shrink: true }}
      helperText={
        form?.errorMessage && (
          <span style={{ color: "red" }}>{form?.errorMessage}</span>
        )
      }
      onChange={(e) => validationFieldFunc(e)}
      onPaste={(e) => validationFieldFunc(e)}
    />
  );
}
export default Textfield;
