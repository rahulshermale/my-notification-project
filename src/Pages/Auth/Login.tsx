import React, { useEffect } from "react";
import Input from "../../Components/Input";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  DASHBOARD_HOME,
  FORGOT,
  CHANGE_PASSWORD,
} from "../../Components/navigation/Constant";
import { REGISTER } from "../../Components/navigation/Constant";
import { AuthAPI } from "../../apis/authAPI";
import { EMAIL_REGEX } from "../../constants/regex";
import Loader from "../../Components/Loader";
const initialErrorState = {
  error: false,
  msg: "",
};

const Trial = () => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const [formErr, setFormErr] = React.useState({
    email: initialErrorState,
    password: initialErrorState,
  });

  const navigate = useNavigate();

  const str = localStorage.getItem("user_name");
  console.log(str);
  const handleLogin = async () => {
    if (!email || !password) {
      
      return toast.error("Please fill all the details", {
        position: "top-right",
        autoClose: 5000,
        closeOnClick: true,
      });
    }

    try {
      setLoading(true);
      const data = await AuthAPI.postLogin({ username: email, password });

      if (data.success) {
        if (data.data?.is_emp_created === false) {
          navigate(CHANGE_PASSWORD + "?email=" + email);
          return;
        }

        console.log(data);
        toast.success(data.message || "User logged in successfully");
        localStorage.setItem("token", data.data.token.access);
        localStorage.setItem("refreshToken", data.data.token.access);
        localStorage.setItem("user", JSON.stringify(data.data.emp_details));
        localStorage.setItem("emp_id", data.data.emp_details?.emp_id);
        localStorage.setItem("access_id", data.data.emp_details?.access_id);

        navigate(DASHBOARD_HOME);
      }
    } catch (error: any) {
      console.log("here");
      const errMsg =
        error?.response?.data?.message ||
        error?.message ||
        "something went wrong";
      console.log(errMsg);
      return toast.error(errMsg, {
        position: "top-right",
        autoClose: 5000,
        closeOnClick: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    if (name === "email") {
      setEmail(value);
    } else if (name === "password") {
      setPassword(value);
    }
  };

  const validate = (e: any) => {
    const { name, value } = e.target;

    if (name === "email") {
      if (!value) {
        setFormErr((prev: any) => ({
          ...prev,
          email: {
            error: true,
            msg: "Please enter email",
          },
        }));
      } else if (!EMAIL_REGEX.test(email)) {
        setFormErr((prev: any) => ({
          ...prev,
          email: {
            error: true,
            msg: "Please enter valid email",
          },
        }));
      } else {
        setFormErr((prev: any) => ({ ...prev, email: initialErrorState }));
      }
    } else if (name === "password") {
      if (!value) {
        setFormErr((prev: any) => ({
          ...prev,
          password: {
            error: true,
            msg: "Please enter password",
          },
        }));
      } else {
        setFormErr((prev: any) => ({ ...prev, password: initialErrorState }));
      }
    }
  };

  useEffect(() => {
    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  });

  const handleKeyPress = (event: any) => {
    if (event.keyCode === 13) {
      handleLogin();
    }
  };

  return (
    <div>
      <div className="min-h-[100vh] container py-[30px] mx-auto flex flex-col items-center justify-center">
        <ToastContainer />

        {loading && <Loader />}

        <div className="bg-[#ffffff] px-[20px] mx-auto">
          <div className="grid grid-cols-3 border border-[#D9D9D9] w-[1336px] rounded-[24px] shadow-md">
            <div className="col-span-1 bg-[#D9D9D9] opacity-[90%] rounded-l-[24px]">
              <div className="flex gap-2 flex-col justify-center items-center text-center h-[100%]">
                <h1 className="font-bold text-center text-[32px] font-semibold">
                  Hello!
                </h1>
                <p className="text-[16px]">
                  Kickstart your productivity journey today!
                </p>
                <button
                  className="mt-4 text-[16px] w-[240px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[6px] rounded-full font-semibold"
                  onClick={() => {
                    navigate(REGISTER);
                  }}
                >
                  CREATE ACCOUNT
                </button>
              </div>
            </div>
            <div className="col-span-2 m-auto py-[128px]">
              <div className="flex gap-2 flex-col items-center">
                <img
                  src="/assets/logo 1.png"
                  alt=""
                  className="h-[70px] object-contain "
                />
                <p className="text-[#333333] text-[26px] font-semibold">
                  Log in
                </p>
                <div>
                  <label
                    htmlFor=""
                    className="text-#666666 text-[14px] opacity-70"
                  >
                    Your email
                  </label>
                  <Input
                    name="email"
                    type="email"
                    className="bg-[#ffff] rounded-[12px] h-full w-[380px] border-[#666666] focus:outline-none"
                    handleChange={handleChange}
                    onBlur={validate}
                    value={email}
                    errTxt={formErr?.email?.msg}
                  />
                </div>
                <div>
                  <label
                    htmlFor=""
                    className="text-#666666 text-[14px] opacity-70"
                  >
                    Your password
                  </label>
                  <Input
                    name="password"
                    type="password"
                    className="bg-[#ffff] rounded-[12px] h-full w-[380px] border-[#666666] focus:outline-none"
                    handleChange={handleChange}
                    value={password}
                    onBlur={validate}
                    errTxt={formErr?.password?.msg}
                  />
                </div>
                <div className="flex ml-auto">
                  <p
                    className="text-right underline cursor-pointer text-[#111111]"
                    onClick={() => {
                      navigate(FORGOT);
                    }}
                  >
                    Forgot Password?
                  </p>
                </div>
                <button
                  className="mt-4 text-[16px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[6px] w-[240px] rounded-full font-semibold"
                  onClick={() => {
                    handleLogin();
                  }}
                >
                  LOGIN
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trial;
