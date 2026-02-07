import { usePathname } from "next/navigation";
import { MerchantOnboard } from "@/pageComponents/dmo/CompleteKyc";
import { DmoManagement } from "@/pageComponents/dmoManagement/CreateMerchantOnboarding";
import { useContext } from "react";
import {
  Checkbox,
  DialogTitle,
  FormControlLabel,
  FormGroup,
} from "@mui/material";
import MDBox from "../MDBox";
import {
  nestedUpdateContentProps,
  showLabelFunc,
} from "../../lib/constants/dmoConstant";

const CheckBoxGrp = (ele) => {
  // state variables -------Omkar ==================================================>>>>>>
  const isPathname = usePathname().includes("complete-kyc");
  const { setDmoObj, dmoObj, pageType } = useContext(
    isPathname ? MerchantOnboard : DmoManagement
  );

  const { namekey, props, form } = ele;

  // functions ==================================================>>>>>>

  const handleCheckBoxes = (checked, label) => {
    let values = checked
      ? [...props?.value, label]
      : props?.value?.filter((d) => d !== label);

    setDmoObj((pre) => {
      return {
        ...pre,
        [pageType]: nestedUpdateContentProps(
          dmoObj[pageType],
          namekey,
          "value",
          values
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
        <FormGroup aria-label="position" row className="checkBoxGroupSec">
          {props?.options?.map(({ label, value }, i) => {
            return (
              <FormControlLabel
                key={i}
                checked={props?.value?.includes(label)}
                control={<Checkbox />}
                label={label}
                className="checkBoxGroupLabel"
                labelPlacement="end"
                onChange={(e) => {
                  handleCheckBoxes(e.target.checked, label);
                }}
              />
            );
          })}
        </FormGroup>
        {form?.errorMessage && (
          <span className="field-error-message">{form?.errorMessage}</span>
        )}
      </MDBox>
    </MDBox>
  );
};

export default CheckBoxGrp;
