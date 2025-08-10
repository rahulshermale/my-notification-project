import React, { useEffect } from "react";
import Input from "../../Components/Input";
import { toast, ToastContainer } from "react-toastify";
import Loader from "../../Components/Loader";
import { useNavigate } from "react-router-dom";
import { DASHBOARD_HOME, LOGIN, REGISTER } from "../../Components/navigation/Constant";
import OtpInput from "../../Components/OtpInput";
import { AuthAPI } from "../../apis/authAPI";

const VerifyOtp = () => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const [employee, setEmployee] = React.useState<any>(
    localStorage.getItem("regsiteredUser")
      ? JSON.parse(localStorage.getItem("regsiteredUser") || "")
      : null
  );

  const [otp, setOtp] = React.useState("");
  const [otpEmail, setOtpEmail] = React.useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!otpEmail) {
      return toast.error("Please fill all the details");
    }

    try {
      setLoading(true);
      console.log(employee);
      const data = await AuthAPI.postVerifyOtp({
        emp_shadow_id: employee?.emp_shadow_id,
        // "mobile_otp": Number(otp),
        email_otp: Number(otpEmail),
      });

      if (data.success) {
        toast.success("user registered successfully, login to continue");
        localStorage.setItem("user", JSON.stringify(employee));
        localStorage.setItem("token", data.data.token.access);
        localStorage.setItem("refreshToken", data.data.token.access);
        localStorage.setItem("user", JSON.stringify(employee));
        localStorage.setItem("emp_id", employee?.emp_id);

        setTimeout(() => {

          navigate(REGISTER);
          // navigate(LOGIN);
        }, 2000);
      }
    } catch (error: any) {
      const errMsg =
        error?.response?.data?.message ||
        error?.message ||
        "something went wrong";
      console.log(errMsg);
      return toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (otpEmail.length === 4) {
      handleLogin();
    }
  }, [otpEmail]);

  return (
    <div className="min-h-[100vh] container py-[30px] mx-auto flex flex-col items-center">
      <div className="bg-[#ffffff] py-[30px] px-[20px] mx-auto">
        <ToastContainer />
        {loading && <Loader />}
        <div className="grid grid-cols-3 border border-[#D9D9D9] w-[1336px] rounded-[24px] shadow-md">
          <div className="col-span-2  opacity-[90%] rounded-[24px] py-[150px]">
            <div className="flex gap-2 flex-col justify-center items-center text-center h-[100%]">
              <h1 className="font-bold text-center text-[32px] font-semibold">Verify OTP</h1>
              <h3 className="text-center text-xl font-semibold mt-[30px]">
                Enter Your OTP
              </h3>
              <div className="flex flex-col gap-[10px] w-[70%] mt-[30px] mx-auto">
                <p className="text-semibold text-center text-[#000]/[0.5]">
                  OTP has been sent to your email id{" "}
                </p>
                <div
                  className={"mt-[15px] flex items-center justify-center flex-col"}
                >
                  <label className="text-[#333333] opacity-70 font-semibold text-[16px]">
                    Enter Email OTP
                  </label>
                  <OtpInput
                    value={otpEmail}
                    valueLength={4}
                    onChange={(value) => setOtpEmail(value)}
                  />
                </div>
              </div>
              <button
                className="mt-4 text-[16px] w-[240px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[6px] rounded-full font-semibold"
                onClick={() => {
                  handleLogin();
                }}
              >
                Verify
              </button>
            </div>
          </div>
          <div className="col-span-1 bg-[#D9D9D9] rounded-r-[24px]">
            <div className="flex gap-2 flex-col justify-center items-center text-center h-[100%]">
              <img src="/assets/logonobg.png" alt=""
                className="h-[70px] object-contain "
              />
              <h1 className="font-bold text-center text-[32px] font-semibold">
                Welcome Back!
              </h1>

              <p className="text-[16px]">Step back into a world of organized tasks <br />and clear goals</p>
              <button className="mt-4 text-[16px] w-[240px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[6px] rounded-full font-semibold"
                onClick={() => {
                  navigate(LOGIN);
                }}
              >
                LOGIN
              </button>
            </div>
          </div>
        </div>
        {/* <div className="flex flex-col gap-[10px] card w-[40%] shadow-[0px_0px_8px_rgba(0,0,0,0.1)] bg-[#ffffff] py-[50px] px-[20px] rounded-[8px]  mx-auto">
          <h1 className="text-center text-blue-500 text-3xl font-bold">
            VERIFY OTP
          </h1>
          <h3 className="text-center text-xl font-semibold mt-[30px]">
            Enter Your OTP
          </h3>
          <div className="flex flex-col gap-[10px] w-[70%] mt-[30px] mx-auto">
            <p className="text-semibold text-center text-[#000]/[0.5]">
              OTP has been sent to your email id{" "}
            </p>
            <div
              className={"mt-[15px] flex items-center justify-center flex-col"}
            >
              <label className="text-[#333333] opacity-70 font-semibold text-[16px]">
                Enter Email OTP
              </label>
              <OtpInput
                value={otpEmail}
                valueLength={4}
                onChange={(value) => setOtpEmail(value)}
              />
            </div>
          </div>

          <button
            className="bg-blue-500 text-[#fff] text-[14px] px-[45px] mx-auto font-semibold rounded-[12px] py-[8px] mt-[15px]"
            onClick={() => {
              handleLogin();
            }}
          >
            Verify
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default VerifyOtp;
