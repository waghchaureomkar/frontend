import Textfield from "./Textfield";
import MDButton from "../MDButton";
import DatePicker from "./DatePicker";
import Selectfield from "./Selectfield";
import Fileuploader from "./Fileuploader";
import Heading from "./Heading";
import CountryState from "./CountryState";
import DateRangePicker from "./DateRangePicker";
import Mobilenumber from "./Mobilenumber";
import RadioButtonGrp from "./RadioButtonGrp";
import CheckBoxGrp from "./CheckBoxGrp";
import Toggle from "./Toggle";
import { getGovDocs } from "./GovDocs";

export const getFields = (ele) => {
  switch (ele?.type) {
    case "heading":
      return <Heading {...ele} />;
    case "phone_no":
      return <Mobilenumber {...ele} />;
    case "textfield":
    case "email_id":
    case "textarea":
    case "websiteurl":
      return <Textfield {...ele} />;
    case "checkbox":
      return <CheckBoxGrp {...ele} />;
    case "radio":
      return <RadioButtonGrp {...ele} />;
    case "toggle":
      return <Toggle {...ele} />;
    case "paragraph":
      return <p>paragraph</p>;
    // return <Textarea {...ele} />;
    case "selectfield":
      return <Selectfield {...ele} />;
    case "button":
      return (
        <MDButton {...ele?.styleProps} onClick={ele?.onClick}>
          {ele?.props?.label}
        </MDButton>
      );
    case "datepicker":
      return <DatePicker {...ele} />;
    case "daterangepicker":
      return <DateRangePicker {...ele} />;
    case "file":
      return <Fileuploader {...ele} />;
    case "countryState":
      return <CountryState {...ele} />;
    case "goverment_docs":
      return <div className="goverment-doc-sec">{getGovDocs(ele)}</div>;
    default:
      return null;
  }
};
