import { useEffect, useState } from "react";

import { Table, Radio } from "antd";
import { Modal } from 'antd';
// import CustomPagination from "../../../components/Pagination/Pagination";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/RouterConfig";
import Input from "../../../Components/Input/Input";
import Select from "../../../Components/Select/Select";
import { Action, Clipboard, Copy, Download, Message, Tick } from "../../../Components/Icons/Icons";
import { PlusOutlined, CheckOutlined, CloseOutlined, DeleteOutlined, FormOutlined, DownOutlined } from '@ant-design/icons'
import { DatePicker, Space } from "antd";
import { DashboardAPI } from "../../../apis/dashboardapi";
import { ToastContainer, toast } from "react-toastify";
import { BiEdit } from "react-icons/bi";
import { SearchOutlined } from '@ant-design/icons'
import { BsExclamationLg } from "react-icons/bs";
import { BsArrow90DegLeft } from "react-icons/bs";
import { TimePicker } from "antd";
import { Switch } from 'antd';
import dayjs from "dayjs";
import moment from "moment";
import { Dropdown, Menu } from 'antd';

const { RangePicker } = DatePicker;

const Leave = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModal2Open, setIsModal2Open] = useState(false);
  const [isModal3Open, setIsModal3Open] = useState(false);
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  const handleMenuClick = (key: React.Key) => {
    if (key === "1") {
      showModal();
    } else if (key === "2") {
      showModal3();
    }
  };

  const actionMenu: React.ReactNode = (
    <Menu onClick={({ key }) => handleMenuClick(key)}>
      <Menu.Item key="1">
        Edit Task
      </Menu.Item>
      <Menu.Item key="2" >
        Add Subtask
      </Menu.Item>
    </Menu>
  );

  const handleSubtaskClick = () => {
    setDropdownVisible(!isDropdownVisible);
  };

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
    setIsModal2Open(true);
  };

  const handleOk2 = () => {
    setIsModal2Open(false);
  };

  const handleCancel2 = () => {
    setIsModal2Open(false);
  };

  const showModal3 = () => {
    setIsModal2Open(true);
  };

  const handleOk3 = () => {
    setIsModal2Open(false);
  };

  const handleCancel3 = () => {
    setIsModal2Open(false);
  };

  return (
    <div className="min-h-[100vh] container mx-auto">
      <ToastContainer />
      <Modal className="custom-modal-bg ant-modal-content mt-[-68px]"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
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
      <Modal className="custom-modal-bg ant-modal-content mt-[-34px]"
        open={isModal2Open}
        onOk={handleOk2}
        onCancel={handleCancel2}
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
                      defaultChecked />
                  </div>
                  <div className="col-span-1 gap-2">
                    <label className="text-[#666666] text-[16px] mb-[3px]">Active</label>
                    <div><Switch className="mt-2"
                      checkedChildren={<CheckOutlined />}
                      unCheckedChildren={<CloseOutlined />}
                      defaultChecked /></div>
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
        open={isModal3Open}
        onOk={handleOk3}
        onCancel={handleCancel3}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">ADD SUBTASK</h3>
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
                      defaultChecked />
                  </div>
                  <div className="col-span-1 gap-2">
                    <label className="text-[#666666] text-[16px] mb-[3px]">Active</label>
                    <div><Switch className="mt-2"
                      checkedChildren={<CheckOutlined />}
                      unCheckedChildren={<CloseOutlined />}
                      defaultChecked /></div>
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
      <div className="bg-[#ffff] mt-4 rounded-[16px] min-h-[100vh] container shadow-md">
        <div className="mx-[24px] pt-[24px] flex justify-between items-center">
          <div className="flex">
            <select
              name="projectName"
              // value={projectName}
              // onChange={handleInputChange}
              className="mb-4 w-[164px] px-2 py-[8px] border rounded-[8px] text-[#00000] bg-[#EBEBEB] focus:outline-none"
            >
              <option value="">Select Project</option>
              <option value="project1">Project 1</option>
              <option value="project2">Project 2</option>
              <option value="project3">Project 3</option>
            </select>
            <Download />
          </div>
          <div className="flex gap-4">
            <div className="w-[275px] flex">
              <SearchOutlined className="absolute mt-3 ml-[10px] text-gray-500" />
              <input
                type="text"
                placeholder="Search"
                className="mb-4 w-full pl-[28px] pt-2 pb-2 pr-2 border rounded-[8px] bg-[#EBEBEB] focus:outline-none"
              />
            </div>
            <div onClick={showModal2} className='cursor-pointer flex justify-center rounded-[50%] h-[30px] w-[30px] bg-[#0C82EE] mt-[4px] ml-[auto]'>
              <PlusOutlined
                className='text-[#ffff] cursor-pointer'
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-[140px] text-center">
          <div className="col-span-1">
            <h3 className="text-[16px] font-semibold text-[#00000]">Task</h3>
          </div>
          <div className="col-span-4">
            <div className="grid grid-cols-8">
              <div className="col-span-1">
                <h3 className="text-[16px] font-semibold text-[#00000]">Project</h3>
              </div>
              <div className="col-span-1">
                <h3 className="text-[16px] font-semibold text-[#00000]">Client</h3>
              </div>
              <div className="col-span-1">
                <h3 className="text-[16px] font-semibold mr-8 text-[#00000]">Leader</h3>
              </div>
              <div className="col-span-1">
                <h3 className="text-[16px] mr-2 font-semibold text-[#00000]">Start Date</h3>
              </div>
              <div className="col-span-1">
                <h3 className="text-[16px] mr-8 font-semibold text-[#00000]">Due Date</h3>
              </div>
              <div className="col-span-1">
                <h3 className="text-[16px]  font-semibold text-[#00000] ">Sub Task</h3>
              </div>
              <div className="col-span-1">
                <h3 className="text-[16px]  font-semibold text-[#00000] ">Status</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="relative mx-[24px] px-[24px] py-[6px] shadow mt-4 rounded-[16px] bg-[#F6F6F6] grid grid-cols-5 gap-[100px] text-center">
          <div className="col-span-1">
            <div className="flex flex-col">
              <div>
                <div
                  className="text-[#5C5E64] text-start"
                  style={{ whiteSpace: "nowrap" }}
                >
                  Task 1
                </div>

              </div>
              <div className="flex gap-[8px] mt-[4px] items-center">
                <BsExclamationLg className="text-[20px] font-bold text-[gray]" />
                <button><Copy /></button>
                <button><Message /></button>
              </div>
            </div>
          </div>
          <div className="col-span-4">
            <div className="grid grid-cols-8 items-center">
              <div className="col-span-1 text-[12px] text-[#5C5E64] mr-4">
                <h3>Track Project</h3>
              </div>
              <div className="col-span-1 text-[12px] text-[#5C5E64]">
                <h3>Siddique Ahmed</h3>
              </div>
              <div className="col-span-1 text-[12px] text-[#5C5E64]">
                <h3>Bhushan Bunde</h3>
              </div>
              <div className="col-span-1 text-[12px] text-[#5C5E64]">
                <h3>20 Oct 2023</h3>
              </div>
              <div className="col-span-1 text-[12px] text-[#5C5E64]">
                <h3>20 Dec 2023</h3>
              </div>
              <div onClick={handleSubtaskClick} className="col-span-1 text-[12px] text-[#5C5E64] ml-4 cursor-pointer">
                <h3>04</h3>
              </div>
              <div className="col-span-2 text-[12px] text-[#5C5E64]">
                <div className="flex gap-[12px] justify-center items-center">
                  <div style={{ whiteSpace: "nowrap" }} className="flex bg-[purple] rounded-full text-[white] px-[14px] h-[24px] text-[9px] font-semibold items-center ">
                    In progress
                  </div>
                  <Dropdown overlay={actionMenu} placement="bottomRight" arrow>
                    <div className="cursor-pointer border-l-2 p-2">
                      <Action />
                    </div>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
        {isDropdownVisible && (
          <div>
            <div>
              <div style={{ transform: 'rotate(180deg)' }} className="absolute ml-8 mt-[-10px]">
                <BsArrow90DegLeft className="text-[40px] text-[#0C82EE]" />
              </div>
              <div className="mx-[78px] px-[24px] py-[6px] shadow mt-4 rounded-[16px] bg-[#F6F6F6] grid grid-cols-5 gap-[60px] text-center">
                <div className="col-span-1">
                  <div className="flex flex-col">
                    <div>
                      <div
                        className="text-[#5C5E64] text-start"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        Sub Task 1
                      </div>
                    </div>
                    <div className="flex gap-[8px] mt-[4px] items-center">
                      <BsExclamationLg className="text-[20px] font-bold text-[gray]" />
                      <button><Copy /></button>
                      <button><Message /></button>
                    </div>
                  </div>
                </div>
                <div className="col-span-4">
                  <div className="grid grid-cols-8 items-center">
                    <div className="col-span-1 text-[12px] text-[#5C5E64] text-start">
                      <h3>Track Project</h3>
                    </div>
                    <div className="col-span-1 text-[12px] text-[#5C5E64] mr-4">
                      <h3>Siddique Ahmed</h3>
                    </div>
                    <div className="col-span-1 text-[12px] text-[#5C5E64]">
                      <h3>Bhushan Bunde</h3>
                    </div>
                    <div className="col-span-1 text-[12px] text-[#5C5E64] ml-4">
                      <h3>20 Oct 2023</h3>
                    </div>
                    <div className="col-span-1 text-[12px] text-[#5C5E64] ml-8">
                      <h3>20 Dec 2023</h3>
                    </div>
                    <div className="col-span-1 text-[12px] text-[#5C5E64] text-end mr-[22px]">
                      <h3>04</h3>
                    </div>
                    <div className="col-span-2 text-[12px] text-[#5C5E64] ml-[80px]">
                      <div className="flex gap-[12px] justify-center items-center">
                        <div style={{ whiteSpace: "nowrap" }} className="flex bg-[purple] rounded-full text-[white] px-[14px] h-[24px] text-[9px] font-semibold items-center ">
                          In progress
                        </div>
                        <div className="cursor-pointer border-l-2 p-2">
                          <Action />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="absolute ml-8 mt-[-10px]">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="66" fill="#0C82EE" className="bi bi-arrow-return-right" viewBox="0 0 16 16">
                  <path fill-rule="evenodd" d="M1.5 1.5A.5.5 0 0 0 1 2v4.8a2.5 2.5 0 0 0 2.5 2.5h9.793l-3.347 3.346a.5.5 0 0 0 .708.708l4.2-4.2a.5.5 0 0 0 0-.708l-4-4a.5.5 0 0 0-.708.708L13.293 8.3H3.5A1.5 1.5 0 0 1 2 6.8V2a.5.5 0 0 0-.5-.10z" />
                </svg>
              </div>
              <div className="mx-[78px] px-[24px] py-[6px] shadow mt-4 rounded-[16px] bg-[#F6F6F6] grid grid-cols-5 gap-[60px] text-center">
                <div className="col-span-1">
                  <div className="flex flex-col">
                    <div>
                      <div
                        className="text-[#5C5E64] text-start"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        Sub Task 1
                      </div>

                    </div>
                    <div className="flex gap-[8px] mt-[4px] items-center">
                      <BsExclamationLg className="text-[20px] font-bold text-[gray]" />
                      <button><Copy /></button>
                      <button><Message /></button>
                    </div>
                  </div>
                </div>
                <div className="col-span-4">
                  <div className="grid grid-cols-8 items-center">
                    <div className="col-span-1 text-[12px] text-[#5C5E64] text-start">
                      <h3>Track Project</h3>
                    </div>
                    <div className="col-span-1 text-[12px] text-[#5C5E64] mr-4">
                      <h3>Siddique Ahmed</h3>
                    </div>
                    <div className="col-span-1 text-[12px] text-[#5C5E64]">
                      <h3>Bhushan Bunde</h3>
                    </div>
                    <div className="col-span-1 text-[12px] text-[#5C5E64] ml-4">
                      <h3>20 Oct 2023</h3>
                    </div>
                    <div className="col-span-1 text-[12px] text-[#5C5E64] ml-8">
                      <h3>20 Dec 2023</h3>
                    </div>
                    <div className="col-span-1 text-[12px] text-[#5C5E64] text-end mr-[22px]">
                      <h3>04</h3>
                    </div>
                    <div className="col-span-2 text-[12px] text-[#5C5E64] ml-[80px]">
                      <div className="flex gap-[12px] justify-center items-center">
                        <div style={{ whiteSpace: "nowrap" }} className="flex bg-[purple] rounded-full text-[white] px-[14px] h-[24px] text-[9px] font-semibold items-center ">
                          In progress
                        </div>
                        <div className="cursor-pointer border-l-2 p-2">
                          <Action />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default Leave;
