"use client";
import OtpPage from "@/components/OtpBox/OtpPage";
import { useState } from "react";
import Home from "./Home";
import SignUp from "./SignUp";
import Success from "./Success";
import { commonApiFunction } from "@/services/commonApiFunction";
import { EVENT_TYPE } from "@/lib/constants";

/**
 * Author: Omkar Waghchaure
 */
const SignUpPage = () => {
  // states --- Omkar Waghchaure ---------------------------------------------->>>
  const [pageType, setPageType] = useState("");
  const [data, setData] = useState({});

  // api calling -------------------------------------------------------------->>>

  const verifyOtp = async (otp) => {
    try {
      let finalPayload = {
        username: data?.email,
        otp: otp,
        eventType: EVENT_TYPE?.signup,
      };
      const request = { key: "gfhyyut", payload: finalPayload };
      const res = await commonApiFunction(request);
      const { statusCode, response, status } = res?.data;
      if (statusCode == 200 && status == "SUCCESS") {
        setData({ ...response, ...data });
        setPageType("signup");
      }
    } catch (error) {
      console.error("=====error::", error);
    }
  };

  // UI Parts ---------------------------------------------------------------->>>

  const getPage = (type) => {
    switch (type) {
      case "success":
        return <Success />;
      case "signup":
        return (
          <SignUp setPageType={setPageType} data={data} setData={setData} />
        );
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
            resendType={EVENT_TYPE?.signupResend}
          />
        );
      default:
        return <Home setPageType={setPageType} setData={setData} />;
    }
  };

  return <>{getPage(pageType)}</>;
};

export default SignUpPage;
