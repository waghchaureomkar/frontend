"use client";
import React, { useEffect, useContext } from "react";
import MDBox from "@/components/MDBox";
import MDTypography from "@/components/MDTypography";
import MDButton from "@/components/MDButton";
//import vectorIcon from "../../assets/images/vector.png";
import fileUploadedIcon from "../../assets/images/file-uploaded-icon.png";
import fileDeleteBtn from "../../assets/images/file-delete-btn-icon.svg";
import Image from "next/image";
//import UploadFileIcon from "@mui/icons-material/UploadFile";
import { DialogTitle } from "@mui/material";
// import { fileUploadStyles } from "./FileUploadStyles";
import fileUploadErrorIcon from "../../assets/images/file-upload-error-icon.svg";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { DmoManagement } from "@/pageComponents/dmoManagement/CreateMerchantOnboarding";
import { uploadFilePath } from "../../constants/config";
import { commonFileApiFuntion } from "../../services/commonFileApiFuntion";
import { setSnackbarSlice } from "../../store/slice/snackbar";
import { setLoader } from "../../store/slice/loader";
import { useDispatch } from "react-redux";
import { usePathname } from "next/navigation";

function Fileupload({
  filetypes,
  fileSize,
  name = undefined,
  extraevent = null,
  errorevent = null,
  filelabel,
  filetypetext,
  fileErrorMsg,
  onRemoveFiles = null,
  fileUpload,
  setFileUpload,
}) {
  //let dmoManageContext = useContext(DmoManagement);
  //const currentField = dmoManageContext?.currentField;
  const dispatch = useDispatch();
  const pathname = usePathname();

  const getSize = (sizeNum) => {
    let exp = (Math.log(sizeNum) / Math.log(1024)) | 0;
    let result = (sizeNum / Math.pow(1024, exp)).toFixed(2);
    let size = result + " " + (exp == 0 ? "bytes" : "KMGTPEZY"[exp - 1] + "B");
    return size;
  };

  const onSelectFile = async (e) => {
    try {
      dispatch(setLoader(true));
      if (e.target.files.length !== 0) {
        let myFile = e.target.files[0];
        let objectUrl = URL.createObjectURL(myFile);
        // let fileWthoutExt = myFile.name.split(".")[0];
        // let fileExt = myFile.name.split(".")[1];
        // let fileName = `${fileWthoutExt}_${new Date().getTime()}.${fileExt}`;
        let fileName = myFile.name;
        let formData = new FormData();
        formData.append("file", myFile);
        formData.append("key", "uowddjw");
        formData.append("myFileName", fileName);
        formData.append("uploadPath", uploadFilePath.onboardDocs);

        let files = {
          name: fileName,
          size: myFile.size,
          type: myFile.type,
        };

        if (filetypes.indexOf(myFile.type) > -1 && fileSize > myFile.size) {
          if (extraevent) {
            extraevent(files, objectUrl);
          }
          const response = await commonFileApiFuntion("uowddjw", formData);

          if (response?.status == 200) {
            dispatch(setLoader(false));
            dispatch(
              setSnackbarSlice({
                type: "success",
                message: response?.data?.message,
              })
            );
            let res = response?.data?.response;
            setFileUpload({
              ...fileUpload,
              file_uploaded: true,
              file_uploaded_name: res?.fileName,
              file_uploaded_size: res?.fileSize,
              file_uploaded_type: res?.fileExt,
              file_uploaded_id: res?.fileId,
              file_uploaded_error: false,
            });
            if (extraevent) {
              extraevent(files, objectUrl, res?.fileId);
            }
          } else {
            dispatch(setLoader(false));
            setFileUpload({
              ...fileUpload,
              file_uploaded: false,
              file_uploaded_name: "",
              file_uploaded_error: true,
            });
            dispatch(
              setSnackbarSlice({
                type: "error",
                message: response?.data?.message,
              })
            );
          }
        } else {
          setFileUpload({
            ...fileUpload,
            file_uploaded: false,
            file_uploaded_name: "",
            file_uploaded_error: true,
          });
          dispatch(setLoader(false));

          let errMsg =
            `The uploaded file exceeds the maximum allowed size of ${fileSize/1048576 || 1} MB.`;
          if (!filetypes.includes(myFile.type)) {
            errMsg = "Invalid file format uploaded";
          }
          dispatch(setSnackbarSlice({ type: "error", message: errMsg }));
          if (errorevent) {
            errorevent(files, errMsg);
          }
        }
      }
    } catch (error) {
      dispatch(setLoader(false));
      dispatch(
        setSnackbarSlice({
          type: "error",
          message: error,
        })
      );
    }
  };

  const onRemoveFile = () => {
    setFileUpload({
      ...fileUpload,
      file_uploaded: false,
      file_uploaded_name: "",
      file_uploaded_size: "",
      file_uploaded_error: false,
    });

    if (onRemoveFiles) {
      onRemoveFiles();
    }
  };

  const getFile = () => {
    switch (fileUpload?.file_uploaded_type) {
      case "image/png":
        return ".png";
      case "image/jpg":
        return ".jpg";
      case "image/jpeg":
        return ".jpeg";
      case "image/svg":
        return ".svg";
      case "application/pdf":
        return ".pdf";
      case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
        return ".xlsx";
      default:
        null;
        break;
    }
  };

  return (
    <>
      <MDBox
        mb={1.2}
        sx={{
          ...(pathname.includes("dmo-management") && {
            pointerEvents: "none !important",
          }),
        }}
      >
        <DialogTitle className="fileLabel">{filelabel}</DialogTitle>
        {fileUpload.file_uploaded == true ? (
          <MDBox className="attachFileText">
            <MDBox sx={{ display: "flex", alignItems: "center" }}>
              <MDBox className="file-icon-sec">
                <Image
                  //className="attachIcon"
                  src={fileUploadedIcon}
                  alt="attachedIcon"
                  height={48}
                  // width={50}
                />

                <span className="file-type-txt">{getFile()}</span>
              </MDBox>

              <MDTypography className="fileName">
                {fileUpload.file_uploaded_name}

                <span className="fileSize">
                  {getSize(fileUpload.file_uploaded_size)}
                  {/* {fileUpload.file_uploaded_size} */}
                </span>
              </MDTypography>

              <MDBox className="file-verified-icon">
                <CheckCircleOutlineIcon />
              </MDBox>
            </MDBox>

            <MDButton onClick={onRemoveFile} className="removeBtn">
              <Image
                className="attachIcon"
                src={fileDeleteBtn}
                alt="attachedIcon"
                height={24}
                // width={50}
              />
            </MDButton>
          </MDBox>
        ) : fileUpload.file_uploaded_error == true ? (
          <>
            <MDBox className="attachFileText fileUploadError">
              <MDBox sx={{ display: "flex", alignItems: "center" }}>
                {/* <UploadFileIcon className="uploadIcon2" /> */}

                <MDBox className="file-icon-sec">
                  <Image
                    //className="attachIcon"
                    src={fileUploadErrorIcon}
                    alt="attachedIcon"
                    height={48}
                    // width={50}
                  />
                </MDBox>

                <MDTypography
                  className="fileName"
                  sx={{ color: "#ff0000 !important" }}
                >
                  Upload Failed
                </MDTypography>
              </MDBox>

              <MDButton onClick={onRemoveFile} className="removeBtn">
                <Image
                  className="attachIcon"
                  src={fileDeleteBtn}
                  alt="attachedIcon"
                  height={24}
                  // width={50}
                />
              </MDButton>
            </MDBox>
            <MDTypography variant="span" sx={{ fontSize: "13px" }}>
              Note:- {fileErrorMsg}
            </MDTypography>
          </>
        ) : (
          <MDBox>
            <MDBox className={`fileUploadBox`}>
              <MDBox className="icon">
                {/* <UploadFileIcon className="uploadIcon" /> */}

                <input
                  type="file"
                  className="labelFileUpload"
                  onChange={onSelectFile}
                  onDrop={onSelectFile}
                />
              </MDBox>
              <MDBox className="paragraph">
                <MDTypography className="para1">
                  Drag files here or
                  <MDTypography
                    variant="span"
                    sx={{ color: "#ff0000", cursor: "pointer" }}
                  >
                    &nbsp;Upload
                  </MDTypography>{" "}
                </MDTypography>
                {/* <MDTypography className="para2">{filetypetext}</MDTypography> */}
              </MDBox>
            </MDBox>
            <MDTypography className="para2">{filetypetext}</MDTypography>
          </MDBox>
        )}
      </MDBox>
    </>
  );
}

export default Fileupload;
