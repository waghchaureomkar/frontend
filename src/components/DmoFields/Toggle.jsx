import { usePathname } from "next/navigation";
import { MerchantOnboard } from "@/pageComponents/dmo/CompleteKyc";
import { DmoManagement } from "@/pageComponents/dmoManagement/CreateMerchantOnboarding";
import { useContext } from "react";
import {
  Checkbox,
  DialogTitle,
  FormControlLabel,
  FormGroup,
  Switch,
} from "@mui/material";
import MDBox from "../MDBox";
import {
  nestedUpdateContentProps,
  showLabelFunc,
} from "../../lib/constants/dmoConstant";

const Toggle = (ele) => {
  // state variables -------Omkar ==================================================>>>>>>
  const isPathname = usePathname().includes("complete-kyc");
  const { setDmoObj, dmoObj, pageType } = useContext(
    isPathname ? MerchantOnboard : DmoManagement
  );

  const { namekey, props, form } = ele;

  // functions ==================================================>>>>>>
  console.log("Omkar",ele);

  const handleToggle = (checked) => {
    setDmoObj((pre) => {
      return {
        ...pre,
        [pageType]: nestedUpdateContentProps(
          dmoObj[pageType],
          namekey,
          "value",
          checked
        ),
      };
    });
  };

  // UI part ==================================================>>>>>>

  return (
    <MDBox px={1}>
      {props?.showTitle && (
        <DialogTitle className="fileLabel">
          {showLabelFunc(props?.title, props?.required, "Title")}
        </DialogTitle>
      )}
      <MDBox>
        <FormControlLabel
          checked={props?.value}
          control={<Switch />}
          label={props?.optionLabel}
          labelPlacement="end"
          onChange={(e) => {
            handleToggle(e.target.checked);
          }}
        />
         {form?.errorMessage && (
          <div className="field-error-message">{form?.errorMessage}</div>
        )}
      </MDBox>
    </MDBox>
  );
};

export default Toggle;
