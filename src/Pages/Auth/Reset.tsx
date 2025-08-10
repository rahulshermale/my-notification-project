import React, { useEffect } from 'react'
import Input from '../../Components/Input'
import { toast, ToastContainer } from 'react-toastify'
import Loader from '../../Components/Loader'
import { useNavigate } from 'react-router-dom'
import { FORGOT, REGISTER, LOGIN } from '../../Components/navigation/Constant'
import { EMAIL_REGEX } from '../../constants/regex'
import axios from 'axios';
import { AuthAPI } from '../../apis/authAPI'


const initialErrorState = {
    error: false,
    msg: ''
}

const ResetPassword = () => {
    const [newpassword, setNewPassword] = React.useState('')
    const [confirmpassword, setConfirmPassword] = React.useState('')
    const [email, setEmail] = React.useState('')
    const [formErr, setFormErr] = React.useState({
        password: initialErrorState
    })

    const [loading, setLoading] = React.useState(false)

    const navigate = useNavigate()

    const handleSubmit = async (e: any) => {

        if (!newpassword || !confirmpassword) {
            return toast.error('Please fill all the details', {
                position: "top-right",
                autoClose: 5000,
                closeOnClick: true,
            });
        }

        if (newpassword !== confirmpassword) {
            return toast.error('Password does not match')
        }

        try {
            setLoading(true)
            const data = await AuthAPI.postResetPassword({ new_password: newpassword, email: email })
            if (data.success) {
                toast.success(data.message);
                sessionStorage.removeItem('passwordReset')
                navigate(LOGIN)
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
        const email = sessionStorage.getItem('passwordReset')
        if (!email) {
            navigate(FORGOT)
            toast.error("something went wrong")
            return
        }

        setEmail(String(email))
    }, [])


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
                                >
                                    CREATE ACCOUNT
                                </button>
                            </div>
                        </div>
                        <div className="col-span-2 m-auto py-[160px]">
                            <div className="flex gap-2 flex-col items-center">
                                <img src="/assets/logo 1.png" alt=""
                                    className="h-[70px] object-contain "
                                />
                                <p className="text-[#333333] text-[26px] font-semibold">Reset your Password</p>
                                <div>
                                    <label htmlFor="" className="text-[#666666] text-[14px] opacity-70">New Password</label>
                                    <Input name="newpassword" type="password" className="bg-[#F4F4F4] rounded-[12px] w-[380px]" handleChange={(e: any) => setNewPassword(e.target.value)} value={newpassword} errTxt={formErr?.password?.msg} />
                                    <label htmlFor="" className="text-[#666666] text-[14px] opacity-70">Confirm Password</label>
                                    <Input name="confirmpassword" type="password" className="bg-[#F4F4F4] rounded-[12px] w-[380px]" handleChange={(e: any) => setConfirmPassword(e.target.value)} value={confirmpassword} errTxt={formErr?.password?.msg} />
                                </div>
                                <p className='text-center hover:underline cursor-pointer' onClick={() => { navigate(LOGIN) }} >Back to Login</p>
                                <button className="mt-4 text-[16px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[6px] rounded-full font-semibold"
                                    onClick={(e: any) => handleSubmit(e)}
                                >Submit</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ResetPassword 