import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";

import { usePathname } from "next/navigation";
import { MerchantOnboard } from "@/pageComponents/dmo/CompleteKyc";
import { DmoManagement } from "@/pageComponents/dmoManagement/CreateMerchantOnboarding";
import { useContext } from "react";
import {
  nestedUpdateContentProps,
  showLabelFunc,
} from "../../lib/constants/dmoConstant";
import MDBox from "../MDBox";
import { DialogTitle } from "@mui/material";

export default function RadioButtonGrp(ele) {
  // state variables -------Omkar ==================================================>>>>>>
  const isPathname = usePathname().includes("complete-kyc");
  const { setDmoObj, dmoObj, pageType } = useContext(
    isPathname ? MerchantOnboard : DmoManagement
  );

  const { namekey, props, form } = ele;

  // functions ==================================================>>>>>>

  const handleRadioBtn = (e) => {
    let value = e.target.value;
    setDmoObj((pre) => {
      return {
        ...pre,
        [pageType]: nestedUpdateContentProps(
          dmoObj[pageType],
          namekey,
          "value",
          value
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
        <FormControl>
          <RadioGroup row value={props?.value} onChange={handleRadioBtn}>
            {props?.options?.map((ele, i) => {
              return (
                <FormControlLabel
                  key={i}
                  value={ele?.value}
                  control={<Radio />}
                  label={ele?.label}
                  sx={{
                    "&.MuiFormControlLabel-root": {
                      marginRight: "30px !important",

                      "& .MuiFormControlLabel-label": {
                        fontWeight: "500 !important",
                      },
                    },
                  }}
                />
              );
            })}
          </RadioGroup>
        </FormControl>
        {form?.errorMessage && (
          <div className="field-error-message">{form?.errorMessage}</div>
        )}
      </MDBox>
    </MDBox>
  );
}
