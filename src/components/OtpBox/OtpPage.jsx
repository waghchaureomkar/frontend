"use client";
import MDBox from "@/components/MDBox";
import MDButton from "@/components/MDButton";
import MDTypography from "@/components/MDTypography";
import OtpBox from "@/components/OtpBox/OtpBox";
import { commonApiFunction } from "@/services/commonApiFunction";
import { Card } from "@mui/material";
import { useState } from "react";
const OtpPage = ({ emailId, btn1, btn2, btn1text, btn2text, username,resendType }) => {

    // States Variables ------Omkar Waghchaure ==============================>>>

    const [otp, setOtp] = useState("");

    // api calling ====================================================>>>

    const onsubmit = async (otp) => {
        btn1 && btn1(otp)
    };
    const resendsubmit = async () => {
        try {
            let finalPayload = {
                username: username,
                eventType: resendType,
            };
            const request = { key: "hhggffj", payload: finalPayload };
            const res = await commonApiFunction(request);
        } catch (error) {
            console.error("=====error::", error);
        }

    };

    // Ui Section -====================================================>>>

    return (
        <MDBox
            className="formSec"
        >
            <Card variant="outlined" sx={{ padding: "25px" }}>
                <MDBox ml={1} mb={1} lineHeight={1.1}>
                    <MDTypography
                        variant="h6"
                        color="#323131"
                        fontSize="18px"
                    >
                        OTP sent on {emailId}
                    </MDTypography>
                </MDBox>
                <OtpBox otplength={6} onChange={(e, value) => setOtp(value)} resendOtpClick={(e) => { resendsubmit() }} />
                {/* ----------------- Close button------------------- */}
                <MDBox
                    display="flex"
                    justifyContent={"end"}
                    sx={{ gap: "15px" }}
                    alignItems="center"
                    mt={3.5}
                    className="submitFooterDmo">
                    {btn2 && <MDButton
                        variant="outlined"
                        color="black"
                        sx={{ width: "100px" }}
                        onClick={btn2}
                    >
                        {btn2text}
                    </MDButton>}
                    {btn1 && <MDButton
                        variant="contained"
                        color="mainColor"
                        disabled={otp?.length < 6}
                        sx={{ width: "100px" }}
                        onClick={() => { onsubmit(otp) }}
                    >
                        {btn1text}
                    </MDButton>}
                </MDBox>
            </Card>
        </MDBox>
    );
};

export default OtpPage;
