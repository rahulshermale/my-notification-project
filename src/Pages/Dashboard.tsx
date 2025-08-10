import React, { useEffect, useRef, useState } from 'react';
import type { TabsProps } from 'antd';
import { Tabs, Table } from 'antd';
import type { DatePickerProps } from 'antd';
import { DatePicker } from 'antd';
import { DashboardAPI } from "../apis/dashboardapi";
import { PlusOutlined, CheckOutlined, CloseOutlined, DeleteOutlined, FormOutlined } from '@ant-design/icons'
import { AiOutlinePlus, AiOutlinePaperClip } from "react-icons/ai";
import { IoCloseCircleOutline } from "react-icons/io5";
import Input from "../Components/Input";
import { ToastContainer, toast } from "react-toastify";
import Loader from "../Components/Loader";
import { Switch } from 'antd';
import { Calendar, Share } from '../Components/Icons/Icons'
import { BsFillTrash3Fill } from "react-icons/bs";
import { Button, Modal } from 'antd';
import { Action } from "../Components/Icons/Icons";
import { useNavigate } from "react-router-dom";
import Select from "../Components/Select/Select";
import { TimePicker } from 'antd';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';


import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2';
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

interface TodoItem {
  id: number;
  name: string;
  completed: boolean;
  reminder?: Date;
}


const getFormattedDate = (date: Date) => {
  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  };
  return date.toLocaleDateString(undefined, options);
};

function Dashboard() {
  dayjs.extend(customParseFormat);
  const [currentDate, setCurrentDate] = useState(new Date());

  const onChangeTime = (time: Dayjs | null, timeString: string) => {
    console.log(time, timeString);
  };

  useEffect(() => {
    // Calculate tomorrow's date at midnight
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    // Calculate the time until midnight
    const timeUntilMidnight = tomorrow.getTime() - currentDate.getTime();

    // Update the date at midnight
    const updateDate = () => {
      setCurrentDate(new Date());
    };

    // Update the date at midnight and then every 24 hours
    const intervalId = setInterval(() => {
      updateDate();
    }, timeUntilMidnight);

    // Call it immediately to set the date for today
    updateDate();

    // Clear the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, []);


  const onChange = (checked: boolean) => {
    console.log(`switch to ${checked}`);
  };

  const onDatePickerChange: DatePickerProps['onChange'] = (date, dateString) => {
    console.log(date, dateString);
  };
  const [loading, setLoading] = useState(false);
  const { TabPane } = Tabs;
  const data1 = [
    {
      key: '1',
      name: 'Siddique Ahmed from Mumbai',
      project: 'Website Development',
      meetingTitle: 'Project development',
      time: '11:00 am',
      share: (
        <Share />
      ),
    },
    {
      key: '2',
      name: 'Siddique Ahmed from Mumbai',
      project: 'Website Development',
      meetingTitle: 'Project development',
      time: '11:00 am',
      share: (
        <Share />
      ),
      className: 'ant-table-column-share',

    },
  ];

  const data2 = [
    {
      key: '1',
      name: 'Siddique Ahmed',
      date: '3 Oct 2023',
      days: '5',
    },
    {
      key: '2',
      name: 'Siddique Ahmed',
      date: '3 Oct 2023',
      days: '5',
    },
    // Add more data rows
  ];

  const data3 = [
    {
      key: '1',
      name: 'Siddique Ahmed from Mumbai',
      type: 'Website Development',
      date: '3 Oct 2023',
      days: '5',
      status: (
        <div className='flex'>
          <div style={{ whiteSpace: "nowrap" }} className="flex bg-[purple] rounded-full text-[white] px-[14px] h-[24px] text-[9px] font-semibold items-center ">
            In progress
          </div>
        </div>
      ),
    },
    {
      key: '2',
      name: 'Siddique Ahmed from Mumbai',
      type: 'Website Development',
      date: '3 Oct 2023',
      days: '5',
      status: (
        <div className='flex'>
          <div style={{ whiteSpace: "nowrap" }} className="flex bg-[purple] rounded-full text-[white] px-[14px] h-[24px] text-[9px] font-semibold items-center ">
            In progress
          </div>
        </div>
      ),
    },
    {
      key: '3',
      name: 'Siddique Ahmed from Mumbai',
      type: 'Website Development',
      date: '3 Oct 2023',
      days: '5',
      status: (
        <div className='flex'>
          <div style={{ whiteSpace: "nowrap" }} className="flex bg-[purple] rounded-full text-[white] px-[14px] h-[24px] text-[9px] font-semibold items-center ">
            In progress
          </div>
        </div>
      ),
    },
    {
      key: '4',
      name: 'Siddique Ahmed from Mumbai',
      type: 'Website Development',
      date: '3 Oct 2023',
      days: '5',
      status: (
        <div className='flex'>
          <div style={{ whiteSpace: "nowrap" }} className="flex bg-[purple] rounded-full text-[white] px-[14px] h-[24px] text-[9px] font-semibold items-center ">
            In progress
          </div>
        </div>
      ),
    },
    // Add more data rows
  ];

  const columns = [
    {
      title: 'Meeting Title',
      dataIndex: 'name',
      key: 'name',
      className: 'custom-table',
      width: 270,
    },
    {
      title: 'Project',
      dataIndex: 'project',
      key: 'project',
    },
    {
      title: 'Employee',
      dataIndex: 'meetingTitle',
      key: 'meetingTitle',
    },
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
    },
    {
      title: '',
      dataIndex: 'share',
      key: 'share',
    },
    {
      title: '',
      dataIndex: 'time',
      key: 'time',
      render: (text: string) => (
        <FormOutlined className="text-[20px] font-bold text-[#0C82EE]" style={{ cursor: 'pointer' }}
          onClick={showModal3}
        />
      ),
    },
  ];
  const columns2 = [
    {
      title: 'Employee',
      dataIndex: 'name',
      key: 'name',
      className: 'custom-table',
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Days',
      dataIndex: 'days',
      key: 'days',
    },
    {
      title: '',
      dataIndex: 'time',
      key: 'time',
      render: (text: string) => (
        <FormOutlined className="text-[20px] font-bold text-[#0C82EE]" style={{ cursor: 'pointer' }}
          onClick={showModal5}
        />
      ),
    },
  ];

  const columns3 = [
    {
      title: 'Task',
      dataIndex: 'name',
      key: 'name',
      width: 270,
    },
    {
      title: 'Project',
      dataIndex: 'type',
      key: 'type',
      width: 262,
    },
    {
      title: 'Due Date',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
    {
      title: '',
      dataIndex: 'time',
      key: 'time',
      render: (text: string) => (
        <FormOutlined className="text-[20px] font-bold text-[#0C82EE]" style={{ cursor: 'pointer' }}
          onClick={showModal7}
        />
      ),
    },

  ];

  const tabLabelStyle = {
    fontWeight: 'bold',
    backgroundColor: '#F6F6F6',
  };

  const data = {
    labels: [
      'Total',
      'Absent',
    ],
    datasets: [{
      label: 'Employees',
      data: [132, 70], // Replace with your actual data
      backgroundColor: [
        '#FD3798',
        '#0C82EE',
      ],
      hoverOffset: 4,
    }]
  };

  const totalEmployees = data.datasets[0].data.reduce((a, b) => a + b, 0);
  const absentCount = data.datasets[0].data[1];

  const options = {
    cutout: '80%',
    plugins: {
      legend: {
        display: false, // Hide the legend if you don't need it
      },
      tooltip: {
        callbacks: {
          label: function (context: { label: string, parsed: number }) {
            let label = context.label || '';

            if (label) {
              label += ': ';
            }

            if (context.parsed !== undefined) {
              label += context.parsed + ' Employees';
            }

            return label;
          }
        }
      }
    }
  }
  const navigate = useNavigate();
  const rowClassName = 'custom-row';

  ///// Modal Function ///////
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModal2Open, setIsModal2Open] = useState(false);
  const [isModal3Open, setIsModal3Open] = useState(false);
  const [isModal4Open, setIsModal4Open] = useState(false);
  const [isModal5Open, setIsModal5Open] = useState(false);
  const [isModal6Open, setIsModal6Open] = useState(false);
  const [isModal7Open, setIsModal7Open] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleDropdownToggle = () => {
    // Toggle the dropdown visibility
    setDropdownOpen(!isDropdownOpen);
  };

  const showModal2 = () => {
    setIsModal2Open(true);
  };

  const handleOk2 = () => {
    setIsModal2Open(false);
  };

  const handleCancel2 = () => {
    setIsModal2Open(false);
  };

  const showModal3 = () => {
    setIsModal3Open(true);
  };
  const handleOk3 = () => {
    setIsModal3Open(false);
  };
  const handleCancel3 = () => {
    setIsModal3Open(false);
  };

  const showModal4 = () => {
    setIsModal4Open(true);
  };
  const handleOk4 = () => {
    setIsModal4Open(false);
  };
  const handleCancel4 = () => {
    setIsModal4Open(false);
  };

  const showModal5 = () => {
    setIsModal5Open(true);
  };
  const handleOk5 = () => {
    setIsModal5Open(false);
  };
  const handleCancel5 = () => {
    setIsModal5Open(false);
  };

  const showModal6 = () => {
    setIsModal6Open(true);
  };
  const handleOk6 = () => {
    setIsModal6Open(false);
  };
  const handleCancel6 = () => {
    setIsModal6Open(false);
  };

  const showModal7 = () => {
    setIsModal7Open(true);
  };
  const handleOk7 = () => {
    setIsModal7Open(false);
  };
  const handleCancel7 = () => {
    setIsModal7Open(false);
  };
  return (
    <div>
      {loading && <Loader />}
      <ToastContainer />
      <Modal className="custom-modal-bg ant-modal-content "
        open={isModal2Open}
        onOk={handleOk2}
        onCancel={handleCancel2}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">ADD MEETING</h3>
          </div>
          <Input
            label="Meeting Title *"
          />
          <div className="flex flex-col mt-2 gap-[8px]">
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Project Title'
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                  // onChange={onChange}
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Time*</label>
                  <TimePicker
                    className='h-[40px]'
                    onChange={onChangeTime}
                    defaultValue={dayjs('00:00:00', 'HH:mm:ss')} />
                </div>
              </div>
            </div>
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Meeting Duration'
              />
            </div>
            <Input
              label="Meeting Link"
            />
            <div className="flex flex-col">
              <label className="text-[16px] text-[#666666] mb-[3px]">Meeting Description</label>
              <textarea
                className="h-[68px] rounded-[8px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Select Members'
              />
            </div>
          </div>
          <div className="flex justify-between mt-4 text-center">
            <button onClick={handleCancel2} className="border-[#FD3798] border text-center rounded-[35px] font-bold text-[16px] text-[#FD3798] py-[4px] px-[40px]">
              Cancel
            </button>
            <button className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Create
            </button>
          </div>
        </div>
      </Modal>
      <Modal className="custom-modal-bg ant-modal-content "
        open={isModal3Open}
        onOk={handleOk3}
        onCancel={handleCancel3}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">EDIT MEETING</h3>
          </div>
          <Input
            label="Meeting Title *"
          />
          <div className="flex flex-col mt-2 gap-[8px]">
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Project Title'
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                  // onChange={onChange}
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Time*</label>
                  <TimePicker
                    className='h-[40px]'
                    onChange={onChangeTime}
                    defaultValue={dayjs('00:00:00', 'HH:mm:ss')} />
                </div>
              </div>
            </div>
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Meeting Duration'
              />
            </div>
            <Input
              label="Meeting Link"
            />
            <div className="flex flex-col">
              <label className="text-[16px] text-[#666666] mb-[3px]">Meeting Description</label>
              <textarea
                className="h-[68px] rounded-[8px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Select Members'
              />
            </div>
          </div>
          <div className="flex justify-between mt-4 text-center">
            <button onClick={handleCancel3} className="border-[#FD3798] border text-center rounded-[35px] font-bold text-[16px] text-[#FD3798] py-[4px] px-[40px]">
              Cancel
            </button>
            <button className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Create
            </button>
          </div>
        </div>
      </Modal>
      <Modal className="custom-modal-bg ant-modal-content "
        open={isModal4Open}
        onOk={handleOk4}
        onCancel={handleCancel4}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">ADD LEAVE</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Leave Type'
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                  // onChange={onChange}
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">End Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                  // onChange={onChange}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-4 text-center">
            <button onClick={handleCancel4} className="border-[#FD3798] border text-center rounded-[35px] font-bold text-[16px] text-[#FD3798] py-[4px] px-[40px]">
              Cancel
            </button>
            <button className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Create
            </button>
          </div>
        </div>
      </Modal>
      <Modal className="custom-modal-bg ant-modal-content "
        open={isModal5Open}
        onOk={handleOk5}
        onCancel={handleCancel5}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">EDIT LEAVE</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Leave Type'
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                  // onChange={onChange}
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">End Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                  // onChange={onChange}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-4 text-center">
            <button onClick={handleCancel4} className="border-[#FD3798] border text-center rounded-[35px] font-bold text-[16px] text-[#FD3798] py-[4px] px-[40px]">
              Cancel
            </button>
            <button className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Create
            </button>
          </div>
        </div>
      </Modal>
      <Modal className="custom-modal-bg ant-modal-content mt-[-68px]"
        open={isModal6Open}
        onOk={handleOk6}
        onCancel={handleCancel6}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">ADD TASK</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input
              label="Task Name *"
            />
            <div className="flex flex-col">
              <label className="text-[16px] text-[#666666] mb-[3px]">Task Description</label>
              <textarea
                className="h-[68px] rounded-[8px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Project'
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white">
              <Select
                placeholder='Client'
                className="border-none pt-[4px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white">
              <Select
                placeholder='Leader'
                className="border-none pt-[4px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white">
              <Select
                placeholder='Member'
                className="border-none pt-[4px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                  // onChange={onChange}
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Due Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                  // onChange={onChange}
                  />
                </div>
              </div>
            </div>
            <div className="w-full text-center rounded-[10px] bg-white py-[12px] mt-2">
              Document Link
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="text-[#666666] text-[16px] mb-[3px]">Status</label>
                <div className="w-full text-center rounded-[10px] bg-white">
                  <Select
                    placeholder='In-progress'
                  />
                </div>
              </div>
              <div className="col-span-1 mt-2">
                <div className="grid grid-cols-2">
                  <div className="col-span-1 gap-2">
                    <label className="text-[#666666] text-[16px] mb-[3px]">High Priority</label>
                    <Switch className="mt-2"
                      checkedChildren={<CheckOutlined />}
                      unCheckedChildren={<CloseOutlined />}
                      defaultChecked 
                      />
                  </div>
                  <div className="col-span-1 gap-2">
                    <label className="text-[#666666] text-[16px] mb-[3px]">Active</label>
                    <div><Switch className="mt-2"
                      checkedChildren={<CheckOutlined />}
                      unCheckedChildren={<CloseOutlined />}
                      defaultChecked
                       /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-4 text-center items-center">
            <button className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              ADD
            </button>
          </div>
        </div>
      </Modal>
      <Modal className="custom-modal-bg ant-modal-content mt-[-68px]"
        open={isModal7Open}
        onOk={handleOk7}
        onCancel={handleCancel7}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">EDIT TASK</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input
              label="Task Name *"
            />
            <div className="flex flex-col">
              <label className="text-[16px] text-[#666666] mb-[3px]">Task Description</label>
              <textarea
                className="h-[68px] rounded-[8px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Project'
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Client'
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white">
              <Select
                placeholder='Leader'
                className="border-none pt-[4px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white">
              <Select
                placeholder='Member'
                className="border-none pt-[4px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                  // onChange={onChange}
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Due Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                  // onChange={onChange}
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="text-[#666666] text-[16px] mb-[3px]">Status</label>
                <div className="w-full text-center rounded-[10px] bg-white">
                  <Select
                    placeholder='In-progress'
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="w-full text-center rounded-[10px] bg-white py-[12px] mt-6">
                  Document Link
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="text-[#666666] text-[16px] mb-[3px]">Chat</label>
                <div className="w-full text-center rounded-[10px] bg-white">
                  <Select
                    placeholder='In-progress'
                  />
                </div>
              </div>
              <div className="col-span-1 mt-2">
                <div className="grid grid-cols-2">
                  <div className="col-span-1 gap-2">
                    <label className="text-[#666666] text-[16px] mb-[3px]">High Priority</label>
                    <Switch className="mt-2"
                      checkedChildren={<CheckOutlined />}
                      unCheckedChildren={<CloseOutlined />}
                      defaultChecked />
                  </div>
                  <div className="col-span-1 gap-2">
                    <label className="text-[#666666] text-[16px] mb-[3px]">Active</label>
                    <div><Switch className="mt-2"
                      checkedChildren={<CheckOutlined />}
                      unCheckedChildren={<CloseOutlined />}
                      defaultChecked />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-4 text-center items-center">
            <button className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              UPDATE
            </button>
          </div>
        </div>
      </Modal>
      <div className='flex items-center gap-6 mb-[2px]'>
        <div className='flex justify-start items-center pb-2 gap-2'>
          <p className='text-[#5C5E64] text-[18px] font-semibold'>{getFormattedDate(currentDate)}</p>
          <Calendar />
        </div>
        <div className='flex gap-2'>
          <PlusOutlined className='text-[#FD3798]' />
          <h2>Add Project</h2>
        </div>
        <div className='flex gap-2'>
          <PlusOutlined className='text-[#0C82EE]' />
          <h2>Add Tasks</h2>
        </div>

      </div>
      <div className='grid grid-cols-6 gap-[40px]'>
        <div className='col-span-4'>
          <div className='grid grid-cols-4 gap-[30px] cursor-pointer'>
            <div className='col-span-1 p-[24px] rounded-[14px] bg-[#FFFFFF] group transition-all hover:bg-[#FD3798] hover:text-white shadow'>
              <div className='flex flex-col items-center justify-center'>
                <h1 className='text-[#FD3798] text-[32px] font-bold group-hover:text-white'>10</h1>
                <h3 className='text-[#5C5E64] text-[16px] group-hover:text-white'>Total Project</h3>
              </div>
            </div>

            <div className='col-span-1 p-[24px] rounded-[14px] bg-[#FFFFFF] group transition-all hover:bg-[#FD3798] shadow'>
              <div className='flex flex-col items-center justify-center'>
                <h1 className='text-[#FD3798] text-[32px] font-bold group-hover:text-white'>5</h1>
                <h3 className='text-[#5C5E64] text-[16px] group-hover:text-white'>Completed</h3>
              </div>
            </div>
            <div className='col-span-1 p-[24px] rounded-[14px] bg-[#FFFFFF] group transition-all hover:bg-[#FD3798] shadow'>
              <div className='flex flex-col items-center justify-center '>
                <h1 className='text-[#FD3798] text-[32px] font-bold group-hover:text-white'>2</h1>
                <h3 className='text-[#5C5E64] text-[16px] group-hover:text-white'>Delayed</h3>
              </div>
            </div>
            <div className='col-span-1 p-[24px] rounded-[14px] bg-[#FFFFFF] group transition-all hover:bg-[#FD3798] shadow'>
              <div className='flex flex-col items-center justify-center'>
                <h1 className='text-[#FD3798] text-[32px] font-bold group-hover:text-[#FFFFFF]'>3</h1>
                <h3 className='text-[#5C5E64] text-[16px] group-hover:text-[#FFFFFF]'>In-Progress</h3>
              </div>
            </div>
            <div className='col-span-1 p-[24px] rounded-[14px] bg-[#FFFFFF] group transition-all hover:bg-[#0C82EE] shadow'>
              <div className='flex flex-col items-center justify-center'>
                <h1 className='text-[#0C82EE] text-[32px] font-bold group-hover:text-[#FFFFFF]'>10</h1>
                <h3 className='text-[#5C5E64] text-[16px] group-hover:text-[#FFFFFF]'>Total Task</h3>
              </div>
            </div>
            <div className='col-span-1 p-[24px] rounded-[14px] bg-[#FFFFFF] group transition-all hover:bg-[#0C82EE] shadow'>
              <div className='flex flex-col items-center justify-center'>
                <h1 className='text-[#0C82EE] text-[32px] font-bold group-hover:text-[#FFFFFF]'>8</h1>
                <h3 className='text-[#5C5E64] text-[16px] group-hover:text-[#FFFFFF]'>Completed</h3>
              </div>
            </div>
            <div className='col-span-1 p-[24px] rounded-[14px] bg-[#FFFFFF] group transition-all hover:bg-[#0C82EE] shadow'>
              <div className='flex flex-col items-center justify-center'>
                <h1 className='text-[#0C82EE] text-[32px] font-bold group-hover:text-[#FFFFFF]'>9</h1>
                <h3 className='text-[#5C5E64] text-[16px] group-hover:text-[#FFFFFF]'>Delayed</h3>
              </div>
            </div>
            <div className='col-span-1 p-[24px] rounded-[14px] bg-[#FFFFFF] group transition-all hover:bg-[#0C82EE] shadow'>
              <div className='flex flex-col items-center justify-center'>
                <h1 className='text-[#0C82EE] text-[32px] font-bold group-hover:text-[#FFFFFF]'>4</h1>
                <h3 className='text-[#5C5E64] text-[16px] group-hover:text-[#FFFFFF]'>In-Progress</h3>
              </div>
            </div>
          </div>
        </div>
        <div className='col-span-2 p-[24px] rounded-[14px] bg-[#FFFFFF] shadow'>
          <div className=''>
            <div className='flex justify-between'>
              <h2 className='text-[#000000] text-[20px] font-semibold'>Employees</h2>
              <p className='text-[#5C5E64] text-[15px] font-semibold'>{getFormattedDate(currentDate)}</p>
            </div>
            <div className='flex justify-center items-center gap-[58px] mt-4'>
              <div className='w-[40%] h-[40%]'>
                <Doughnut
                  data={data}
                  options={options}
                ></Doughnut>
              </div>
              <div className='flex flex-col gap-2'>
                <div className='flex gap-2 items-start'>
                  <div className='rounded-[50%] h-[10px] w-[10px] p-2 bg-[#FD3798] mt-[4px]'></div>
                  <div>
                    <p className='text-[#5C5E64] text-[16px] font-semibold'>Total</p>
                    <span className='text-[#000000] text-[30px] font-bold'>{totalEmployees}</span>
                  </div>
                </div>
                <div className='flex gap-2 items-start justify-center '>
                  <div className='rounded-[50%] h-[10px] w-[10px] p-2 bg-[#0C82EE] mt-[4px]'></div>
                  <div>
                    <p className='text-[#5C5E64] text-[16px] font-semibold'>Absent </p>
                    <span className='text-[#000000] text-[30px] font-bold'>{absentCount}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='grid grid-cols-6 mt-[28px] gap-[30px]'>
        <div className='col-span-4 bg-[#ffff] rounded-[16px] shadow'>
          <div className='col-span-4'>
            <div className='bg-[#D9D9D9] py-[6px] px-[12px] rounded-t-[16px] shadow flex justify-between items-center'>
              <h2 className='text-[#FD3798] text-[16px] font-semibold'>Tasks</h2>
              <div onClick={showModal6} className='cursor-pointer flex justify-center rounded-[50%] h-[25px] w-[25px] bg-[#FFFFFF] mt-[4px] ml-[auto]'>
                <PlusOutlined className='text-[#D9D9D9]' />
              </div>
            </div>
            <div className='px-[20px]'>
              <Tabs defaultActiveKey="1">
                <TabPane tab="Today" key="1" style={tabLabelStyle}>
                  <Table dataSource={data3} columns={columns3} pagination={false} />
                </TabPane>
                <TabPane tab="Upcoming" key="2" style={tabLabelStyle}>
                  <Table dataSource={data3} columns={columns3} pagination={false} />
                </TabPane>
              </Tabs>
            </div>
          </div>
        </div>
        <div className='col-span-2'>
          <div className="flex flex-col bg-[#ffff] justify-between rounded-t-[8px]">
            <div className="flex justify-between p-4 shadow">
              <h1 className="text-[#000000] text-[20px] font-semibold">Total Client</h1>
              <h2 className="text-[28px] font-bold">16</h2>
            </div>
            <div className="bg-[#0C82EE] py-[3px] rounded-b-lg"></div>
          </div>
          <div className='bg-[#ffff] rounded-[16px] shadow mt-4'>
            <div className='grid grid-cols-4'>
              <div className='col-span-4'>
                <div className='bg-[#FFFFFF] flex flex-col rounded-[16px] shadow p-6 '>
                  <div className='flex justify-between items-center'>
                    <h1 className="text-[#000000] text-[18px] font-semibold">Leaves</h1>
                    <div onClick={showModal4} className='cursor-pointer flex justify-center rounded-[50%] h-[25px] w-[25px] bg-[#0C82EE] mt-[4px] ml-[auto]'>
                      <PlusOutlined className='text-[#ffff]' />
                    </div>
                  </div>
                  <div>
                    <Tabs defaultActiveKey="1">
                      <TabPane tab="Today" key="1">
                        <Table
                          dataSource={data2}
                          columns={columns2}
                          pagination={false}
                        />
                      </TabPane>
                      <TabPane tab="Upcoming" key="2" >
                        <Table
                          dataSource={data2}
                          columns={columns2}
                          pagination={false}
                        />
                      </TabPane>
                    </Tabs>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div >
      <div className='grid grid-cols-6 mt-[28px] gap-[30px]'>
        <div className='col-span-4 bg-[#ffff] rounded-[16px] shadow'>
          <div className='grid grid-cols-4'>
            <div className='col-span-4'>
              <div className='bg-[#D9D9D9] py-[6px] px-[12px] items-center rounded-t-[16px] shadow flex justify-between'>
                <h2 className='text-[#FD3798] text-[16px] font-semibold'>Meetings</h2>
                <div onClick={showModal2} className='cursor-pointer flex justify-center rounded-[50%] h-[25px] w-[25px] bg-[#FFFFFF] mt-[4px] ml-[auto]'>
                  <PlusOutlined className='text-[#D9D9D9]' />
                </div>
              </div>
              <div className='px-[20px]'>
                <Tabs defaultActiveKey="1">
                  <TabPane tab="Today" key="1">
                    <Table dataSource={data1} columns={columns} pagination={false} className="custom-table" />
                  </TabPane>
                  <TabPane tab="Upcoming" key="2">
                    <Table dataSource={data1} columns={columns} pagination={false} className="custom-table" />
                  </TabPane>
                </Tabs>
              </div>
            </div>
          </div>
        </div>

        <div className='col-span-2 bg-[#FFFFFF] rounded-[16px] shadow p-6'>
          <div>
            <div className='flex'>
              <h1 className="text-[#000000] text-[18px] font-semibold">To Do Task</h1>
              <div className='cursor-pointer flex justify-center rounded-[50%] h-[25px] w-[25px] bg-[#0C82EE] mt-[4px] ml-[auto]'>
                <PlusOutlined
                  onClick={showModal}
                  className='text-[#ffff]'
                />
                <Modal className='text-[19px]' open={isModalOpen} onOk={handleOk} onCancel={handleCancel} closeIcon={false} footer={null}>
                  <div className='flex justify-between'>
                    <h1 className="text-[#000000] text-[20px] font-semibold">To Do Task</h1>
                    <div onClick={handleOk} className='cursor-pointer flex justify-center rounded-[50%] h-[30px] w-[30px] bg-[#0C82EE] mt-[4px] ml-[auto]'>
                      <CheckOutlined
                        className='text-white'
                      />
                    </div>
                  </div>
                  <div className='mt-2'>
                    <Input
                      label="Add Your Task *"
                    />
                  </div>
                  {isDropdownOpen && (
                    <div className="dropdown-content">
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="col-span-1">
                          <div className="flex flex-col">
                            <label className="text-[#666666] text-[16px] mb-[3px]">Set Date</label>
                            <DatePicker
                              className="rounded-[8px] h-[40px]"
                            // onChange={onChange}
                            />
                          </div>
                        </div>
                        <div className="col-span-1">
                          <div className="flex flex-col">
                            <label className="text-[#666666] text-[16px] mb-[3px]">Set Time</label>
                            <TimePicker
                              className='h-[40px]'
                              onChange={onChangeTime}
                              defaultValue={dayjs('00:00:00', 'HH:mm:ss')} />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="flex justify-center mt-4 text-center">
                    <button className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]"
                      onClick={handleDropdownToggle}>
                      Add Reminder
                    </button>
                  </div>
                </Modal>
              </div>
            </div>

            <div className='rounded-[16px] bg-[#F6F6F6] p-[32px] mt-4'>
              <div className='flex justify-between'>
                <p className='text-[14px] text-[#5C5E64] font-semibold'>Visit David</p>
                <div className='flex gap-2'>
                  <Switch
                    checkedChildren={<CheckOutlined />}
                    unCheckedChildren={<CloseOutlined />}
                    defaultChecked
                  />
                  <BsFillTrash3Fill className='text-[#5C5E64]' />
                </div>
              </div>
              <div className='flex justify-between mt-4'>
                <p className='text-[14px] text-[#5C5E64] font-semibold'>Visit David</p>
                <div className='flex gap-2'>
                  <Switch
                    checkedChildren={<CheckOutlined />}
                    unCheckedChildren={<CloseOutlined />}
                    defaultChecked
                  />
                  <BsFillTrash3Fill className='text-[#5C5E64]' />
                </div>
              </div>
              <div className='flex justify-between mt-4'>
                <p className='text-[14px] text-[#5C5E64] font-semibold'>Visit David</p>
                <div className='flex gap-2'>
                  <Switch
                    checkedChildren={<CheckOutlined />}
                    unCheckedChildren={<CloseOutlined />}
                    defaultChecked
                  />
                  <BsFillTrash3Fill className='text-[#5C5E64]' />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div >
  )
}

export default Dashboard