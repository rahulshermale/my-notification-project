import React from 'react'
import { useEffect, useState } from "react";
import { Table, Radio, Space } from "antd";
import { BsFillTrash3Fill } from "react-icons/bs";
import { FormOutlined, PlusOutlined } from '@ant-design/icons'
import { Button, Modal } from 'antd';
import Input from "../../../Components/Input/Input";
import type { DatePickerProps } from 'antd';
import { DatePicker } from 'antd';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { TimePicker } from 'antd';
import { Dropdown, Menu } from 'antd';


dayjs.extend(customParseFormat);

const onChange: DatePickerProps['onChange'] = (date, dateString) => {
  console.log(date, dateString);
};

const onChangeTime = (time: Dayjs, timeString: string) => {
  console.log(time, timeString);
};


type Props = {}
function DailyActivity({ }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  const dataSource = [
    {
      key: '1',
      activity_date: '12-12-2023',
    },
  ];

  const columns = [
    {
      title: 'Activity Date',
      dataIndex: 'activity_date',
      key: 'activity_date',

    },
    {
      title: 'Update',
      dataIndex: 'update',
      key: 'update',
      render: (text: string) => (
        <FormOutlined className="text-[20px] font-bold text-[#0C82EE]" style={{ cursor: 'pointer' }}
        />
      ),
    },
    {
      title: 'Delete',
      dataIndex: 'delete',
      key: 'delete',
      render: (text: string) => (
        <BsFillTrash3Fill className='text-[#5C5E64] cursor-pointer text-[18px]' />
      ),
    },
  ];

  const dataSource2 = [
    {
      key: '1',
      activity_name: 'xyzxyxy',
      start_time:'4:30PM',
      end_time:'4:30PM',
    },
  ];

  const column2 = [
    {
      title: 'Activity Name',
      dataIndex: 'activity_name',
      key: 'activity_name',
      width: 648,
    },
    {
      title: 'Start Time',
      dataIndex: 'start_time',
      key: 'start_time',
    },
    {
      title: 'End Time',
      dataIndex: 'end_time',
      key: 'end_time',
    },
  ];

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleMenuClick = (key: React.Key) => {
    // if (key === "1") {
    //   showModal();
    // } else if (key === "2") {
    //   showModal3();
    // }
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

  return (
    <div className="min-h-[100vh] container mx-auto">
      <Modal className="custom-modal-bg ant-modal-content"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">CREATE DAILY ACTIVITY</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <div className="flex flex-col">
              <label className="text-[#666666] text-[16px] mb-[3px]">Activity Date</label>
              <DatePicker
                className='h-[42px]'
                onChange={onChange} />
            </div>
            <Input
              label="Activity Name"
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Time</label>
                  <TimePicker
                    className='h-[42px]'
                    onChange={onChange} defaultOpenValue={dayjs('00:00:00', 'HH:mm:ss')} />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">End Time</label>
                  <TimePicker
                    className='h-[42px]'
                    onChange={onChange} defaultOpenValue={dayjs('00:00:00', 'HH:mm:ss')} />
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
      <div className="bg-[#ffff] mt-4 rounded-[16px] min-h-[100vh] container shadow-md">
        <div>
          <div className="bg-[#ffff] mt-4 rounded-[16px] min-h-[100vh] container shadow-md">
            <div className="flex justify-end">
              <button className="mt-2 mr-4 flex bg-[#FD3798] font-semibold text-[white] text-[12px] items-center gap-2 rounded p-[8px]"
                onClick={showModal}
              >
                Create Activity
                <PlusOutlined
                  className='text-[white]'
                />
              </button>
            </div>
            <div className='px-[20px] cursor-pointer' onClick={handleSubtaskClick}>
              <Table
                dataSource={dataSource}
                columns={columns}
                pagination={false}
                className="custom-table"
              />
            </div>
            {isDropdownVisible && (
              <div>
                <div className='px-[20px]'>
                  <Table
                    dataSource={dataSource2}
                    columns={column2}
                    pagination={false}
                    className="custom-table"
                  />
                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default DailyActivity