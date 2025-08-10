import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../Components/Input";
import CustomSelect from "../Components/Select/Select";
import { toast } from "react-toastify";
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { TimePicker } from 'antd';
import { Radio } from 'antd';

dayjs.extend(customParseFormat);

const onChangeTime = (time: Dayjs, timeString: string) => {
    console.log(time, timeString);
};

const AccountDetails = () => {
    const navigate = useNavigate();
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);
    const [editable, setEditable] = useState(false);

    const [editData, setEditData] = useState({});



    return (
        <div className="bg-neutral-4">
            <div className="container">
                <div className="pb-[32px]">
                    <div className="pb-[32px] gap-4 bg-[#ffff] flex flex-col rounded-[10px]">
                        <div className="flex mx-[28px] gap-4 justify-end">
                            <div className="">
                                {editable ? (
                                    <>
                                        <button
                                            className="px-[10px] py-[4px] rounded border-[1px] border-primary-4 mr-3"
                                            onClick={() => {
                                                console.log("editData", editData);
                                                // handleUpdate();
                                            }}
                                        >
                                            <i className="bi bi-save2 pr-[6px] text-primary-7"></i>
                                            <span className="text-primary-7"> Save Changes</span>
                                        </button>
                                        <button
                                            className="px-[10px] py-[4.5px] bg-linear rounded"
                                            onClick={() => setEditable(false)}
                                        >
                                            <span className="text-neutral-3"> Cancel</span>
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        className="px-[10px] py-[4.5px] bg-[#FD3798] font-semibold text-[white] border-[#cfe1df] border rounded "
                                        onClick={() => {
                                            setEditable(true);
                                            setEditData(data);
                                        }}
                                    >
                                        <span> Edit Details</span>
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="border mx-[24px] border-[#cfe1df] rounded-[16px] shadow">
                            <div className="p-[12px] bg-[#D9D9D9] rounded-t-[14px] ">
                                <h2 className="mx-[16px] text-[#FD3798] text-[16px] font-semibold">Account Details</h2>
                            </div>
                            <div className="grid grid-cols-4 gap-8 py-[12px] px-[32px]">
                                <div className="col-span-1">
                                    <Input
                                        label="Employee Name"
                                        type="text"
                                        disabled={editable ? false : true}
                                        className={
                                            editable
                                                ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                : "bg-transparent border-0 outline-0"
                                        }
                                        placeholder="Enter Name"
                                    />
                                </div>
                                <div className="col-span-1">
                                    <Input
                                        label="Email"
                                        type="email"
                                        disabled={editable ? false : true}
                                        className={
                                            editable
                                                ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                : "bg-transparent border-0 outline-0"
                                        }
                                        placeholder="Enter Email"
                                    />
                                </div>
                                <div className="col-span-1">
                                    {editable ? (
                                        <CustomSelect
                                            label="Country"
                                            disabled={editable ? false : true}
                                            inputStyle={
                                                editable
                                                    ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                    : "bg-transparent border-0 outline-0"
                                            }
                                            placeholder="Select Country"
                                            options={[
                                                {
                                                    label: "Male",
                                                    value: "male",
                                                },
                                                {
                                                    label: "Female",
                                                    value: "female",
                                                },
                                                {
                                                    label: "Other",
                                                    value: "other",
                                                },
                                            ]}

                                        />
                                    ) : (
                                        <CustomSelect
                                            label="Country"
                                            disabled={editable ? false : true}
                                            inputStyle={
                                                editable
                                                    ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                    : "bg-transparent border-0 outline-0"
                                            }
                                            placeholder="Select Country"
                                        />
                                    )}
                                </div>
                                <div className="col-span-1">
                                    {editable ? (
                                        <CustomSelect
                                            label="State"
                                            disabled={editable ? false : true}
                                            inputStyle={
                                                editable
                                                    ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                    : "bg-transparent border-0 outline-0"
                                            }
                                            placeholder="Select State"
                                            options={[
                                                {
                                                    label: "Male",
                                                    value: "male",
                                                },
                                                {
                                                    label: "Female",
                                                    value: "female",
                                                },
                                                {
                                                    label: "Other",
                                                    value: "other",
                                                },
                                            ]}

                                        />
                                    ) : (
                                        <CustomSelect
                                            label="State"
                                            disabled={editable ? false : true}
                                            inputStyle={
                                                editable
                                                    ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                    : "bg-transparent border-0 outline-0"
                                            }
                                            placeholder="Select State"
                                        />
                                    )}
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-8 py-[12px] px-[30px]">
                                <div className="col-span-1">
                                    <Input
                                        label="City"
                                        type="text"
                                        disabled={editable ? false : true}
                                        className={
                                            editable
                                                ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                : "bg-transparent border-0 outline-0"
                                        }
                                        placeholder="Enter City Name"
                                    />
                                </div>
                                <div className="col-span-1">
                                    <Input
                                        label="Address"
                                        type="text"
                                        disabled={editable ? false : true}
                                        className={
                                            editable
                                                ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                : "bg-transparent border-0 outline-0"
                                        }
                                        placeholder="Enter your address"
                                    />
                                </div>
                                <div className="col-span-1">
                                    <Input
                                        label="Zip Code"
                                        type="number"
                                        disabled={editable ? false : true}
                                        className={
                                            editable
                                                ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                : "bg-transparent border-0 outline-0"
                                        }
                                        placeholder="Enter your zip code"
                                    />
                                </div>
                                <div className="col-span-1">
                                    <Input
                                        label="Date of Birth"
                                        type="date"
                                        disabled={editable ? false : true}
                                        className={
                                            editable
                                                ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                : "bg-transparent border-0 outline-0"
                                        }
                                        placeholder="Enter DOB"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-8 py-[12px] px-[30px]">
                                <div className="col-span-1">
                                    {editable ? (
                                        <CustomSelect
                                            label="Martial Status"
                                            disabled={editable ? false : true}
                                            inputStyle={
                                                editable
                                                    ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                    : "bg-transparent border-0 outline-0"
                                            }
                                            placeholder="Select status"
                                            options={[
                                                {
                                                    label: "Single",
                                                    value: "single",
                                                },
                                                {
                                                    label: "Married",
                                                    value: "married",
                                                },
                                                {
                                                    label: "Other",
                                                    value: "other",
                                                },
                                            ]}
                                            handleChange={(e: any) => {
                                                setEditData({ ...editData, gender: e });
                                                console.log(e);
                                            }}
                                        />
                                    ) : (
                                        <CustomSelect
                                            label="Martial Status"
                                            disabled={editable ? false : true}
                                            inputStyle={
                                                editable
                                                    ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                    : "bg-transparent border outline"
                                            }
                                            placeholder="Select Status"
                                        />
                                    )}
                                </div>
                                <div className="col-span-1">
                                    <Input
                                        label="Company Name"
                                        type="text"
                                        disabled={editable ? false : true}
                                        className={
                                            editable
                                                ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                : "bg-transparent border-0 outline-0"
                                        }
                                        placeholder="Company Name"
                                    />
                                </div>
                                <div className="col-span-1">
                                    <Input
                                        label="Time Zone"
                                        type="text"
                                        disabled={editable ? false : true}
                                        className={
                                            editable
                                                ? "border-2 border-primary-2 w-[100%] rounded-[4px] py-[4px] px-[10px]"
                                                : "bg-transparent border-0 outline-0"
                                        }
                                        placeholder="Time Zone"
                                    />
                                </div>
                                <div className="col-span-1">
                                    <h2 className="text-[#333333] opacity-70 font-semibold text-[14px]">Work Start Time</h2>
                                    <TimePicker defaultOpenValue={dayjs('00:00:00', 'HH:mm:ss')} />
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-8 py-[12px] px-[30px]">
                                <div className="col-span-1">
                                    <h2 className="text-[#333333] opacity-70 font-semibold text-[14px]">Work End Time</h2>
                                    <TimePicker defaultOpenValue={dayjs('00:00:00', 'HH:mm:ss')} />
                                </div>
                                <div className="col-span-1">
                                    <h2 className="text-[#333333] opacity-70 font-semibold text-[14px]">Working Hours</h2>
                                    <TimePicker defaultOpenValue={dayjs('00:00:00', 'HH:mm:ss')} />
                                </div>
                                <div className="col-span-1">
                                    <h2 className="text-[#333333] opacity-70 font-semibold text-[14px]">Access Id</h2>
                                    <p>xyxz</p>
                                </div>
                                <div className="col-span-1">
                                    <h2 className="text-[#333333] opacity-70 font-semibold text-[14px]">Is Active</h2>
                                    <div>
                                        <Radio>Yes</Radio>
                                        <Radio>No</Radio>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-8 py-[12px] px-[30px]">
                                <div className="col-span-1">
                                    <h2 className="text-[#333333] opacity-70 font-semibold text-[14px]">Mark Attendance</h2>
                                    <p>xyxz</p>
                                </div>
                                <div className="col-span-1">
                                    <h2 className="text-[#333333] opacity-70 font-semibold text-[14px]">No. of Leave</h2>
                                    <p>xyxz</p>
                                </div>
                                <div className="col-span-1">
                                    <h2 className="text-[#333333] opacity-70 font-semibold text-[14px]">No. of Leave Left</h2>
                                    <p>xyxz</p>
                                </div>
                                <div className="col-span-1">
                                    <h2 className="text-[#333333] opacity-70 font-semibold text-[14px]">Late Time</h2>
                                    <p>xyxz</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountDetails;
