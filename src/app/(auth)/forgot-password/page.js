"use client";
import OtpPage from "@/components/OtpBox/OtpPage";
import { EVENT_TYPE } from "@/lib/constants";
import { commonApiFunction } from "@/services/commonApiFunction";
import { useState } from "react";
import ForgotPasswordForm from "./ForgotPasswordForm";
import PasswordResetSuccess from "./PasswordResetSuccess";
import ResetPasswordForm from "./ResetPasswordForm";

/**
 * Author: Omkar Waghchaure
 */
const ForgotPassword = () => {
  // states --- Omkar Waghchaure ---------------------------------------------->>>
  const [pageType, setPageType] = useState("");
  const [data, setData] = useState({});

  // api calling -------------------------------------------------------------->>>

  const verifyOtp = async (otp) => {
    try {
      let finalPayload = {
        username: data?.email,
        otp: otp,
        eventType: EVENT_TYPE?.forgotPassword,
      };
      const request = { key: "verifyotp", payload: finalPayload };
      const res = await commonApiFunction(request);
      const { statusCode, response, status } = res?.data;
      if (statusCode == 200 && status == "SUCCESS") {
        setData({ ...response, ...data });
        setPageType("reset");
      }
    } catch (error) {
      console.error("=====error::", error);
    }
  };

  // UI Parts ---------------------------------------------------------------->>>

  const getPage = (type) => {
    switch (type) {
      case "success":
        return <PasswordResetSuccess />;
      case "reset":
        return <ResetPasswordForm setPageType={setPageType} data={data} />;
      case "otp":
        return (
          <OtpPage
            btn1={verifyOtp}
            btn1text="Submit"
            btn2={() => {
              setPageType("");
              setData({});
            }}
            btn2text="Back"
            emailId={data?.email}
            username={data?.email}
            resendType={EVENT_TYPE?.forgotResend}
          />
        );
      default:
        return (
          <ForgotPasswordForm setPageType={setPageType} setData={setData} />
        );
    }
  };

  return <>{getPage(pageType)}</>;
};

export default ForgotPassword;
