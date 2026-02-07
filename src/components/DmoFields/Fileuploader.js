"use client";
import React, { useState, useContext } from "react";
import MDBox from "../MDBox";
import MDTypography from "../MDTypography";
import Fileupload from "../MDFileupload";
import { DmoManagement } from "@/pageComponents/dmoManagement/CreateMerchantOnboarding";
import { usePathname } from "next/navigation";
import { MerchantOnboard } from "@/pageComponents/dmo/CompleteKyc";
import { useEffect } from "react";
import { nestedUpdateContentProps } from "../../lib/constants/dmoConstant";

function Fileuploader(ele) {
  const { namekey, props, form } = ele;
  // const { currentField, setDmoObj, dmoObj, pageType } = useContext(DmoManagement);
  const pathname = usePathname();
  const { setDmoObj, dmoObj, pageType } = useContext(
    pathname.includes("complete-kyc") ? MerchantOnboard : DmoManagement
  );

  const [fileTypes, setfileTypes] = useState([]);
  const [formattedFileTypes,setFormattedFileTypes] = useState("");
  const fileTypeMap = {
    PNG: "image/png",
    JPG: "image/jpg",
    JPEG: "image/jpeg",
    PDF: "application/pdf",
    XLSX: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    DOC:"application/msword",
    DOCS:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  };
  const getFormattedFileTypes=(arr)=>{
    return  arr?.map(
      (file, i, arr) =>
        `${i === arr.length - 1 && arr.length > 1 ? "and " : ""}.${file}`
    )
    .join(" ");
  }

  useEffect(() => {
    let text = "";
    if (form?.fileType?.length !==0){
      let files = form?.fileType?.map((file) => fileTypeMap[file] || file);
      if(form?.fileType?.includes("JPG")){
        files.push(fileTypeMap["JPEG"]);
      }
      if(form?.fileType?.includes("DOC")){
        files.push(fileTypeMap["DOCS"]);
      }
      setfileTypes(files);
      text = getFormattedFileTypes(form?.fileType)
    }else{
      setfileTypes(Object?.values(fileTypeMap)?.map(d=>d));
      text = getFormattedFileTypes(Object?.keys(fileTypeMap));
    }
    setFormattedFileTypes(text);
  }, [form?.fileType]);
  

  const [fileErrorMsg, setFileErrorMsg] = useState(null);
  const [fileUpload, setFileUpload] = useState({
    file_uploaded: false,
    file_uploaded_name: "",
    file_uploaded_size: "",
    file_uploaded_type: "",
    file_uploaded_id: "",
    file_uploaded_error: false,
  });

  const onFileChange = (files, imgsrc, fileId) => {
    const fileData = {
      file_name: files?.name,
      file_size: files?.size,
      file_type: files?.type,
      file_id: fileId,
    };

    setDmoObj((pre) => {
      return {
        ...pre,
        [pageType]: nestedUpdateContentProps(
          dmoObj[pageType],
          namekey,
          "files",
          fileData
        ),
      };
    });
  };

  const validationFunc = (files, errMsg) => {
    //let sizeCount = Number(files.size);
    // if (sizeCount > 5242880) {
    //   setFileUpload({
    //     ...fileUpload,
    //     file_uploaded_error: true,
    //   });
    //   setFileErrorMsg("File size greater than 5MB");
    // } else {
    //   setFileUpload({
    //     ...fileUpload,
    //     file_uploaded_error: true,
    //   });
    //   setFileErrorMsg("Uploaded file format is incorrect");
    // }
    setFileErrorMsg(errMsg);
  };

  useEffect(() => {
    if (props?.files?.file_name) {
      setFileUpload({
        ...fileUpload,
        file_uploaded_name: props?.files?.file_name,
        file_uploaded_size: props?.files?.file_size,
        file_uploaded_type: props?.files?.file_type,
        file_uploaded_id: props?.files?.file_id,
        file_uploaded: true,
      });
    }
  }, []);

  return (
    <MDBox
      className={`${pathname.includes("dmo-management") ? "readOnly" : ""}`}
    >
      {/* <MDTypography
        variant="h5"
        fontWeight="bold"
        color="dark"
        fontSize="18px"
        mt={1}
        mb={2.4}
      >
        Upload Privacy Term & Conditions
      </MDTypography> */}
      <Fileupload
        filelabel={
          <>
            {props?.label}
            {props?.required && <span style={{ color: "red" }}> *</span>}
          </>
        }
        name={namekey}
        filetypes={fileTypes}
        fileUpload={fileUpload}
        setFileUpload={setFileUpload}
        fileSize={form?.fileSize || 5242880}
        filetypetext={`Maximum size ${
          form?.fileSize / 1048576 || 1
        }MB and supported formats are ${formattedFileTypes ? formattedFileTypes : "all" } files.`}
        fileErrorMsg={fileErrorMsg}
        errorevent={(files, errMsg) => {
          validationFunc(files, errMsg);
          onFileChange(null);
        }}
        extraevent={(files, imgsrc, fileId) => {
          onFileChange(files, imgsrc, fileId);
        }}
        onRemoveFiles={(files) => {
          setFileErrorMsg(null);
          onFileChange(null);
        }}
      />
    </MDBox>
  );
}

export default Fileuploader;
