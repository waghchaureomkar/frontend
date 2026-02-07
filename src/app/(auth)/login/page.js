"use client";
import OtpPage from "@/components/OtpBox/OtpPage";
import { EVENT_TYPE } from "@/lib/constants";
import { useState } from "react";
import LoginPage from "./LoginPage";
import { commonApiFunction } from "@/services/commonApiFunction";
import { useRouter } from "next/navigation";
import { setUserDetails } from "@/store/slice/login";
import { useDispatch } from "react-redux";

function Login() {
  // states variables --- Omkar Waghchaure ---------------------------------------------->>>
  const router = useRouter();
  const dispatch = useDispatch();
  const [isOtp, setIsOtp] = useState(false);
  const [data, setData] = useState({});

  // api calling -------------------------------------------------------------->>>

  const verifyOtp = async (otp) => {
    try {
      let finalPayload = {
        username: data?.username,
        otp: otp,
        eventType: EVENT_TYPE?.login,
      };
      const request = { key: "efefehq", payload: finalPayload };
      const res = await commonApiFunction(request);
      const { statusCode, response, status } = res?.data;
      if (statusCode == 200 && status == "SUCCESS") {
        setData({ ...response, ...data });
        dispatch(setUserDetails({ userDetails: response }));
        localStorage.setItem("token", response?.token);
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("=====error::", error);
    }
  };

  // UI Parts ---------------------------------------------------------------->>>

  return (
    <>
      {isOtp ? (
        <OtpPage
          btn1={verifyOtp}
          btn1text="Submit"
          btn2={() => {
            setIsOtp(false);
            setData({});
          }}
          btn2text="Back"
          emailId={data?.username}
          username={data?.username}
          resendType={EVENT_TYPE?.loginResend}
        />
      ) : (
        <LoginPage setIsOtp={setIsOtp} setData={setData} />
      )}
    </>
  );
}

export default Login;
