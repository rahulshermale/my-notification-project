import { api } from "./config/axiosConfig";
import { defineCancelApiObject } from "./config/axiosUtils";

export const AuthAPI = {
    postRegister: async (register, cancel=false) => {
        console.log("userregistrationapi");
        const response = await api.request({
            url: "digiapp/registration",
            method: "POST",
            responseType: 'json',
            headers:{Authorization:`Bearer ${JSON.parse(localStorage.getItem('fbtoken'))}`},
            data: register,
            signal: cancel ? cancelApiObject[this.get.name].handleRequestCancellation().signal : undefined
        });
        console.log(response.data+"authApi Page");
    return response.data;
    },
    postSubmitRegister: async (register, cancel=false) => {
        console.log("user Submited api");
        const response = await api.request({
            url: "digiapp/register/"+ register.emp_id,
            method: "PATCH",
            responseType: 'json',
            headers:{Authorization:`Bearer ${JSON.parse(localStorage.getItem('fbtoken'))}`},
            data: register,
            signal: cancel ? cancelApiObject[this.get.name].handleRequestCancellation().signal : undefined
        });
        console.log(response.data+"authApi Page");
    return response.data;
    },

    
    

    postLogin: async (login, cancel = false) => {
        const response = await api.request({
            url: "digiapp/login",
            method: "POST",
            data: login,
            signal: cancel ? cancelApiObject[this.get.name].handleRequestCancellation().signal : undefined
        });

        return response.data;
    },


    postVerifyOtp: async (otp, cancel = false) => {
        const response = await api.request({
            url: "digiapp/otp",
            method: "POST",
            data: otp,
            signal: cancel ? cancelApiObject[this.get.name].handleRequestCancellation().signal : undefined
        });

        return response.data;
    },

    postForgotPassword: async (otp, cancel = false) => {
        const response = await api.request({
            url: "digiapp/forgot_password ",
            method: "POST",
            data: otp,
            signal: cancel ? cancelApiObject[this.get.name].handleRequestCancellation().signal : undefined
        });

        return response.data;
    },

    postResetPasswordEmailOTP: async (otp, cancel = false) => {
        const response = await api.request({
            url: "digiapp/reset_password_email_otp_check ",
            method: "POST",
            data: otp,
            signal: cancel ? cancelApiObject[this.get.name].handleRequestCancellation().signal : undefined
        });

        return response.data;
    },

    postResetPassword: async (otp, cancel = false) => {
        const response = await api.request({
            url: "digiapp/password_reset",
            method: "POST",
            data: otp,
            signal: cancel ? cancelApiObject[this.get.name].handleRequestCancellation().signal : undefined
        });

        return response.data;
    },

    postChangePassword: async (otp, cancel = false) => {
        const response = await api.request({
            url: "digiapp/change_password",
            method: "POST",
            data: otp,
            signal: cancel ? cancelApiObject[this.get.name].handleRequestCancellation().signal : undefined
        });

        return response.data;
    },
  
   

    getExtentionList: async (cancel = false) => {
        const response = await api.request({
            url: "digiapp/extension_list",
            method: "GET",
            headers: { 'Authorization': `Bearer ${JSON.parse(localStorage.getItem('fbToken'))}` },
            signal: cancel ? cancelApiObject[this.get.name].handleRequestCancellation().signal : undefined
        });

        return response.data;
    },
    postLogout: async (cancel = false) => {
        const response = await api.request({
            url: "digiapp/logout",
            method: "GET",
            headers:  { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
            signal: cancel ? cancelApiObject[this.get.name].handleRequestCancellation().signal : undefined
        });
           
        return response.data;
    }
}

const cancelApiObject = defineCancelApiObject(AuthAPI);