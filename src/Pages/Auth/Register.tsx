import React, { useEffect, useState } from "react";
import { Select } from "antd";
import Input from "../../Components/Input";
import { useNavigate } from "react-router-dom";
import {
  DASHBOARD_HOME,
  LOGIN,
  VERIFY_OTP,
} from "../../Components/navigation/Constant";
import { toast, ToastContainer } from "react-toastify";
import { AuthAPI } from "../../apis/authAPI";
import Loader from "../../Components/Loader";
import { EMAIL_REGEX } from "../../constants/regex";
import { PHONE_REGEX } from "../../constants/regex";
import { Checkbox } from "antd";
import type { CheckboxChangeEvent } from "antd/es/checkbox";
import Dashboard from "../Dashboard";
import { DashboardAPI } from "../../apis/dashboardapi";

const initialErrorState = {
  error: false,
  msg: "",
};

const initialData = {
  email: "",
  password: "",
  phone: "",
  user_name: "",
  confirm_password: "",
  company: "",
  business_types: "",
  country: "",
  time_zone: "",
};

const Register = () => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [formData, setFormData] = useState(initialData);
  const { Option } = Select;
  const [extention, setExtention] = useState([]);
  const [selectedCountryCode, setSelectedCountryCode] = useState<string | null>(
    null
  );
  const navigate = useNavigate();
  const [checkbox, setCheckbox] = useState(false);
  const [userlog, setUserlog] = useState(false);

  useEffect(() => {
    localStorage.setItem("user_id", "1");
    localStorage.setItem("user_name", "Rahul Shermale");

    const str = localStorage.getItem("user_name");
    console.log(str);
    if (str) {
      setUserlog(true);
    }
  }, []);

  // console.log(userlog);
  const handleLogin = async () => {
    if (
      !formData.email ||
      !formData.password ||
      !formData.user_name ||
      !formData.confirm_password
    ) {
      return toast.error("Please fill all the fields");
    }

    if (checkbox === false && userlog == false) {
      return toast.error("Please accept the terms & Condition ");
    }

    if (validateSubmit()) {
      return toast.error("Please fill all the details correctly");
    }

    try {
      setLoading(true);
      const data = await AuthAPI.postRegister({
        user_name: formData.user_name,
        email: formData.email,
        password: formData.password,
        confirm_password: formData.confirm_password,
        // comp_name: formData.company,
        // business_types: formData.business_types,
        // country: formData.country,
        // time_zone: formData.time_zone,
      });
      console.log(data.success + "Success Message");
      console.log("Success Message");

      navigate(VERIFY_OTP);
      if (data.success) {
        toast.success(data.message);
        localStorage.setItem(
          "regsiteredUser",
          JSON.stringify(data.data.values)
        );
      } else {
        toast.error("something went wrong");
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
        // autoClose: 5000,
        closeOnClick: true,
      });
    } finally {
      // navigate(VERIFY_OTP);
      setLoading(false);
    }
  };
  /******************************************************************** */

  const handleSubmite = async () => {
    if (
      !formData.user_name ||
      !formData.company ||
      !formData.business_types ||
      !formData.country
      // !formData.email ||
      // !formData.confirm_password
    ) {
      return toast.error("Please fill all the fields");
    }

    if (validateSubmit()) {
      return toast.error("Please fill all the details correctly");
    }

    try {
      setLoading(true);
      const str = localStorage.getItem("user_id");
      const num = Number(str);
      const data = await AuthAPI.postSubmitRegister({
        user_id: num,
        user_name: formData.user_name,
        // email: formData.email,
        comp_name: formData.company,
        // password: formData.password,
        // confirm_password: formData.confirm_password,
        business_types: formData.business_types,
        country: formData.country,
        time_zone: formData.time_zone,
      });
      console.log(data.success + "Success Message");
      console.log("Success Message");

      // navigate(VERIFY_OTP);
      // navigate(DASHBOARD_HOME);
      // navigate(LOGIN);

      if (data.success) {
        toast.success(data.message);


        console.log(data);
        toast.success(data.message || "User Added successfully");
        localStorage.setItem("token", data.data.token.access);
        localStorage.setItem("refreshToken", data.data.token.access);
        localStorage.setItem("user", JSON.stringify(data.data.emp_details));
        localStorage.setItem("emp_id", data.data.emp_details?.emp_id);
        localStorage.setItem("access_id", data.data.emp_details?.access_id);

        navigate(DASHBOARD_HOME);

        localStorage.setItem(
          "regsiteredUser",
          JSON.stringify(data.data.values)
        );
      } else {
        toast.error("something went wrong");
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
        // autoClose: 5000,
        closeOnClick: true,
      });
    } finally {
      // navigate(VERIFY_OTP);
      setLoading(false);
    }
  };

  /****************************************************************** */
  // const getExtention = async () => {
  //   try {
  //     const data = await AuthAPI.getExtentionList()
  //     if (data.success) {
  //       setExtention(data?.data?.extension.map((item: any) => ({ label: item, value: item })))
  //     }
  //   } catch (error: any) {
  //     console.log('here')
  //     const errMsg = error?.response?.data?.message || error?.message || "something went wrong"
  //     console.log(errMsg)
  //     return toast.error(errMsg, {
  //       position: "top-right",
  //       // autoClose: 5000,
  //       closeOnClick: true,
  //     });
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const [formErr, setFormErr] = useState({
    user_name: initialErrorState,
    email: initialErrorState,
    company: initialErrorState,
    password: initialErrorState,
    confirm_password: initialErrorState,
    business_types: initialErrorState,
    country: initialErrorState,
    time_zone: initialErrorState,
  });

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
      } else if (!EMAIL_REGEX.test(value)) {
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
    } else if (name === "user_name") {
      if (!value) {
        setFormErr((prev: any) => ({
          ...prev,
          user_name: {
            error: true,
            msg: "Please enter user name",
          },
        }));
      } else {
        setFormErr((prev: any) => ({ ...prev, user_name: initialErrorState }));
      }
    } else if (name == "confirm_password") {
      if (!value) {
        setFormErr((prev: any) => ({
          ...prev,
          confirm_password: {
            error: true,
            msg: "Please enter confirm password",
          },
        }));
      } else if (value != formData.password) {
        setFormErr((prev: any) => ({
          ...prev,
          confirm_password: {
            error: true,
            msg: "Password and confirm password should be same",
          },
        }));
      } else {
        setFormErr((prev: any) => ({
          ...prev,
          confirm_password: initialErrorState,
        }));
      }
    } else if (name == "password") {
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
    } else if (name == "business_types") {
      if (!value) {
        setFormErr((prev: any) => ({
          ...prev,
          business_types: {
            error: true,
            msg: "Please enter business type",
          },
        }));
      } else {
        setFormErr((prev: any) => ({
          ...prev,
          business_types: initialErrorState,
        }));
      }
    } else if (name == "country") {
      if (!value) {
        setFormErr((prev: any) => ({
          ...prev,
          country: {
            error: true,
            msg: "Please enter country",
          },
        }));
      } else {
        setFormErr((prev: any) => ({ ...prev, country: initialErrorState }));
      }
    }
  };

  const validateSubmit = () => {
    if (
      formErr.user_name.error ||
      // formErr.email.error ||
      // formErr.password.error ||
      // formErr.confirm_password.error ||
      formErr.business_types.error ||
      formErr.country.error
    ) {
      return true;
    }
  };

  const onChange = (e: CheckboxChangeEvent) => {
    setCheckbox(e.target.checked);
    console.log(`checked = ${e.target.checked}`);
  };

  // useEffect(() => {
  //   getExtention()
  // }, [])

  const countryDictionary = {
    Aruba: "AW",
    Afghanistan: "AF",
    Angola: "AO",
    Anguilla: "AI",
    "Åland Islands": "AX",
    Albania: "AL",
    Andorra: "AD",
    "United Arab Emirates": "AE",
    Argentina: "AR",
    Armenia: "AM",
    "American Samoa": "AS",
    Antarctica: "AQ",
    "French Southern Territories": "TF",
    "Antigua and Barbuda": "AG",
    Australia: "AU",
    Austria: "AT",
    Azerbaijan: "AZ",
    Burundi: "BI",
    Belgium: "BE",
    Benin: "BJ",
    "Bonaire, Sint Eustatius and Saba": "BQ",
    "Burkina Faso": "BF",
    Bangladesh: "BD",
    Bulgaria: "BG",
    Bahrain: "BH",
    Bahamas: "BS",
    "Bosnia and Herzegovina": "BA",
    "Saint Barthélemy": "BL",
    Belarus: "BY",
    Belize: "BZ",
    "Bolivia, Plurinational State of": "BO",
    Brazil: "BR",
    Barbados: "BB",
    "Brunei Darussalam": "BN",
    Bhutan: "BT",
    Botswana: "BW",
    "Central African Republic": "CF",
    Canada: "CA",
    "Cocos (Keeling) Islands": "CC",
    Switzerland: "CH",
    Chile: "CL",
    China: "CN",
    "Côte d'Ivoire": "CI",
    Cameroon: "CM",
    "Congo, The Democratic Republic of the": "CD",
    Congo: "CG",
    "Cook Islands": "CK",
    Colombia: "CO",
    Comoros: "KM",
    "Cabo Verde": "CV",
    "Costa Rica": "CR",
    Cuba: "CU",
    Curaçao: "CW",
    "Christmas Island": "CX",
    "Cayman Islands": "KY",
    Cyprus: "CY",
    Czechia: "CZ",
    Germany: "DE",
    Djibouti: "DJ",
    Dominica: "DM",
    Denmark: "DK",
    "Dominican Republic": "DO",
    Algeria: "DZ",
    Ecuador: "EC",
    Egypt: "EG",
    Eritrea: "ER",
    "Western Sahara": "EH",
    Spain: "ES",
    Estonia: "EE",
    Ethiopia: "ET",
    Finland: "FI",
    Fiji: "FJ",
    "Falkland Islands (Malvinas)": "FK",
    France: "FR",
    "Faroe Islands": "FO",
    "Micronesia, Federated States of": "FM",
    Gabon: "GA",
    "United Kingdom": "GB",
    Georgia: "GE",
    Guernsey: "GG",
    Ghana: "GH",
    Gibraltar: "GI",
    Guinea: "GN",
    Guadeloupe: "GP",
    Gambia: "GM",
    "Guinea-Bissau": "GW",
    "Equatorial Guinea": "GQ",
    Greece: "GR",
    Grenada: "GD",
    Greenland: "GL",
    Guatemala: "GT",
    "French Guiana": "GF",
    Guam: "GU",
    Guyana: "GY",
    "Hong Kong": "HK",
    Honduras: "HN",
    Croatia: "HR",
    Haiti: "HT",
    Hungary: "HU",
    Indonesia: "ID",
    "Isle of Man": "IM",
    India: "IN",
    "British Indian Ocean Territory": "IO",
    Ireland: "IE",
    "Iran, Islamic Republic of": "IR",
    Iraq: "IQ",
    Iceland: "IS",
    Israel: "IL",
    Italy: "IT",
    Jamaica: "JM",
    Jersey: "JE",
    Jordan: "JO",
    Japan: "JP",
    Kazakhstan: "KZ",
    Kenya: "KE",
    Kyrgyzstan: "KG",
    Cambodia: "KH",
    Kiribati: "KI",
    "Saint Kitts and Nevis": "KN",
    "Korea, Republic of": "KR",
    Kuwait: "KW",
    "Lao People's Democratic Republic": "LA",
    Lebanon: "LB",
    Liberia: "LR",
    Libya: "LY",
    "Saint Lucia": "LC",
    Liechtenstein: "LI",
    "Sri Lanka": "LK",
    Lesotho: "LS",
    Lithuania: "LT",
    Luxembourg: "LU",
    Latvia: "LV",
    Macao: "MO",
    "Saint Martin (French part)": "MF",
    Morocco: "MA",
    Monaco: "MC",
    "Moldova, Republic of": "MD",
    Madagascar: "MG",
    Maldives: "MV",
    Mexico: "MX",
    "Marshall Islands": "MH",
    "North Macedonia": "MK",
    Mali: "ML",
    Malta: "MT",
    Myanmar: "MM",
    Montenegro: "ME",
    Mongolia: "MN",
    "Northern Mariana Islands": "MP",
    Mozambique: "MZ",
    Mauritania: "MR",
    Montserrat: "MS",
    Martinique: "MQ",
    Mauritius: "MU",
    Malawi: "MW",
    Malaysia: "MY",
    Mayotte: "YT",
    Namibia: "NA",
    "New Caledonia": "NC",
    Niger: "NE",
    "Norfolk Island": "NF",
    Nigeria: "NG",
    Nicaragua: "NI",
    Niue: "NU",
    Netherlands: "NL",
    Norway: "NO",
    Nepal: "NP",
    Nauru: "NR",
    "New Zealand": "NZ",
    Oman: "OM",
    Pakistan: "PK",
    Panama: "PA",
    Pitcairn: "PN",
    Peru: "PE",
    Philippines: "PH",
    Palau: "PW",
    "Papua New Guinea": "PG",
    Poland: "PL",
    "Puerto Rico": "PR",
    "Korea, Democratic People's Republic of": "KP",
    Portugal: "PT",
    Paraguay: "PY",
    "Palestine, State of": "PS",
    "French Polynesia": "PF",
    Qatar: "QA",
    Réunion: "RE",
    Romania: "RO",
    "Russian Federation": "RU",
    Rwanda: "RW",
    "Saudi Arabia": "SA",
    Sudan: "SD",
    Senegal: "SN",
    Singapore: "SG",
    "South Georgia and the South Sandwich Islands": "GS",
    "Saint Helena, Ascension and Tristan da Cunha": "SH",
    "Svalbard and Jan Mayen": "SJ",
    "Solomon Islands": "SB",
    "Sierra Leone": "SL",
    "El Salvador": "SV",
    "San Marino": "SM",
    Somalia: "SO",
    "Saint Pierre and Miquelon": "PM",
    Serbia: "RS",
    "South Sudan": "SS",
    "Sao Tome and Principe": "ST",
    Suriname: "SR",
    Slovakia: "SK",
    Slovenia: "SI",
    Sweden: "SE",
    Eswatini: "SZ",
    "Sint Maarten (Dutch part)": "SX",
    Seychelles: "SC",
    "Syrian Arab Republic": "SY",
    "Turks and Caicos Islands": "TC",
    Chad: "TD",
    Togo: "TG",
    Thailand: "TH",
    Tajikistan: "TJ",
    Tokelau: "TK",
    Turkmenistan: "TM",
    "Timor-Leste": "TL",
    Tonga: "TO",
    "Trinidad and Tobago": "TT",
    Tunisia: "TN",
    Turkey: "TR",
    Tuvalu: "TV",
    "Taiwan, Province of China": "TW",
    "Tanzania, United Republic of": "TZ",
    Uganda: "UG",
    Ukraine: "UA",
    "United States Minor Outlying Islands": "UM",
    Uruguay: "UY",
    "United States": "US",
    Uzbekistan: "UZ",
    "Holy See": "VA",
    "Saint Vincent and the Grenadines": "VC",
    "Venezuela, Bolivarian Republic of": "VE",
    "Virgin Islands, British": "VG",
    "Virgin Islands, U.S.": "VI",
    "Viet Nam": "VN",
    Vanuatu: "VU",
    "Wallis and Futuna": "WF",
    Samoa: "WS",
    Yemen: "YE",
    "South Africa": "ZA",
    Zambia: "ZM",
    Zimbabwe: "ZW",
  };

  const countryOptions = Object.entries(countryDictionary).map(
    ([countryName, countryCode]) => ({
      label: countryName,
      value: countryCode,
    })
  );

  const handleSelectCountry = (value: string) => {
    const selectCountryOption = countryOptions.find(
      (item) => item.value == value
    );
    setSelectedCountryCode(value);
    setFormData((prev) => ({
      ...prev,
      time_zone: value,
      country: selectCountryOption ? selectCountryOption.label : "",
    }));
  };
  console.log(countryOptions);

  const [searchText, setSearchText] = useState<string>("");
  const [selectedValue, setSelectedValue] = useState<number | undefined>(
    undefined
  );

  const businessTypes = [
    "Retail Business",
    "Service Business",
    "Manufacturing Business",
    "E-commerce Business",
    "Freelancing/Self-Employment",
    "Restaurant and Food Service",
    "Real Estate",
    "Farming and Agriculture",
    "Tech Startup",
    "Health and Wellness",
    "Entertainment and Media",
    "Transportation and Logistics",
    "Construction and Contracting",
    "Financial Services",
    "Education and Training",
    "Tourism and Hospitality",
    "Environmental and Green Businesses",
    "Import/Export Business",
    "Creative Arts and Design",
    "Franchise",
    "Nonprofit Organization",
    "Social Enterprise",
  ];
  const options = businessTypes.map((business, index) => ({
    label: business,
    value: index + 2, // You can adjust the value as needed
  }));

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const handleSelect = (value: number | undefined) => {
    setSelectedValue(value);
    setFormData({
      ...formData,
      business_types:
        options?.find((item) => item.value === value)?.label || "",
    });
  };

  const filteredOptions = options.filter((option) => {
    return option.label.toLowerCase().includes(searchText.toLowerCase());
  });

  return (
    <div>
      <div className="min-h-[100vh] container py-[30px] mx-auto flex flex-col items-center">
        <ToastContainer />
        {loading && <Loader />}
        <div className="bg-[#ffffff] py-[30px] px-[20px] mx-auto">
          <div className="grid grid-cols-3 border border-[#D9D9D9] w-[1336px]  rounded-[24px] shadow-md">
            <div className="col-span-2  opacity-[90%] rounded-[24px] py-[56px]">
              <div className="flex gap-2 flex-col justify-center items-center text-center h-[100%]">
                <h1 className="font-bold text-center text-[32px] font-semibold">
                  {userlog ? (
                    <p className="text-[#333333] text-[26px] font-semibold">
                      Submit Other Details
                    </p>
                  ) : (
                    <p className="text-[#333333] text-[26px] font-semibold">
                      {" "}
                      Create an account{" "}
                    </p>
                  )}
                </h1>
                <div className="flex flex-col text-start">
                  <label htmlFor="" className="text-[#666666] text-[14px]">
                    Full Name <span className="text-red">*</span>
                  </label>
                  <Input
                    name="user_name"
                    type="text"
                    className="bg-[#ffff] rounded-[12px] h-full w-[380px] border-[#666666] focus:outline-none"
                    handleChange={handleChange}
                    value={formData?.user_name}
                    onBlur={validate}
                  />
                </div>

                {userlog ? (
                  <></>
                ) : (
                  <>
                    <div className="flex flex-col text-start">
                      <label htmlFor="" className="text-[#666666] text-[14px]">
                        Your Email<span className="text-red">*</span>
                      </label>

                      <Input
                        name="email"
                        type="email"
                        handleChange={handleChange}
                        className="bg-[#ffff] rounded-[12px] h-full w-[380px] border-[#666666] focus:outline-none"
                        value={formData?.email}
                        onBlur={validate}
                        errTxt={formErr?.email?.msg}
                      />
                    </div>
                  </>
                )}

                {userlog ? (
                  <>
                    <div className="flex flex-col text-start">
                      <label htmlFor="" className="text-[#666666] text-[14px]">
                        Company Name
                      </label>
                      <Input
                        name="company"
                        type="text"
                        className="bg-[#ffff] rounded-[12px] h-full w-[380px] border-[#666666] focus:outline-none"
                        handleChange={handleChange}
                        value={formData?.company}
                        onBlur={validate}
                        errTxt={formErr?.company?.msg}
                      />
                    </div>
                    <div className="flex flex-col text-start">
                      <label className="text-[#666666] text-[14px]">
                        Business Type
                      </label>
                      <Select
                        className="bg-[#ffff] rounded-[4px] h-full w-[380px] border-[#666666] border"
                        showSearch
                        optionFilterProp="children"
                        onSearch={handleSearch}
                        onChange={handleSelect}
                        value={selectedValue}
                      >
                        {filteredOptions.map((option) => (
                          <Option key={option.value} value={option.value}>
                            {option.label}
                          </Option>
                        ))}
                      </Select>
                    </div>
                    <div className="flex flex-col text-start">
                      <label htmlFor="" className="text-[#666666] text-[14px]">
                        Country
                      </label>
                      <Select
                        className="bg-[#ffff] rounded-[4px] h-full w-[380px] border-[#666666] border"
                        showSearch
                        optionFilterProp="children"
                        onChange={handleSelectCountry}
                        value={selectedCountryCode}
                      >
                        {countryOptions.map((option) => (
                          <Option key={option.value} value={option.value}>
                            {option.label}
                          </Option>
                        ))}
                      </Select>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col text-start">
                      <label htmlFor="" className="text-[#666666] text-[14px]">
                        Your Password<span className="text-red">*</span>
                      </label>
                      <Input
                        name="password"
                        type="password"
                        className="bg-[#ffff] rounded-[12px] h-full w-[380px] border-[#666666] focus:outline-none"
                        handleChange={handleChange}
                        value={formData?.password}
                        onBlur={validate}
                        errTxt={formErr?.password?.msg}
                      />
                    </div>
                    <div className="flex flex-col text-start">
                      <label htmlFor="" className="text-[#666666] text-[14px]">
                        Confirm Password<span className="text-red">*</span>
                      </label>
                      <Input
                        name="confirm_password"
                        type="password"
                        className="bg-[#ffff] rounded-[12px] h-full w-[380px] border-[#666666] focus:outline-none"
                        handleChange={handleChange}
                        value={formData?.confirm_password}
                        onBlur={validate}
                        errTxt={formErr?.confirm_password?.msg}
                      />
                    </div>
                  </>
                )}

                {userlog ? (
                  <>
                    {" "}
                    <button
                      className="mt-2 text-[16px] w-[240px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[8px] rounded-full font-semibold"
                      onClick={handleSubmite}
                    >
                      Submit Details
                    </button>
                  </>
                ) : (
                  <>
                    <>
                      {" "}
                      <div className="flex items-center gap-2">
                        <Checkbox
                          className="text-[#757575]"
                          onChange={onChange}
                        >
                          <span className=" text-[#1081f3]">
                            I accept the terms & Condition
                          </span>
                        </Checkbox>
                      </div>
                      <button
                        className="mt-2 text-[16px] w-[240px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[8px] rounded-full font-semibold"
                        onClick={handleLogin}
                      >
                        CREATE ACCOUNT
                      </button>
                      <p className="text-[#757575] text-[10px]">
                        No Credit Card | Cancel Anytime
                      </p>
                    </>
                  </>
                )}
              </div>
            </div>
            <div className="col-span-1 bg-[#D9D9D9] rounded-r-[24px]">
              <div className="flex gap-2 flex-col justify-center items-center text-center h-[100%]">
                <img
                  src="/assets/logonobg.png"
                  alt=""
                  className="h-[70px] object-contain "
                />
                <h1 className="font-bold text-center text-[32px] font-semibold">
                  Welcome Back!
                </h1>

                <p className="text-[16px]">
                  Step back into a world of organized tasks <br />
                  and clear goals
                </p>
                <button
                  className="mt-4 text-[16px] w-[240px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[6px] rounded-full font-semibold"
                  onClick={() => {
                    navigate(LOGIN);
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

export default Register;
