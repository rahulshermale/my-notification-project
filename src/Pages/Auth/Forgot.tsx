import React, { useState, useEffect } from 'react'
import Input from '../../Components/Input'
import { toast, ToastContainer } from 'react-toastify'
import Loader from '../../Components/Loader'
import { useNavigate } from 'react-router-dom'
import { LOGIN, REGISTER } from '../../Components/navigation/Constant'
import { EMAIL_REGEX } from '../../constants/regex'
import OtpInput from '../../Components/OtpInput'
import { AuthAPI } from '../../apis/authAPI'
import { RESET } from '../../Components/navigation/Constant'


const initialErrorState = {
    error: false,
    msg: ''
}

const ForgotPassword = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [emailSent, setEmailSent] = useState(false)
    const [otp, setOtp] = useState('')

    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: any) => {

        if (!email) {
            return toast.error('Please fill all the details', {
                position: "top-right",
                autoClose: 5000,
                closeOnClick: true,
            });
        }

        try {
            setLoading(true)
            const data = await AuthAPI.postForgotPassword({ email })

            if (data.success) {
                setEmailSent(true);
                toast.success(data.message);
            }

        } catch (error: any) {
            console.log('here')
            const errMsg = error?.response?.data?.message || error?.message || "something went wrong"
            console.log(errMsg)
            return toast.error(errMsg, {
                position: "top-right",
                autoClose: 5000,
                closeOnClick: true,
            });
        } finally {
            setLoading(false)
        }
    }


    const submitOtp = async () => {

        if (!otp) {
            return toast.error('Please fill all the details', {
                position: "top-right",
                autoClose: 5000,
                closeOnClick: true,
            });
        }

        try {
            setLoading(true)
            const data = await AuthAPI.postResetPasswordEmailOTP({ email, email_otp: Number(otp) })

            if (data.success) {
                toast.success(data.message);
                sessionStorage.setItem('passwordReset', email)
                navigate(RESET)
            }

        } catch (error: any) {
            console.log('here')
            const errMsg = error?.response?.data?.message || error?.message || "something went wrong"
            console.log(errMsg)
            return toast.error(errMsg, {
                position: "top-right",
                autoClose: 5000,
                closeOnClick: true,
            });
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (otp.length === 4) {
            submitOtp();
        }
    }, [otp]);


    // Forgot
    return (
        <div className='bg-[#F4F4F496]'>
            <ToastContainer />
            {
                loading && <Loader />
            }
            <div className='min-h-[100vh] container py-[30px] mx-auto flex flex-col items-center justify-center'>
                <div className="bg-[#ffffff] mx-auto rounded-[24px]">
                    <div className="grid grid-cols-3 border border-[#D9D9D9] w-[1336px] rounded-[24px] shadow-md">
                        <div className="col-span-1 bg-[#D9D9D9] opacity-[90%] rounded-l-[24px]">
                            <div className="flex gap-2 flex-col justify-center items-center text-center h-[100%]">
                                <h1 className="font-bold text-center text-[32px] font-semibold">
                                    Hello!
                                </h1>
                                <p className="text-[16px]">Add your details & <br />Manage your work easily</p>
                                <button className="mt-4 text-[16px] w-[240px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[6px] rounded-full font-semibold"
                                    onClick={() => {
                                        navigate(REGISTER);
                                    }}>
                                    CREATE ACCOUNT
                                </button>
                            </div>
                        </div>
                        <div className="col-span-2 m-auto py-[190px]">
                            <div className="flex gap-2 flex-col items-center">
                                <img src="/assets/logo 1.png" alt=""
                                    className="h-[70px] object-contain "
                                />
                                <p className="text-[#333333] text-[26px] font-semibold">Reset Password?</p>
                                <div>
                                    <label htmlFor="" className="text-[#666666] text-[14px] opacity-70">Your email</label>
                                    <Input
                                        name="email"
                                        type="email"
                                        className="bg-[#ffff] rounded-[12px] h-full w-[380px] border-[#666666] focus:outline-none"
                                        handleChange={(e: any) => setEmail(e.target.value)}
                                    />
                                    {
                                        emailSent ? <>
                                            < OtpInput value={otp} valueLength={4} onChange={(value) => setOtp(value)} />
                                        </> : null
                                    }
                                </div>
                                {
                                    !emailSent ? <button className="mt-4 text-[16px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[6px] w-[240px] rounded-full font-semibold" onClick={(e: any) => handleSubmit(e)}
                                    >Reset Password</button> : <button className="mt-4 text-[16px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[6px] w-[240px] rounded-full font-semibold" onClick={(e: any) => submitOtp()}
                                    >Submit OTP</button>

                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default ForgotPassword 