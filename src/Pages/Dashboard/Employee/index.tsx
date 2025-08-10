import { useEffect, useState } from "react";
import moment from "moment-timezone";
// import Input from "../../../Components/Input";
import Input from "../../../Components/Input/Input";

import { Table, Radio } from "antd";
// import Modal from "../../../Components/Modal";
// import CustomPagination from "../../../components/Pagination/Pagination";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../routes/RouterConfig";
import Select from "../../../Components/Select/Select";
import { ToastContainer, toast } from "react-toastify";
import { DashboardAPI } from "../../../apis/dashboardapi";
import Loader from "../../../Components/Loader";
import { BiSolidEditAlt } from "react-icons/bi";
import { SearchOutlined } from "@ant-design/icons";
import { Download } from "../../../Components/Icons/Icons";
import { Tabs } from "antd";
import { Switch } from "antd";
import { timezoneData } from "../../../Components/TimeZone/TimeCountry";

import {
  PlusOutlined,
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  FormOutlined,
} from "@ant-design/icons";
import { Button, Modal } from "antd";
import { TimePicker } from "antd";
import Register from "../../Auth/Register";

// const onChange = (key: string) => {
//   console.log(key);
// };

// const items: TabsProps['items'] = [
//   {
//     key: '1',
//     label: 'Tab 1',
//     children: 'Content of Tab Pane 1',
//   },
//   {
//     key: '2',
//     label: 'Tab 2',
//     children: 'Content of Tab Pane 2',
//   },
//   {
//     key: '3',
//     label: 'Tab 3',
//     children: 'Content of Tab Pane 3',
//   },
// ];

const Employee = () => {
  const [selectedEmpId, setSelectedEmpId] = useState<any>({});
  const [selectedClientId, setSelectedClientId] = useState<any>({});
  const [step, setStep] = useState(1);

  const [isOpen, setIsOpen] = useState(false);

  const [viewState, setViewState] = useState("employee");

  const [time, setTime] = useState(moment().tz("UTC"));
  const [country, setCountry] = useState("");

  const handleCloseModal = () => {
    setIsOpen(false);
    setFormData({
      name: "",
      email: "",
      access_id: "",
      country: "",
      role: "",
      No_Of_Leave: "",
      isActive: true,
    });
    setEdit(false);
  };
  const handleOpenModal = () => setIsOpen(true);
  const [edit, setEdit] = useState(false);

  const [selectedEmployee, setSelectedEmployee] = useState<any>({});

  const [loading, setLoading] = useState(false);

  const [count, setCount] = useState({});
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [clientData, setClientData] = useState([]);
  const [timePass, setTimePass] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(moment().tz(country));
    }, 1000);
    // console.log(country + "Selectd Country");
    // console.log(time.format() + "Selectd Country time");

    return () => clearInterval(interval);
  }, [country]);

  const getData = async () => {
    try {
      setLoading(true);
      /************************************* */

      // const response = await fetch(
      //   "http://localhost:8000/digiapp/get_employee_list"
      // );

      // console.log(response.ok);
      // console.log(response.status);

      // const data11 = await response.json();

      // setData(data11);

      /*********************************** */

      const res = await DashboardAPI.getEmployeeList();
      console.log(res.success + " getEmpolyee Called");
      if (res.success) {
        setData(res.data);

        const empNameArray = res.data.map((item:any) => ({ value: item.emp_name ,lable :item.emp_name}));

        //   or

        // const empNameArray=res.data.filter((item :any)=>({item==="project"}))

        console.log("filterdArray");
        console.log(empNameArray);
        
        setTimePass(empNameArray);
        console.log(timePass);
        // Set data if successful
      } else {
        console.error("Error:", res.error);
        toast.error(res.error); // Display error message using toast
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /*******************  Get   Client   **********************************************  */
  // console.log(cont);

  const getClientData = async () => {
    try {
      setLoading(true);
      /************************************* */

      const res = await DashboardAPI.getClientList();

      if (res.success) {
        setClientData(res.data);
        // Set data if successful
      } else {
        console.error("Error:", res.error);
        toast.error(res.error); // Display error message using toast
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  /************************************************************************************************ */

  const [formDataClient, setFormDataClient] = useState({
    client_name: "",
    client_email: "",
    // access_id: "",
    country: "",
    Compny_Details: {
      company_name: "",
      company_loc: "",
    },
    project_details: {
      Project_id: "",
      project_name: "",
    },
  });

  const addClient = async () => {
    if (!formDataClient.client_name || !formDataClient.client_email) {
      toast.error("Please fill all the fields");
      return;
    }

    try {
      Object.keys(formDataClient).forEach((key) => {
        console.log(formDataClient);
      });

      setLoading(true);
      const res = await DashboardAPI.AddClientDetails({
        clients_name: formDataClient?.client_name,
        ...formDataClient,
      });
      if (res.success) {
        toast.success(res.message);
        handleCloseModal();
        getData();
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");

    } finally {
      setLoading(false);
      handleCloseModal();
    }
  };

  /**************************************************************************************************/

  const updateClients = async (e: any) => {
    // e.preventDefault();
    try {
      Object.keys(formDataClient).forEach((key) => {
        console.log(formDataClient);
        console.log("edit formData");
      });

      console.log(selectedClientId + " Selected Client");

      setLoading(true);
      const res = await DashboardAPI.updateClientDetails(selectedClientId, {
        // const res = await DashboardAPI.putEmployee(selectedEmployee?.emp_id, {
        clients_name: formDataClient?.client_name,
        ...formDataClient,
      });
      if (res.success) {
        toast.success(res.message);
        handleCloseModal();
        getData();
      } else {
        toast.error(res.error);
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
      
    }
  };

  /*********************************************************************************************** */
  const columnsEmployee = [
    {
      title: "Employee Name",
      dataIndex: "employee_name",
      key: "employee_name",
      render: (index: any, val: any) => {
        return (
          <p
            className="cursor-pointer"
            onClick={(e) => {
              console.log(index, val);
              //   navigate(ROUTES.Doctor.AppointmentHistory + "/" + val.id);
            }}
          >
            {index}
          </p>
        );
      },
    },
    {
      title: "Role",
      dataIndex: "type",
      key: "type",
      render: (index: any, val: any) => {
        return (
          <p
            className="cursor-pointer"
            onClick={(e) => {
              console.log(index, val);
              //   navigate(ROUTES.Doctor.AppointmentHistory + "/" + val.id);
            }}
          >
            {index}
          </p>
        );
      },
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: any) => {
        console.log(record);
        return access < "3" ? (
          <>
            {" "}
            <div className="flex gap-[10px] flex-row items-center">
              <button
                className="text-white py-[5px] h-[100%] px-[10px]"
                title="option"
                onClick={(e) => {
                  e.preventDefault();
                  setFormData({
                    name: record.employee_name,
                    email: record.email,
                    access_id: record.access_id,
                    country: record.country,
                    role: record.role,
                    No_Of_Leave: record.No_Of_Leave,
                    isActive: record.isActive,
                  });
                  setSelectedEmployee(record.emp_id);
                  handleOpenModal();
                  setEdit(true);
                }}
              >
                <BiSolidEditAlt color="black" size={20} />
              </button>
            </div>
          </>
        ) : (
          "-"
        );
      },
    },
  ];

  const columnsClient = [
    {
      title: "Client Name",
      dataIndex: "employee_name",
      key: "employee_name",
      render: (index: any, val: any) => {
        return (
          <p
            className="cursor-pointer"
            onClick={(e) => {
              console.log(index, val);
              //   navigate(ROUTES.Doctor.AppointmentHistory + "/" + val.id);
            }}
          >
            {index}
          </p>
        );
      },
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Members",
      dataIndex: "members",
      key: "members",
    },
    {
      title: "Action",
      key: "action",
      render: (_: any, record: any) => {
        return access < 3 ? (
          <>
            {" "}
            <div className="flex gap-[10px] flex-row items-center">
              <button
                className="text-white py-[5px] h-[100%] px-[10px]"
                title="option"
                onClick={(e) => {
                  e.preventDefault();
                  setFormData({
                    name: record.employee_name,
                    email: record.email,
                    access_id: record.access_id,
                    country: record.country,
                    role: record.role,
                    No_Of_Leave: record.No_Of_Leave,
                    isActive: record.isActive,
                  });
                  handleOpenModal();
                  setEdit(true);
                }}
              >
                <BiSolidEditAlt color="black" size={20} />
              </button>
            </div>
          </>
        ) : (
          "-"
        );
      },
    },
  ];

  const [value, setValue] = useState(1);

  useEffect(() => {
    getData();
    getClientData();
  }, []);

  // const [isActive, setIsActive] = useState(true);

  const handleSwitchChange = (checked: boolean) => {
    // setIsActive(checked);
    // Update the state based on the switch status
    setFormData({ ...formData, isActive: checked });
  };
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    access_id: "",
    country: "",
    role: "",
    No_Of_Leave: "",
    isActive: true,
  });

  const addEmployee = async () => {
    if (!formData.name || !formData.email) {
      toast.error("Please fill all the fields");
      return;
    }

    try {
      setLoading(true);
      const res = await DashboardAPI.postEmployee({
        employee_name: formData?.name,
        ...formData,
      });
      if (res.success) {
        toast.success(res.message);
        handleCloseModal();
        getData();

        
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
      handleCloseModal();
      setEdit(false);
    }
  };

  const updateEmployee = async (e: any) => {
    // e.preventDefault();
    try {
      console.log(selectedEmpId + " sSelected Id");

      setLoading(true);
      const res = await DashboardAPI.putEmployee(selectedEmpId, {
        // const res = await DashboardAPI.putEmployee(selectedEmployee?.emp_id, {
        employee_name: formData?.name,
        ...formData,
      });
      if (res.success) {
        toast.success(res.message);
        handleCloseModal();
        getData();
      } else {
        toast.error(res.error);
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /************************FOR CLIENTS   ********************************** */

  const [access, setAccess] = useState<any>(
    localStorage.getItem("access_id") || null
  );
  /////###  for Employee ###///////
  interface RecordType1 {
    time: string; // Adjust the type according to your data structure

    // Other fields...
  }
  interface RecordType {
    //  emp_id: number;
    emp_id: number;
    time: string; // Adjust the type according to your data structure
    // Other fields...
  }
  const { TabPane } = Tabs;

  const data1 = [
    {
      emp_id: 1,
      key: "1",
      emp_name: "Siddique Ahmed",
      role: "Admin",
      project: "Admin",
      meetingTitle: "siddiqueahmed@gmail.com",
      email: "siddiqueahmed@gmail.com",
      time: "11:00 am",
    },
    {
      emp_id: 2,
      key: "2",
      emp_name: "Siddique Ahmed",
      role: "Manager",
      project: "Admin",
      meetingTitle: "siddiqueahmed@gmail.com",
      email: "siddiqueahmed@gmail.com",
      time: "11:00 am",
    },
  ];
  const columns = [
    {
      title: "Employee Name",
      dataIndex: "emp_name",
      key: "emp_name",
      className: "custom-table",
    },
    {
      title: "Employee Role",
      dataIndex: "role",
      key: "project",
    },
    {
      title: "Employee E-mail",
      dataIndex: "email",
      key: "meetingTitle",
    },

    {
      title: "Active",
      dataIndex: "active",
      render: (isActive: boolean) =>
        isActive ? (
          <Switch
            checked={isActive}
            checkedChildren={<CheckOutlined />}
            unCheckedChildren={<CloseOutlined />}
            defaultChecked // Assuming 'Active' is the value that means 'true' for the switch
          />
        ) : (
          <Switch
            checked={isActive}
            checkedChildren={<CheckOutlined />}
            unCheckedChildren={<CloseOutlined />}
          />
        ),
    },
    {
      title: "Action",
      dataIndex: "emp_id",
      key: "emp_id",
      render: (emp_id: number, record: RecordType) => (
        <FormOutlined
          className="text-[20px] font-bold text-[#0C82EE]"
          style={{ cursor: "pointer" }}
          onClick={() => {
            setSelectedEmpId(emp_id);

            showModal2();
          }}
        />
      ),
    },
  ];
  const handleIconClick = (record: RecordType) => {
    // Handle the action when the icon is clicked
    console.log(`Icon clicked for record with time: ${record.time}`);
    // You can perform your specific action here
  };

  /////###  for client ###///////

  const data2 = [
    {
      client_id: "1",
      companyName: "Company 1",
      client_name: "Siddique Ahmed",
      client_email: "siddiqueahmed@gmail.com",
      time: "11:00 am",
      Compny_Details: {
        comp_name: "Wipro",
      },
    },
    {
      client_id: "2",
      companyName: "Company 2",
      client_name: "Siddique Ahmed",
      client_email: "siddiqueahmed@gmail.com",
      time: "11:00 am",
      Compny_Details: {
        comp_name: "Wipro",
      },
    },
  ];

  const columnClient = [
    {
      title: "Company",
      dataIndex: ["Compny_Details", "comp_name"],
      key: "comp_name",
      className: "custom-table",
    },
    {
      title: "Client Name",
      dataIndex: "client_name",
      key: "client_name",
    },
    {
      title: "Client E-mail",
      dataIndex: "client_email",
      key: "client_email",
    },
    {
      title: "Action",
      dataIndex: "client_id",
      key: "client_id",
      render: (client_id: number, record: RecordType1) => (
        <FormOutlined
          className="text-[20px] font-bold text-[#0C82EE]"
          style={{ cursor: "pointer" }}
          onClick={() => {
            setSelectedClientId(client_id);
            showModal4();
          }}
        />
      ),
      /********** */

      /**** */
    },
  ];

  /////###  for outsourced ###///////
  {
    const data3 = [
      {
        key: "1",
        outsourceCompany: "Company 1",
        name: "Siddique Ahmed",
        email: "siddiqueahmed@gmail.com",
        time: "11:00 am",
      },
      {
        key: "2",
        outsourceCompany: "Company 2",
        name: "Bhushan Bunde",
        email: "siddiqueahmed@gmail.com",
        time: "11:00 am",
      },
    ];
  }
  const columns3 = [
    {
      title: "Outsource company",
      dataIndex: "outsourceCompany",
      key: "outsourceCompany",
      className: "custom-table",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "E-mail",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Action",
      dataIndex: "time",
      key: "time",
      render: (text: string, record: RecordType) => (
        <FormOutlined
          className="text-[20px] font-bold text-[#0C82EE]"
          style={{ cursor: "pointer" }}
          onClick={showModal6}
        />
      ),
    },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModal2Open, setIsModal2Open] = useState(false);
  const [isModal3Open, setIsModal3Open] = useState(false);
  const [isModal4Open, setIsModal4Open] = useState(false);
  const [isModal5Open, setIsModal5Open] = useState(false);
  const [isModal6Open, setIsModal6Open] = useState(false);

  // employee modal //
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  function updateUsers() {
    // navigate(`/update`);
  }
  const showModal2 = () => {
    setIsModal2Open(true);
  };

  const handleOk2 = () => {
    setIsModal2Open(false);
  };

  const handleCancel2 = () => {
    setIsModal2Open(false);
  };

  // client modal //
  const showModal3 = () => {
    setIsModal3Open(true);
  };

  const handleOk3 = () => {
    setIsModal3Open(false);
  };

  const handleCancel3 = () => {
    setIsModal3Open(false);
  };

  // Edit client //
  const showModal4 = () => {
    setIsModal4Open(true);
  };

  const handleOk4 = () => {
    setIsModal4Open(false);
  };

  const handleCancel4 = () => {
    setIsModal4Open(false);
  };

  // ADD OUTSOURCE //
  const showModal5 = () => {
    setIsModal5Open(true);
  };

  const handleOk5 = () => {
    setIsModal5Open(false);
  };

  const handleCancel5 = () => {
    setIsModal5Open(false);
  };

  // EDIT OUTSOURCE //
  const showModal6 = () => {
    setIsModal6Open(true);
  };

  const handleOk6 = () => {
    setIsModal6Open(false);
  };

  const handleCancel6 = () => {
    setIsModal6Open(false);
  };

  return (
    <div className="flex flex-col">
      <ToastContainer />
      <Modal
        className="custom-modal-bg ant-modal-content mt-[68px]"
        open={isModal2Open}
        onOk={handleOk2}
        onCancel={handleCancel2}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">
              EDIT EMPLOYEE
            </h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input label="Employee Name *" />

            <Input label="Employee E-mail *" type="email" />
          </div>

          <div className="text-stone-500">Role</div>
          <div className="w-full text-center rounded-[10px] bg-white">
            <Select
              options={[
                { label: "Select Type" },
                { label: "Admin", value: "Admin" },
                { label: "Manager", value: "Manager" },
                { label: "Leader", value: "Leader" },
                { label: "Employee", value: "Employee" },
              ]}
              value={formData.role || null}
              handleChange={(e: any) => {
                setFormData({
                  ...formData,
                  role: e,
                  // access_id: e,
                });
              }}
              placeholder="Role"
            />
          </div>
          <br />
          <div className="w-full text-center rounded-[10px] bg-white">
            <Select
              placeholder="Select country"
              options={timezoneData}
              value={formData.country || null}
              handleChange={(e: any) => {
                setCountry(formData.country);
                setFormData({
                  ...formData,
                  country: e,
                });
              }}
            />
          </div>

          <div className="w-full">
            <Input
              label="No. of Leave"
              type="text"
              className="rounded-[10px]"
              value={formData.No_Of_Leave}
              handleChange={(e: any) =>
                setFormData({ ...formData, No_Of_Leave: e.target.value })
              }
            />
          </div>
          <div className="flex items-center mt-[12px] gap-2">
            <h3 className="text-[#666666] text-[12px]">Active</h3>
            <Switch
              className="text-[#666666]"
              checkedChildren={<CheckOutlined />}
              unCheckedChildren={<CloseOutlined />}
              checked={formData.isActive} // Set the switch status based on the state
              onChange={handleSwitchChange}

              // defaultChecked
            />
          </div>
          <div className="flex justify-center mt-4 text-center items-center">
            <button
              className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]"
              onClick={() => {
                updateEmployee(selectedEmpId);
              }}
            >
              SAVE
            </button>
          </div>
        </div>
      </Modal>
      <Modal
        className="custom-modal-bg ant-modal-content mt-[68px]"
        open={isModal3Open}
        onOk={handleOk3}
        onCancel={handleCancel3}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">
              ADD CLIENT
            </h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input
              label="Client Name *"
              type="text"
              value={formDataClient?.client_name}
              handleChange={(e: any) =>
                setFormDataClient({
                  ...formDataClient,
                  client_name: e.target.value,
                })
              }
            />
            <Input
              label="Client E-mail *"
              type="email"
              value={formDataClient?.client_email}
              handleChange={(e: any) =>
                setFormDataClient({
                  ...formDataClient,
                  client_email: e.target.value,
                })
              }
            />
            <Input
              label="Company Name *"
              type="text"
              value={formDataClient?.Compny_Details?.company_name}
              // options={timezoneData}
              handleChange={(e: any) =>
                setFormDataClient({
                  ...formDataClient,
                  Compny_Details: {
                    ...formDataClient.Compny_Details,
                    company_name: e.target.value,
                  },
                })
              }
            />
          </div>
          <div className="w-full mt-[10px] text-center rounded-[10px] bg-white">
            <Select
              placeholder="Select country"
              options={timezoneData}
              value={formDataClient.country || null}
              handleChange={(e: any) => {
                setCountry(formDataClient.country);
                setFormDataClient({
                  ...formDataClient,
                  country: e,
                });
              }}
            />
          </div>

          <div className="w-full mt-[12px] text-center rounded-[10px] bg-white">
            <Select
              placeholder="Project"
              options={timePass}
              value={formDataClient?.project_details?.project_name || null}
              handleChange={(e: any) => {
                setCountry(formDataClient?.project_details?.project_name);
                setFormDataClient({
                  ...formDataClient,
                  project_details: {
                    ...formDataClient.project_details,
                    project_name: e,
                  },
                });
              }}
            />
          </div>
          <div className="flex justify-center mt-4 text-center items-center">
            <button
              className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]"
              onClick={addClient}
            >
              ADD
            </button>
          </div>
        </div>
      </Modal>
      <Modal
        className="custom-modal-bg ant-modal-content mt-[68px]"
        open={isModal4Open}
        onOk={handleOk4}
        onCancel={handleCancel4}
        footer={null}
      >
        {}
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">
              EDIT CLIENT
            </h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input
              label="Company *"
              value={formDataClient?.Compny_Details?.company_name}
              // options={timezoneData}
              handleChange={(e: any) => {
                setCountry(formDataClient?.Compny_Details?.company_name);
                setFormDataClient({
                  ...formDataClient,
                  Compny_Details: {
                    ...formDataClient.Compny_Details,
                    company_name: e.target.value,
                  },
                });
              }}
            />
            <Input
              label="Client Name *"
              type="text"
              value={formDataClient?.client_name}
              handleChange={(e: any) =>
                setFormDataClient({
                  ...formDataClient,
                  client_name: e.target.value,
                })
              }
            />
            <Input
              label="Client E-mail *"
              type="email"
              value={formDataClient?.client_email}
              handleChange={(e: any) =>
                setFormDataClient({
                  ...formDataClient,
                  client_email: e.target.value,
                })
              }
            />
          </div>

          <div className="flex justify-center mt-4 text-center items-center">
            <button
              className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]"
              onClick={() => {
                console.log(selectedClientId);

                updateClients(selectedClientId);
              }}
            >
              SAVE
            </button>
          </div>
        </div>
      </Modal>
      <Modal
        className="custom-modal-bg ant-modal-content mt-[68px]"
        open={isModal5Open}
        onOk={handleOk5}
        onCancel={handleCancel5}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">
              ADD OUTSOURCE
            </h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input label="Outsource Name *" />
            <Input label="Outsource E-mail *" />
            <Input label="Company Name" />
          </div>
          <div className="w-full mt-[10px] text-center rounded-[10px] bg-white">
            <Select placeholder="Select country" />
          </div>
          <div className="w-full mt-[14px] text-center rounded-[10px] bg-white">
            <Select placeholder="Project" />
          </div>

          <div className="flex justify-center mt-4 text-center items-center">
            <button className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              ADD
            </button>
          </div>
        </div>
      </Modal>
      <Modal
        className="custom-modal-bg ant-modal-content mt-[68px]"
        open={isModal6Open}
        onOk={handleOk6}
        onCancel={handleCancel6}
        footer={null}
      >
        <div className="mx-[20px]">
          <div>
            <h3 className="text-center font-semibold text-[16px]">
              EDIT OUTSOURCE
            </h3>
          </div>
          <div className="flex flex-col mt-2 gap-[8px]">
            <Input label="Outsource Name *" />
            <Input label="Outsource E-mail *" />
          </div>
          <div className="w-full mt-[14px] text-center rounded-[10px] bg-white">
            <Select placeholder="Project" />
          </div>

          <div className="flex justify-center mt-4 text-center items-center">
            <button className="bg-[#FD3798] text-center rounded-[35px] font-bold text-[16px] text-white py-[4px] px-[40px]">
              UPDATE
            </button>
          </div>
        </div>
      </Modal>

      <div className="steps hidden md:flex flex-row justify-start gap-[20px] items-center">
        <div
          className={
            " flex items-center gap-[10px] cursor-pointer justify-center px-[10px] py-[5px] "
          }
          onClick={() => setStep(1)}
        >
          <p
            className={
              "font-medium m-0" +
              (step === 1
                ? " text-[#FD3798] text-[16px] border-b-[2px] border-[#FD3798]"
                : " text-[#7C888D]/[0.5]")
            }
          >
            Employee
          </p>
        </div>
        <div
          className={
            " rounded-[15px] flex cursor-pointer items-center gap-[10px] justify-center px-[10px] py-[5px] "
          }
          onClick={() => setStep(2)}
        >
          <p
            className={
              "font-medium m-0" +
              (step === 2
                ? " text-[#FD3798] text-[16px] border-b-[2px] border-[#FD3798]"
                : " text-[#7C888D]/[0.5]")
            }
          >
            Client
          </p>
        </div>

        <div
          className={
            " rounded-[15px] flex cursor-pointer items-center gap-[10px] justify-center px-[10px] py-[5px] "
          }
          onClick={() => setStep(3)}
        >
          <p
            className={
              "font-medium m-0" +
              (step === 3
                ? " text-[#FD3798] text-[16px] border-b-[2px] border-[#FD3798]"
                : " text-[#7C888D]/[0.5]")
            }
          >
            Outsourced
          </p>
        </div>
      </div>
      {step === 1 && (
        <div>
          <div className="bg-[#ffff] mt-4 rounded-[16px] min-h-[100vh] container shadow-md">
            <div className=" p-[20px] relative flex justify-between">
              <div className="w-[275px] flex">
                <SearchOutlined className="absolute mt-3 ml-[10px] text-gray-500" />
                <input
                  type="text"
                  placeholder="Search"
                  className="mb-4 w-full pl-[28px] pt-2 pb-2 pr-2 border rounded-[8px] bg-[#EBEBEB] focus:outline-none"
                />
                <button
                  onClick={(e) => {
                    console.log(" Employee button Clicked");
                  }}
                  className="mb-4  pl-[28px] pt-2 pb-2 pr-2   focus:outline-none"
                >
                  <Download />
                </button>
              </div>
              <div
                onClick={showModal}
                className="cursor-pointer flex justify-center rounded-[50%] h-[30px] w-[30px] bg-[#0C82EE] mt-[4px] ml-[auto]"
              >
                <PlusOutlined className="text-[#ffff]" />
              </div>
              <div className="bg-[#EBEBEB]">
                <Modal
                  open={isModalOpen}
                  onOk={handleOk}
                  onCancel={handleCancel}
                  footer={null}
                  wrapClassName="custom-modal-bg"
                >
                  <div className="flex flex-col justify-center items-center gap-4 rounded-[16px] py-[34px] px-[38px]">
                    <h2 className="text-[#000000] font-semibold text-[16px]">
                      ADD EMPLOYEE
                    </h2>
                    <div className="flex flex-col gap-2">
                      <div className="w-full">
                        <Input
                          label="Employee Name*"
                          type="text"
                          value={formData?.name}
                          handleChange={(e: any) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="rounded-[10px]"
                        />
                      </div>
                      <div className="w-full">
                        <Input
                          label="Employee E-mail*"
                          type="email"
                          value={formData?.email || null}
                          handleChange={(e: any) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="rounded-[10px]"
                        />
                      </div>
                      <div className="text-stone-500">Role</div>
                      <div className="w-full text-center rounded-[10px] bg-white">
                        <Select
                          // label="Role"
                          options={[
                            { label: "Select Type" },
                            { label: "Admin", value: "Admin" },
                            { label: "Manager", value: "Manager" },
                            { label: "Leader", value: "Leader" },
                            { label: "Employee", value: "Employee" },
                          ]}
                          value={formData.role || null}
                          handleChange={(e: any) => {
                            setFormData({
                              ...formData,
                              role: e,
                              // access_id: e,
                            });
                          }}
                          placeholder="Role"
                        />
                      </div>
                      <div className="w-full text-center rounded-[10px] bg-white">
                        <Select
                          placeholder="Select country"
                          options={timezoneData}
                          value={formData.country || null}
                          handleChange={(e: any) => {
                            setCountry(formData.country);
                            setFormData({
                              ...formData,
                              country: e,
                            });
                          }}
                        />
                      </div>
                      {/* <div className="w-full text-center rounded-[10px] bg-white">
                        <Select
                          placeholder="Select Time Zone"
                          disabled={true}
                          value={time.format('dddd, MMMM Do YYYY, h:mm:ss a')}
                        />
                      </div>*/}

                      <div className="w-full">
                        <TimePicker.RangePicker className="w-[423px] h-[40px] rounded-[10px]" />
                      </div>
                      <div className="w-full">
                        <Input
                          label="No. of Leave"
                          type="text"
                          className="rounded-[10px]"
                          value={formData.No_Of_Leave}
                          handleChange={(e: any) =>
                            setFormData({
                              ...formData,
                              No_Of_Leave: e.target.value,
                            })
                          }
                        />
                      </div>

                      <div className="w-full text-center rounded-[10px] bg-white">
                        <Select placeholder="Late Time" />
                      </div>
                    </div>
                    <button
                      className="bg-[#FD3798] rounded-[35px] font-bold text-[18px] text-white py-[4px] px-[40px]"
                      //  className="mt-2 text-[16px] w-[240px] text-center bg-[#FD3798] text-[#ffff] px-6 py-[8px] rounded-full font-semibold"
                      onClick={addEmployee}
                    >
                      ADD
                    </button>
                  </div>
                </Modal>
              </div>
            </div>
            <div className="px-[20px]">
              <Table
                dataSource={data}
                columns={columns}
                // pagination={false}
                className="custom-table"
              />
            </div>
          </div>
        </div>
      )}

      {/* /************for Client ********** */}
      {step === 2 && (
        <div>
          <div className="bg-[#ffff] mt-4 rounded-[16px] min-h-[100vh] container shadow-md">
            <div className=" p-[20px] relative flex justify-between">
              <div className="w-[275px] flex">
                <SearchOutlined className="absolute mt-3 ml-[10px] text-gray-500" />
                <input
                  type="text"
                  placeholder="Search"
                  className="mb-4 w-full pl-[28px] pt-2 pb-2 pr-2 border rounded-[8px] bg-[#EBEBEB] focus:outline-none"
                />
                <button
                  onClick={(e) => {
                    console.log("Client button Clicked");
                  }}
                  className="mb-4  pl-[28px] pt-2 pb-2 pr-2   focus:outline-none"
                >
                  <Download />
                </button>
              </div>
              <div
                onClick={showModal3}
                className="cursor-pointer flex justify-center rounded-[50%] h-[30px] w-[30px] bg-[#0C82EE] mt-[4px] ml-[auto]"
              >
                <PlusOutlined className="text-[#ffff]" />
              </div>
            </div>
            <div className="px-[20px]">
              <Table
                dataSource={data2}
                // dataSource={clientData}
                columns={columnClient}
                pagination={false}
                className="custom-table"
              />
            </div>
          </div>
        </div>
      )}

      {/* *************For outSource************** */}
      {step === 3 && (
        <div>
          <div className="bg-[#ffff] mt-4 rounded-[16px] min-h-[100vh] container shadow-md">
            <div className=" p-[20px] relative flex justify-between">
              <div className="w-[275px] flex">
                <SearchOutlined className="absolute mt-3 ml-[10px] text-gray-500" />
                <input
                  type="text"
                  placeholder="Search"
                  className="mb-4 w-full pl-[28px] pt-2 pb-2 pr-2 border rounded-[8px] bg-[#EBEBEB] focus:outline-none"
                />
                <button
                  onClick={(e) => {
                    console.log("Outsorced button Clicked");
                  }}
                  className="mb-4  pl-[28px] pt-2 pb-2 pr-2   focus:outline-none"
                >
                  <Download />
                </button>
              </div>
              <div
                onClick={showModal5}
                className="cursor-pointer flex justify-center rounded-[50%] h-[30px] w-[30px] bg-[#0C82EE] mt-[4px] ml-[auto]"
              >
                <PlusOutlined className="text-[#ffff]" />
              </div>
            </div>
            <div className="px-[20px]">
              <Table
                dataSource={data}
                columns={columns3}
                pagination={false}
                className="custom-table"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employee;
