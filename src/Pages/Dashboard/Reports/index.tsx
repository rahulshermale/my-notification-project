import { useEffect, useState } from "react";
import { Table, Radio, Space } from "antd";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/RouterConfig";
import Input from "../../../Components/Input/Input";
import Select from "../../../Components/Select/Select";
import { ToastContainer, toast } from "react-toastify";
import { DashboardAPI } from "../../../apis/dashboardapi";
import Loader from "../../../Components/Loader";
import { BiSolidEditAlt } from "react-icons/bi";
import { SearchOutlined } from '@ant-design/icons'
import { Download } from "../../../Components/Icons/Icons";
import { BsFillTrash3Fill } from "react-icons/bs";
import { Tabs } from 'antd';
import { Switch } from 'antd';
import { PlusOutlined, DownloadOutlined, EyeOutlined, CloseOutlined, CheckOutlined, FormOutlined } from '@ant-design/icons'
import { Button, Modal } from 'antd';
import { TimePicker } from 'antd';
import type { DatePickerProps } from 'antd';
import { DatePicker } from 'antd';

const onChange: DatePickerProps['onChange'] = (date, dateString) => {
  console.log(date, dateString);
};

const dataSource = [
  {
    key: '1',
    name: 'Aditya Anand',
    start_date: '12-12-2023',
    end_date: '13-12-2023',
    preview: '',
    download: '',
  },
  {
    key: '2',
    name: 'Abdul',
    start_date: '12-12-2023',
    end_date: '13-12-2023',
    preview: '',
    download: '',
  },
];

const columns = [
  {
    title: 'Client Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Start Date',
    dataIndex: 'start_date',
    key: 'start_date',
  },
  {
    title: 'End Date',
    dataIndex: 'end_date',
    key: 'end_date',
  },
  {
    title: 'Preview',
    dataIndex: 'preview',
    key: 'preview',
    render: () => (
      <div className="ml-4">
        <a href="#">
          <EyeOutlined
            className="text-[20px]"
          />
        </a>
      </div>
    ),
  },
  {
    title: 'Download',
    dataIndex: 'download',
    key: 'download',
    render: () => (
      <div className="ml-4">
        <a href="#">
          <DownloadOutlined
            className="text-[20px]"
          />
        </a>
      </div>
    ),
  },
];

const dataSource2 = [
  {
    key: '1',
    name: 'Aditya Anand',
    start_date: '12-12-2023',
    end_date: '13-12-2023',
    preview: '',
    download: '',
  },
  {
    key: '2',
    name: 'Abdul',
    start_date: '12-12-2023',
    end_date: '13-12-2023',
    preview: '',
    download: '',
  },
];

const columns2 = [
  {
    title: 'Member Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Start Date',
    dataIndex: 'start_date',
    key: 'start_date',
  },
  {
    title: 'End Date',
    dataIndex: 'end_date',
    key: 'end_date',
  },
  {
    title: 'Preview',
    dataIndex: 'preview',
    key: 'preview',
    render: () => (
      <div className="ml-4">
        <a href="#">
          <EyeOutlined
            className="text-[20px]"
          />
        </a>
      </div>
    ),
  },
  {
    title: 'Download',
    dataIndex: 'download',
    key: 'download',
    render: () => (
      <div className="ml-4">
        <a href="#">
          <DownloadOutlined
            className="text-[20px]"
          />
        </a>
      </div>
    ),
  },
];

const dataSource3 = [
  {
    key: '1',
    name: 'Aditya Anand',
    start_date: '12-12-2023',
    end_date: '13-12-2023',
    preview: '',
    download: '',
  },
  {
    key: '2',
    name: 'Abdul',
    start_date: '12-12-2023',
    end_date: '13-12-2023',
    preview: '',
    download: '',
  },
];

const columns3 = [
  {
    title: 'Member Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Start Date',
    dataIndex: 'start_date',
    key: 'start_date',
  },
  {
    title: 'End Date',
    dataIndex: 'end_date',
    key: 'end_date',
  },
  {
    title: 'Preview',
    dataIndex: 'preview',
    key: 'preview',
    render: () => (
      <div className="ml-4">
        <a href="#">
          <EyeOutlined
            className="text-[20px]"
          />
        </a>
      </div>
    ),
  },
  {
    title: 'Download',
    dataIndex: 'download',
    key: 'download',
    render: () => (
      <div className="ml-4">
        <a href="#">
          <DownloadOutlined
            className="text-[20px]"
          />
        </a>
      </div>
    ),
  },
];

const dataSource4 = [
  {
    key: '1',
    name: 'Aditya Anand',
    start_date: '12-12-2023',
    end_date: '13-12-2023',
    preview: '',
    download: '',
  },
  {
    key: '2',
    name: 'Abdul',
    start_date: '12-12-2023',
    end_date: '13-12-2023',
    preview: '',
    download: '',
  },
];

const columns4 = [
  {
    title: 'Member Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Start Date',
    dataIndex: 'start_date',
    key: 'start_date',
  },
  {
    title: 'End Date',
    dataIndex: 'end_date',
    key: 'end_date',
  },
  {
    title: 'Preview',
    dataIndex: 'preview',
    key: 'preview',
    render: () => (
      <div className="ml-4">
        <a href="#">
          <EyeOutlined
            className="text-[20px]"
          />
        </a>
      </div>
    ),
  },
  {
    title: 'Download',
    dataIndex: 'download',
    key: 'download',
    render: () => (
      <div className="ml-4">
        <a href="#">
          <DownloadOutlined
            className="text-[20px]"
          />
        </a>
      </div>
    ),
  },
];

const Reports = () => {
  const [step, setStep] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen2, setIsModalOpen2] = useState(false);
  const [isModalOpen3, setIsModalOpen3] = useState(false);
  const [isModalOpen4, setIsModalOpen4] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const showModal2 = () => {
    setIsModalOpen2(true);
  };

  const handleOk2 = () => {
    setIsModalOpen2(false);
  };

  const handleCancel2 = () => {
    setIsModalOpen2(false);
  };

  const showModal3 = () => {
    setIsModalOpen3(true);
  };

  const handleOk3 = () => {
    setIsModalOpen3(false);
  };

  const handleCancel3 = () => {
    setIsModalOpen3(false);
  };

  const showModal4 = () => {
    setIsModalOpen4(true);
  };

  const handleOk4 = () => {
    setIsModalOpen4(false);
  };

  const handleCancel4 = () => {
    setIsModalOpen4(false);
  };
  /////###  for Reports ###///////
  interface RecordType {
    time: string; // Adjust the type according to your data structure
    // Other fields...
  }
  const { TabPane } = Tabs;


  return (
    <div className="flex flex-col">
      <ToastContainer />
      <Modal className="custom-modal-bg ant-modal-content"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">CREATE REPORT</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input
              label="Client Name"
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    onChange={onChange}
                    className="h-[40px]"
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">End Date*</label>
                  <DatePicker
                    onChange={onChange}
                    className="h-[40px]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-4 text-center items-center">
            <button onClick={handleCancel} className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Cancel
            </button>
            <button onClick={handleOk} className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Create
            </button>
          </div>
        </div>
      </Modal>
      <Modal className="custom-modal-bg ant-modal-content"
        open={isModalOpen2}
        onOk={handleOk2}
        onCancel={handleCancel2}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">CREATE REPORT</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input
              label="Member Name"
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    onChange={onChange}
                    className="h-[40px]"
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">End Date*</label>
                  <DatePicker
                    onChange={onChange}
                    className="h-[40px]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-4 text-center items-center">
            <button onClick={handleCancel2} className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Cancel
            </button>
            <button onClick={handleOk2} className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Create
            </button>
          </div>
        </div>
      </Modal>
      <Modal className="custom-modal-bg ant-modal-content"
        open={isModalOpen3}
        onOk={handleOk3}
        onCancel={handleCancel3}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">CREATE REPORT</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input
              label="Member Name"
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    onChange={onChange}
                    className="h-[40px]"
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">End Date*</label>
                  <DatePicker
                    onChange={onChange}
                    className="h-[40px]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-4 text-center items-center">
            <button onClick={handleCancel3} className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Cancel
            </button>
            <button onClick={handleOk3} className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Create
            </button>
          </div>
        </div>
      </Modal>
      <Modal className="custom-modal-bg ant-modal-content"
        open={isModalOpen4}
        onOk={handleOk4}
        onCancel={handleCancel4}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">CREATE REPORT</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input
              label="Activity Name"
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    onChange={onChange}
                    className="h-[40px]"
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">End Date*</label>
                  <DatePicker
                    onChange={onChange}
                    className="h-[40px]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-4 text-center items-center">
            <button onClick={handleCancel4} className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Cancel
            </button>
            <button onClick={handleOk4} className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              Create
            </button>
          </div>
        </div>
      </Modal>
      <div className='steps hidden md:flex flex-row justify-start gap-[20px] items-center'>
        <div
          className={
            ' flex items-center gap-[10px] cursor-pointer justify-center px-[10px] py-[5px] '
          }
          onClick={() => setStep(1)}>
          <p
            className={
              'font-medium m-0' +
              (step === 1
                ? ' text-[#FD3798] text-[16px] border-b-[2px] border-[#FD3798]'
                : ' text-[#7C888D]/[0.75]')

            }>
            Client Project Report
          </p>
        </div>
        <div
          className={
            ' rounded-[15px] flex cursor-pointer items-center gap-[10px] justify-center px-[10px] py-[5px] '
          }
          onClick={() => setStep(2)}>
          <p
            className={
              'font-medium m-0' +
              (step === 2
                ? ' text-[#FD3798] text-[16px] border-b-[2px] border-[#FD3798]'
                : ' text-[#7C888D]/[0.75]')
            }>
            Member’s Task Report
          </p>
        </div>

        <div
          className={
            ' rounded-[15px] flex cursor-pointer items-center gap-[10px] justify-center px-[10px] py-[5px] '
          }
          onClick={() => setStep(3)}>
          <p
            className={
              'font-medium m-0' +
              (step === 3
                ? ' text-[#FD3798] text-[16px] border-b-[2px] border-[#FD3798]'
                : ' text-[#7C888D]/[0.75]')
            }>
            Member’s Attendance Report
          </p>
        </div>

        <div
          className={
            ' rounded-[15px] flex cursor-pointer items-center gap-[10px] justify-center px-[10px] py-[5px] '
          }
          onClick={() => setStep(4)}>
          <p
            className={
              'font-medium m-0' +
              (step === 4
                ? ' text-[#FD3798] text-[16px] border-b-[2px] border-[#FD3798]'
                : ' text-[#7C888D]/[0.75]')
            }>
            Daily Activity Report
          </p>
        </div>
      </div>
      {step === 1 && (
        <div>
          <div className="bg-[#ffff] mt-4 rounded-[16px] min-h-[100vh] container shadow-md">
            <div className="flex justify-end">
              <button onClick={showModal} className="mt-2 mr-4 flex bg-[#FD3798] font-semibold text-[white] text-[12px] items-center gap-2 rounded p-[8px]">
                Create Reoprt
                <PlusOutlined
                  className='text-[white]'
                />
              </button>
            </div>
            <div className='px-[18px]'>
              <Table dataSource={dataSource} columns={columns} pagination={false} className="custom-table" />
            </div>
          </div>
        </div>
      )}
      {step === 2 && (
        <div>
          <div className="bg-[#ffff] mt-4 rounded-[16px] min-h-[100vh] container shadow-md">
            <div className="flex justify-end">
              <button onClick={showModal2} className="mt-2 mr-4 flex bg-[#FD3798] font-semibold text-[white] text-[12px] items-center gap-2 rounded p-[8px]">
                Create Reoprt
                <PlusOutlined
                  className='text-[white]'
                />
              </button>
            </div>
            <div className='px-[20px]'>
              <Table dataSource={dataSource2} columns={columns2} pagination={false} className="custom-table" />
            </div>

          </div>

        </div>
      )}
      {step === 3 && (
        <div>
          <div className="bg-[#ffff] mt-4 rounded-[16px] min-h-[100vh] container shadow-md">
            <div className="flex justify-end">
              <button onClick={showModal3} className="mt-2 mr-4 flex bg-[#FD3798] font-semibold text-[white] text-[12px] items-center gap-2 rounded p-[8px]">
                Create Reoprt
                <PlusOutlined
                  className='text-[white]'
                />
              </button>
            </div>
            <div className='px-[20px]'>
              <Table dataSource={dataSource3} columns={columns3} pagination={false} className="custom-table" />
            </div>
          </div>
        </div>
      )}
      {step === 4 && (
        <div>
          <div className="bg-[#ffff] mt-4 rounded-[16px] min-h-[100vh] container shadow-md">
            <div className="flex justify-end">
              <button onClick={showModal4} className="mt-2 mr-4 flex bg-[#FD3798] font-semibold text-[white] text-[12px] items-center gap-2 rounded p-[8px]">
                Create Reoprt
                <PlusOutlined
                  className='text-[white]'
                />
              </button>
            </div>
            <div className='px-[20px]'>
              <Table dataSource={dataSource4} columns={columns4} pagination={false} className="custom-table" />
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Reports;
