import { useEffect, useState } from "react";
import { Modal } from 'antd';
import { Table, Radio } from "antd";
// import CustomPagination from "../../../components/Pagination/Pagination";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/RouterConfig";
import Input from "../../../Components/Input/Input";
import Select from "../../../Components/Select/Select";
import { BsExclamationLg } from "react-icons/bs";
import { DatePicker, Space } from "antd";
import { DashboardAPI } from "../../../apis/dashboardapi";
import { ToastContainer, toast } from "react-toastify";
import { BiEdit, BiSolidEditAlt } from "react-icons/bi";
import dayjs from "dayjs";
import { SearchOutlined } from '@ant-design/icons'
import { Action, Clipboard, Copy, Download, Message, Tick } from "../../../Components/Icons/Icons";
import { PlusOutlined, CheckOutlined, CloseOutlined, DeleteOutlined, FormOutlined, DownOutlined } from '@ant-design/icons'
import { Progress } from 'antd';
import type { DatePickerProps } from 'antd';
import { Switch } from 'antd';


const { RangePicker } = DatePicker;

const Project = () => {
  // const [isOpen, setIsOpen] = useState(false);
  // const handleCloseModal = () => setIsOpen(false);
  // const handleOpenModal = () => setIsOpen(true);

  // const [loading, setLoading] = useState(false);

  // const [selectedData, setSelectedData] = useState<any>({});
  // const [edit, setEdit] = useState(false);

  // const [count, setCount] = useState({});
  // const navigate = useNavigate();

  // const [data, setData] = useState<any>([]);
  // const [employees, setEmployees] = useState<any>([]);

  // const getData = async () => {
  //   try {
  //     const [res1, res2] = await Promise.all([
  //       DashboardAPI.getProject(),
  //       DashboardAPI.getEmployeeList(),
  //     ]);

  //     if (res1.success) {
  //       setData(res1.data.values);
  //     }

  //     if (res2.success) {
  //       const empList = res2.data.values;
  //       const empTypes = Object.keys(empList);

  //       const empArr: any = [];

  //       empTypes.forEach((type) => {
  //         empList[type].forEach((emp: any) => {
  //           empArr.push({
  //             label: emp?.employee_name,
  //             value: emp?.emp_id,
  //             type: type,
  //           });
  //         });
  //       });

  //       setEmployees(empArr);
  //     }
  //   } catch (err: any) {
  //     toast.error(err.message || "Something went wrong");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const columns = [
  //   {
  //     title: "Project Name",
  //     dataIndex: "project_name",
  //     key: "project_name",
  //     render: (index: any, val: any) => {
  //       return (
  //         <p
  //           className="cursor-pointer"
  //           onClick={(e) => {
  //             navigate(ROUTES.TASK.root, {
  //               state: {
  //                 project_id: val?.project_id,
  //               },
  //             });
  //           }}
  //         >
  //           {index}
  //         </p>
  //       );
  //     },
  //   },
  //   {
  //     title: "Client",
  //     dataIndex: "project_client",
  //     key: "project_client",
  //     render: (index: any, val: any) => {
  //       return (
  //         <p className="cursor-pointer">
  //           {employees?.find((item: any) => item.value === index)?.label}
  //         </p>
  //       );
  //     },
  //   },
  //   // {
  //   //   title: "Description",
  //   //   dataIndex: "description",
  //   //   key: "description",
  //   // },

  //   {
  //     title: "Manager",
  //     dataIndex: "project_manager",
  //     key: "project_manager",
  //     render: (index: any, val: any) => {
  //       return (
  //         <p className="cursor-pointer">
  //           {employees?.find((item: any) => item.value === index)?.label}
  //         </p>
  //       );
  //     },
  //   },
  //   {
  //     title: "Leader",
  //     dataIndex: "project_leader",
  //     key: "project_leader",
  //     render: (index: any, val: any) => {
  //       return (
  //         <p className="cursor-pointer">
  //           {employees?.find((item: any) => item.value === index)?.label}
  //         </p>
  //       );
  //     },
  //   },
  //   {
  //     title: "Status",
  //     dataIndex: "status",
  //     key: "status",
  //     render: (index: any, val: any) => {
  //       return <p className="cursor-pointer">{index}</p>;
  //     },
  //   },
  //   {
  //     title: "Action",
  //     key: "action",
  //     render: (_: any, record: any) => {
  //       console.log(record);
  //       return access < 3 ? (
  //         <>
  //           {" "}
  //           <div className="flex gap-[10px] flex-row items-center">
  //             <button
  //               className="text-white py-[5px] h-[100%] px-[10px]"
  //               title="option"
  //               onClick={(e) => {
  //                 e.preventDefault();
  //                 setSelectedData(record);
  //                 setFormData({
  //                   ...record,
  //                 });
  //                 handleOpenModal();
  //                 setEdit(true);
  //               }}
  //             >
  //               <BiSolidEditAlt color="black" size={20} />
  //             </button>
  //           </div>
  //         </>
  //       ) : (
  //         "-"
  //       );
  //     },
  //   },
  // ];

  // const addProject = async () => {
  //   if (!formData?.project_client) {
  //     toast.error("Please select client");
  //     return;
  //   } else if (!formData.project_name) {
  //     toast.error("Please enter project name");
  //     return;
  //   } else if (!formData.start_date) {
  //     toast.error("Please enter start date");
  //     return;
  //   } else if (!formData.end_date) {
  //     toast.error("Please enter end date");
  //     return;
  //   } else if (!formData.project_manager) {
  //     toast.error("Please select project manager");
  //     return;
  //   }

  //   try {
  //     const res = await DashboardAPI.postProject({
  //       ...formData,
  //       project_members: formData.project_members,
  //     });
  //     if (res.success) {
  //       toast.success("Project Added Successfully");
  //       handleCloseModal();
  //       getData();
  //     }
  //   } catch (err: any) {
  //     toast.error(err.message || "Something went wrong");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const updateProject = async () => {
  //   try {
  //     setLoading(true);
  //     const res = await DashboardAPI.putProject(selectedData?.project_id, {
  //       ...formData,
  //     });
  //     if (res.success) {
  //       toast.success(res.message);
  //       handleCloseModal();
  //       getData();
  //     }
  //   } catch (err: any) {
  //     toast.error(err.message || "Something went wrong");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   getData();
  // }, []);

  // const [formData, setFormData] = useState({
  //   project_client: "",
  //   project_name: "",
  //   start_date: "",
  //   end_date: "",
  //   project_manager: "",
  //   project_leader: "",
  //   project_members: [],
  //   description: "",
  //   status: "",
  // });

  // const [access, setAccess] = useState<any>(
  //   localStorage.getItem("access_id") || null
  // );

  /// Project popup
  const [isPopupVisible, setIsPopupVisible] = useState(false);

  const handleMouseEnter = () => {
    setIsPopupVisible(true);
  };

  const handleMouseLeave = () => {
    setIsPopupVisible(false);
  };

  /// Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModal2Open, setIsModal2Open] = useState(false);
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

  const onChange: DatePickerProps['onChange'] = (date, dateString) => {
    console.log(date, dateString);
  };


  // const onChange = (checked: boolean) => {
  //   console.log(`switch to ${checked}`);
  // };

  return (
    // <div className="flex flex-col">
    //   <ToastContainer />
    //   {/* <Modal
    //     width={"80%"}
    //     className="bg-neutral-1"
    //     isOpen={isOpen}
    //     handleSubmit={edit ? updateProject : addProject}
    //     handleCancel={handleCloseModal}
    //   >
    //     <p className="text-lg font-semibold ">Add Project</p>
    //     <div className="grid grid-cols-2 gap-3 mt-[14px]">
    //       <div className="col-span-2">
    //         <Select
    //           className="w-full"
    //           label="Client"
    //           options={[
    //             ...employees?.filter((item: any) => item.type === "clients"),
    //           ]}
    //           placeholder="Select Client"
    //           value={formData.project_client || null}
    //           handleChange={(e: any) => {
    //             setFormData({ ...formData, project_client: e });
    //           }}
    //         />
    //       </div>

    //       <div className="col-span-2">
    //         <Input
    //           label="Project Name"
    //           placeholder="Enter Project Name"
    //           value={formData.project_name || ""}
    //           handleChange={(e: any) => {
    //             setFormData({ ...formData, project_name: e.target.value });
    //           }}
    //         />
    //       </div>
    //       <div className="col-span-2">
    //         <label
    //           className={"text-[#333333] opacity-70 font-medium text-[16px] "}
    //         >
    //           Description
    //         </label>
    //         <textarea
    //           onChange={(e) => {
    //             setFormData({ ...formData, description: e.target.value });
    //           }}
    //           value={formData.description || ""}
    //           placeholder="Enter Description"
    //           className="p-[8px] border-[1px] mt-[5px] border-gray-200 h-[100px] w-[100%] rounded-[8px]"
    //         />
    //       </div>

    //       <div className="col-span-1 flex flex-col gap-[5px]">
    //         <label
    //           className={"text-[#333333] opacity-70 font-medium text-[16px] "}
    //         >
    //           Date Range
    //         </label>
    //         <RangePicker
    //           className="h-[40px]"
    //           value={
    //             formData.start_date
    //               ? [dayjs(formData.start_date), dayjs(formData.end_date)]
    //               : null
    //           }
    //           onChange={(e, k) => {
    //             setFormData({
    //               ...formData,
    //               start_date: k[0],
    //               end_date: k[1],
    //             });
    //           }}
    //         />
    //       </div>

    //       <Select
    //         className="w-full"
    //         label="Employee"
    //         multiple
    //         options={[
    //           ...employees?.filter((item: any) => item.type !== "clients"),
    //         ]}
    //         placeholder="Select Employee"
    //         value={formData.project_members || null}
    //         handleChange={(e: any) => {
    //           setFormData({ ...formData, project_members: e });
    //         }}
    //       />
    //       <Select
    //         className="w-full"
    //         label="Project Leader"
    //         options={[
    //           ...employees?.filter((item: any) => item.type !== "clients"),
    //         ]}
    //         placeholder="Select Leader"
    //         value={formData.project_leader || null}
    //         handleChange={(e: any) => {
    //           setFormData({ ...formData, project_leader: e });
    //         }}
    //       />
    //       <Select
    //         className="w-full"
    //         label="Project Manager"
    //         options={[
    //           ...employees?.filter((item: any) => item.type !== "clients"),
    //         ]}
    //         placeholder="Select Manager"
    //         value={formData.project_manager || null}
    //         handleChange={(e: any) => {
    //           setFormData({ ...formData, project_manager: e });
    //         }}
    //       />

    //       <Select
    //         className="w-full"
    //         label="Status"
    //         options={[
    //           { label: "Pending", value: "pending" },
    //           { label: "In Progress", value: "progress" },
    //           { label: "Completed", value: "completed" },
    //           { label: "Update", value: "update" },
    //         ]}
    //         placeholder="Select Status"
    //         value={formData.status || null}
    //         handleChange={(e: any) => {
    //           setFormData({ ...formData, status: e });
    //         }}
    //       />
    //     </div>
    //   </Modal> */}

    //   {/* <div className="flex justify-between items-center">
    //     <p className="text-lg front-semibold">Projects</p>

    //     <div className="flex gap-[10px] flex-row items-center">
    //       <input
    //         type="text"
    //         placeholder="Search"
    //         className="border-[1px] border-[#E9E9E9] rounded-[4px] py-[5px] h-[100%] px-[10px] h-[40px]"
    //       />
    //       {access < 3 && (
    //         <button
    //           className="bg-black py-[8px] px-[20px] rounded-[4px] text-white  "
    //           onClick={handleOpenModal}
    //         >
    //           {" "}
    //           + Project
    //         </button>
    //       )}
    //     </div>
    //   </div> */}

    //   {/* <div className="grid grid-cols-3 mt-[30px]">
    //     <Select
    //       className="w-full"
    //       label="Select Client"
    //       options={[
    //         ...employees?.filter((item: any) => item.type === "clients"),
    //       ]}
    //       placeholder="Select Client"
    //       // value={filters.project || null}
    //       handleChange={(e: any) => {
    //         // setFilters({ ...filters, project: e });
    //       }}
    //     />
    //   </div> */}

    //   {/* <div className="mt-[30px]">
    //     <Table columns={columns} dataSource={data} />
    //   </div> */}
    // </div>
    <div className="min-h-[100vh] container mx-auto">
      <ToastContainer />
      <Modal className="custom-modal-bg ant-modal-content mt-[-34px]"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">EDIT PROJECT</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input
              label="Project Name *"
            />
            <div className="flex flex-col">
              <label className="text-[16px] text-[#666666] mb-[3px]">Project Description</label>
              <textarea
                className="h-[68px] rounded-[8px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Client'
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white">
              <Select
                placeholder='Manger'
                className="border-none pt-[4px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white">
              <Select
                placeholder='Leader'
                className="border-none pt-[4px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                    onChange={onChange}
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                    onChange={onChange}
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <label className="text-[#666666] text-[16px] mb-[3px]">Client Reviewed</label>
                <div className="w-full text-center rounded-[10px] bg-white">
                  <Select
                    placeholder='No'
                    className="border-none pt-[4px]"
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
                <label className="text-[#666666] text-[16px] mb-[3px]">Client Reviewed</label>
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
            <h3 className="text-center font-semibold text-[16px]">ADD PROJECT</h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input
              label="Project Name *"
            />
            <div className="flex flex-col">
              <label className="text-[16px] text-[#666666] mb-[3px]">Project Description</label>
              <textarea
                className="h-[68px] rounded-[8px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white ">
              <Select
                placeholder='Client'
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white">
              <Select
                placeholder='Manger'
                className="border-none pt-[4px]"
              />
            </div>
            <div className="w-full text-center rounded-[10px] bg-white">
              <Select
                placeholder='Leader'
                className="border-none pt-[4px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Start Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                    onChange={onChange}
                  />
                </div>
              </div>
              <div className="col-span-1">
                <div className="flex flex-col">
                  <label className="text-[#666666] text-[16px] mb-[3px]">Due Date*</label>
                  <DatePicker
                    className="rounded-[8px] h-[40px]"
                    onChange={onChange}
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
        <div className=" mx-[24px] pt-[24px] flex justify-between items-center">
          <div className="flex gap-[40px]">
            <div className="flex">
              <select
                name="projectName"
                // value={projectName}
                // onChange={handleInputChange}
                className="mb-4 w-[164px] px-2 py-[8px] border rounded-[8px] text-[#00000] bg-[#EBEBEB] focus:outline-none"
              >
                <option value="">Select Client</option>
                <option value="project1">Client 1</option>
                <option value="project2">Client 2</option>
                <option value="project3">Client 3</option>
              </select>
              <Download />
            </div>
            <div className="flex">
              <select
                name="projectName"
                // value={projectName}
                // onChange={handleInputChange}
                className="mb-4 w-[164px] px-2 py-[8px] border rounded-[8px] text-[#00000] bg-[#EBEBEB] focus:outline-none"
              >
                <option value="">Select Status</option>
                <option value="project1">In progress</option>
                <option value="project2">In progress</option>
                <option value="project3">In progress</option>
              </select>
              <Download />
            </div>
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
            <h3 className="text-[16px] font-semibold text-[#00000]">Project</h3>
          </div>
          <div className="col-span-4">
            <div className="grid grid-cols-9">
              <div className="col-span-1">
                <h3 className="text-[16px] font-semibold text-[#00000]">Client</h3>
              </div>
              <div className="col-span-1">
                <h3 className="text-[16px] font-semibold text-[#00000]">Manager</h3>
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
                <h3 className="text-[16px] mr-12 font-semibold text-[#00000]">Task</h3>
              </div>
              <div className="col-span-1">
                <h3 className="text-[16px] font-semibold text-[#00000] text-start">Members</h3>
              </div>
              <div className="col-span-2">
                <h3 className="text-[16px] font-semibold text-center text-[#00000] mr-32">Status</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-[24px] px-[24px] py-[6px] shadow mt-4 rounded-[16px] bg-[#F6F6F6] grid grid-cols-5 gap-[100px] text-center">
          <div className="col-span-1">
            <div className="flex flex-col">
              <div className="popup-container">
                <div
                  className="element text-[#5C5E64]"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  style={{ whiteSpace: "nowrap" }}
                >
                  Lorem ipsum dolor sit amet
                </div>
                {isPopupVisible && (
                  <div className="popup text-start">
                    <span className="font-semibold">Project Description:</span> Lorem ipsum dolor sit amet consectetur. Pharetra turpis venenatis risus tortor pellentesque interdum. Commodo amet congue sapien tortor vel molestie at sed. Libero et in in lacinia etiam pellentesque urna justo. Egestas in augue interdum nec. Sagittis tortor nisi sit lacinia. Faucibus.
                  </div>
                )}
              </div>
              <div className="flex gap-[8px] mt-[4px] items-center">
                <BsExclamationLg className="text-[20px] font-bold text-[gray] ml-2" />
                <button><Tick /></button>
                <button><Copy /></button>
                <button><Message /></button>
                <button><Clipboard /></button>
                <h3 className="text-[12px] text-[grey] font-semibold">R2</h3>
              </div>
            </div>
          </div>
          <div className="col-span-4">
            <div className="grid grid-cols-9">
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
              <div className="col-span-1 text-[12px] text-[#5C5E64]">
                <h3>T2</h3>
              </div>
              <div className="col-span-1 text-[12px] text-[#5C5E64]">
                <h3>26</h3>
              </div>
              <div className="col-span-2 text-[12px] text-[#5C5E64] ml-[66px]">
                <div className="flex gap-[12px] justify-center">
                  <div style={{ whiteSpace: "nowrap" }} className="flex bg-[purple] rounded-full text-[white] px-[14px] h-[24px] text-[9px] font-semibold items-center ">
                    In progress
                  </div>
                  <div>
                    <Progress
                      type="circle"
                      width={30}
                      percent={75}
                      format={(percent) => (
                        <span style={{ fontSize: '10px' }}>{percent}%</span>
                      )}
                    />
                  </div>
                  <div onClick={showModal} className="cursor-pointer border-l-2 p-2">
                    <Action />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-[24px] px-[24px] py-[6px] shadow mt-4 rounded-[16px] bg-[#F6F6F6] grid grid-cols-5 gap-[100px] text-center">
          <div className="col-span-1">
            <div className="flex flex-col">
              <div className="popup-container">
                <div
                  className="element text-[#5C5E64]"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  style={{ whiteSpace: "nowrap" }}
                >
                  Lorem ipsum dolor sit amet
                </div>
                {isPopupVisible && (
                  <div className="popup text-start">
                    <span className="font-semibold">Project Description:</span> Lorem ipsum dolor sit amet consectetur. Pharetra turpis venenatis risus tortor pellentesque interdum. Commodo amet congue sapien tortor vel molestie at sed. Libero et in in lacinia etiam pellentesque urna justo. Egestas in augue interdum nec. Sagittis tortor nisi sit lacinia. Faucibus.
                  </div>
                )}
              </div>
              <div className="flex gap-[8px] mt-[4px] items-center">
                <BsExclamationLg className="text-[20px] font-bold text-[gray] ml-2" />
                <button><Tick /></button>
                <button><Copy /></button>
                <button><Message /></button>
                <button><Clipboard /></button>
                <h3 className="text-[12px] text-[grey] font-semibold">R2</h3>
              </div>
            </div>
          </div>
          <div className="col-span-4">
            <div className="grid grid-cols-9">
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
              <div className="col-span-1 text-[12px] text-[#5C5E64]">
                <h3>T2</h3>
              </div>
              <div className="col-span-1 text-[12px] text-[#5C5E64]">
                <h3>26</h3>
              </div>
              <div className="col-span-2 text-[12px] text-[#5C5E64] ml-[66px]">
                <div className="flex gap-[12px] justify-center">
                  <div style={{ whiteSpace: "nowrap" }} className="flex bg-[purple] rounded-full text-[white] px-[14px] h-[24px] text-[9px] font-semibold items-center ">
                    In progress
                  </div>
                  <div>
                    <Progress
                      type="circle"
                      width={30}
                      percent={75}
                      format={(percent) => (
                        <span style={{ fontSize: '10px' }}>{percent}%</span>
                      )}
                    />
                  </div>
                  <div className="border-l-2 p-2">
                    <Action />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-[24px] px-[24px] py-[6px] shadow mt-4 rounded-[16px] bg-[#F6F6F6] grid grid-cols-5 gap-[100px] text-center">
          <div className="col-span-1">
            <div className="flex flex-col">
              <div className="popup-container">
                <div
                  className="element text-[#5C5E64]"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  style={{ whiteSpace: "nowrap" }}
                >
                  Lorem ipsum dolor sit amet
                </div>
                {isPopupVisible && (
                  <div className="popup text-start">
                    <span className="font-semibold">Project Description:</span> Lorem ipsum dolor sit amet consectetur. Pharetra turpis venenatis risus tortor pellentesque interdum. Commodo amet congue sapien tortor vel molestie at sed. Libero et in in lacinia etiam pellentesque urna justo. Egestas in augue interdum nec. Sagittis tortor nisi sit lacinia. Faucibus.
                  </div>
                )}
              </div>
              <div className="flex gap-[8px] mt-[4px] items-center">
                <BsExclamationLg className="text-[20px] font-bold text-[gray] ml-2" />
                <button><Tick /></button>
                <button><Copy /></button>
                <button><Message /></button>
                <button><Clipboard /></button>
                <h3 className="text-[12px] text-[grey] font-semibold">R2</h3>
              </div>
            </div>
          </div>
          <div className="col-span-4">
            <div className="grid grid-cols-9">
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
              <div className="col-span-1 text-[12px] text-[#5C5E64]">
                <h3>T2</h3>
              </div>
              <div className="col-span-1 text-[12px] text-[#5C5E64]">
                <h3>26</h3>
              </div>
              <div className="col-span-2 text-[12px] text-[#5C5E64] ml-[66px]">
                <div className="flex gap-[12px] justify-center">
                  <div style={{ whiteSpace: "nowrap" }} className="flex bg-[purple] px-[14px] h-[24px] text-[9px] rounded-full text-[white]  font-semibold items-center ">
                    In progress
                  </div>
                  <div>
                    <Progress
                      type="circle"
                      width={30}
                      percent={75}
                      format={(percent) => (
                        <span style={{ fontSize: '10px' }}>{percent}%</span>
                      )}
                    />
                  </div>
                  <div className="border-l-2 p-2">
                    <Action />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Project;
