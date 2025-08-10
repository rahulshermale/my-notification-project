import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  CloseOutlined,
  UserOutlined,
  HomeOutlined,
  CalendarOutlined,
  EditOutlined,
  MessageOutlined,
  SettingOutlined,
  AppstoreAddOutlined,
  OrderedListOutlined,
} from "@ant-design/icons";

import { MdMeetingRoom } from "react-icons/md";
import { FcLeave } from "react-icons/fc";

import { Button, Layout, Menu, theme } from "antd";

// import logo from "../../assets/images/logo.png";
import { FaBahtSign } from "react-icons/fa6";

import { useEffect, useState } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { ROUTES } from "../routes/RouterConfig";
import { AuthAPI } from "../apis/authAPI";
import { LOGIN } from "./navigation/Constant";
import { BsPerson } from "react-icons/bs";
import { DashboardAPI } from "../apis/dashboardapi";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { BsFillPersonFill } from "react-icons/bs";
import { Home, Employe, User, Outsourced, Projects, Tasks, Reports, Calendar, Bell } from '../Components/Icons/Icons'
import DailyActivity from "../Pages/Dashboard/Dailyactivity/DailyActivity";

// import companyLogo from "../assets/logo.png";

const styleIcon = {
  fontSize: "18px",
  fontWeight: "bold",
};
const styleMenu = {
  backGround: "#FD3798"
}

const { Header, Sider, Content } = Layout;

const keyRouteMap = {
  "1": ROUTES.Home,
  "2": ROUTES.EMPLOYEE.root,
  "3": ROUTES.EMPLOYEE.root,
  "4": ROUTES.EMPLOYEE.root,
  "5": ROUTES.PROJECT.root,
  "6": ROUTES.TODO.root,
  "7": ROUTES.LEAVE.root,
  "8": ROUTES.REPORTS.root,
  "9": ROUTES.MESSAGES.root,
};

const DoctorLayout = () => {
  const [collapsed, setCollapsed] = useState(true);
  const navigate = useNavigate();

  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isProfileOpen, setProfileOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!isDropdownOpen);
  };

  const toggleProfile = () => {
    setProfileOpen(!isProfileOpen);
  };

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const [selectedKey, setSelectedKey] = useState("1");

  const onClickMenuItem = (e: any) => {
    setSelectedKey(e.key);
    navigate(keyRouteMap[e.key as keyof typeof keyRouteMap]);
  };

  useEffect(() => {
    const path = window.location.pathname;
    const key: any = Object.keys(keyRouteMap).find(
      (key) => keyRouteMap[key as keyof typeof keyRouteMap] === path
    );
    setSelectedKey(key);
  }, []);

  const [isCardWhite, setIscardWhite] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setuser] = useState<any>({});

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      //   navigate(LOGIN)
      return;
    }
    setuser(JSON.parse(userData || "{}"));
  }, []);

  const logout = async () => {
    try {
      localStorage.clear();
      localStorage.removeItem("user");
      navigate(LOGIN);
      const data = await AuthAPI?.postLogout();
    } catch (err: any) {
      console.log(err);
      const errMsg = err?.response?.data?.message || "Something went wrong || Logout user";
      alert(errMsg);
    }
  };

  const [accessId, setAccessId] = useState<any>(
    localStorage.getItem("access_id")
  );

  const [step, setStep] = useState(1);

  const [company, setCompany] = useState<any>({});





  const getCompany = async () => {
    try {
      const res = await DashboardAPI.getCompanyById(user?.company_id);

      if (res.success) {
        setCompany(res.data.values);
      }
    } catch (err: any) {
      console.log("error getting company :: ", err);
    } finally {
    }
  };

  useEffect(() => {
    if (user?.company_id) {
      getCompany();
    }
  }, [user?.company_id]);

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Layout className="min-h-[100vh] flex">
      <Sider
        trigger={null}
        theme="light"
        collapsible
        collapsed={collapsed}
        width="220px"
        className="p-[10px] py-[20px] bg-[#fff] flex flex-col h-[100vh] min-h-[100vh]"
      >
        <div className="flex flex-col h-[100%] justify-between">
          <div>
            <img
              src={"/assets/logonobg.png"}
              className="h-[45px] object-contain m-auto"
            />
            {/* <FaBahtSign fontSize={30} /> */}
            <Menu
              className="mt-[35px] outline-0 border-r-0 border-white border-[0px] flex flex-col gap-[15px] bg-white"
              mode="inline"
              defaultSelectedKeys={["1"]}
              selectedKeys={[selectedKey]}
              onClick={onClickMenuItem}
              items={[
                {
                  key: "1",
                  icon: (
                    <div className="flex items-center">
                      <Home />
                      <span className="ml-[16px]">Dashboard</span>
                    </div>
                  ),
                  className: selectedKey === "1" ? "selected-dashboard-item" : "",

                },
                {
                  key: "2",
                  icon: (
                    <div className="flex items-center">
                      <Employe />
                      <span className="ml-[15px]">Employees</span>
                    </div>
                  ),
                  className: selectedKey === "2" ? "selected-dashboard-item" : "",
                },
                {
                  key: "3",
                  icon: (
                    <div className="flex items-center">
                      <User />
                      <span className="ml-[14px]">Clients</span>
                    </div>
                  ),
                  className: selectedKey === "3" ? "selected-dashboard-item" : "",
                },
                {
                  key: "4",
                  icon: (
                    <div className="flex items-center">
                    
                      <Outsourced />
                      <span className="ml-[14px]">Outsourced</span>
                    </div>
                  ),
                  className: selectedKey === "4" ? "selected-dashboard-item" : "",
                },
                {
                  key: "5",
                  icon: (
                    <div className="flex items-center">
                        <Projects />
                      <span className="ml-[14px]">Projects</span>
                    </div>
                  ),
                  className: selectedKey === "5" ? "selected-dashboard-item" : "",
                },
                // {
                //   key: "6",
                //   icon: <OrderedListOutlined style={styleIcon} />,
                //   label: "TODO",
                // },
                {
                  key: "7",
                  icon: (
                    <div className="flex items-center">
                      <Tasks />
                      <span className="ml-[14px]">Tasks</span>
                    </div>
                  ),
                  className: selectedKey === "7" ? "selected-dashboard-item" : "",
                },

                {
                  key: "8",
                  icon: (
                    <div className="flex items-center">
                      <Reports />
                      <span className="ml-[14px]">Reports</span>
                    </div>
                  ),
                  className: selectedKey === "8" ? "selected-dashboard-item" : "",
                },
                {
                  key: "9",
                  icon: (
                    <div className="flex items-center">
                      <Calendar />
                      <span className="ml-[14px]">Calender</span>
                    </div>
                  ),
                  className: selectedKey === "9" ? "selected-dashboard-item" : "",
                },
                // {
                //   key: "9",
                //   icon: <SettingOutlined style={styleIcon} />,
                //   label: "Setttings",
                // },
              ]}
            />
          </div>

          <div className="flex flex-col gap-[10px] items-center justify-center">
            <div
            // className={
            //   " flex items-center mx-auto p-[5px] flex-col " +
            //   (!collapsed
            //     ? " bg-gray-100 w-[100%] flex items-center rounded-[10px] "
            //     : "")
            // }
            >
              {/* <p className="text-md font-[500] mb-[10px] ">
                {accessId == "1"
                  ? "Admin"
                  : accessId == "2" 
                    ? "Manager"
                    : accessId == "3"
                      ? "Leader"
                      : accessId == "4"
                        ? "Employee"
                        : accessId == "5"
                          ? "Client"
                          : ""}
              </p> */}
              {/* <div className="border-[1px] border-blue-400 rounded-[50%] p-[10px] bg-grey">
                <BsPerson style={{ fontSize: "20px" }} />
              </div> */}
              {/* {!collapsed ? (
                <span className="ml-2 font-medium text-md capitalize">
                  {user?.employee_name}
                </span>
              ) : null} */}
            </div>
            <button
              className="bg-linear flex gap-[10px] justify-center py-[12px] w-[100%] align text-red-500 text-Medium+/Label/Small-Strong rounded-[8px]"
              onClick={() => {

                // localStorage.removeItem("");
                // localStorage.clear();
                logout();
              }}
            >
              {" "}
              <LogoutOutlined style={styleIcon} /> {collapsed ? "" : "Logout"}{" "}
            </button>
          </div>
        </div>
      </Sider>
      <Layout>
        <Header
          style={{
            padding: 0,
            background: "#ebebeb",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid white",
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />

          <p className="font-[500] text-gray-700 text-xl font-semibold flex items-center">
            {/* <SiHomeassistantcommunitystore color="black" /> */}
            {/* {company?.name} */}
            Digibranders Private Limited
          </p>

          <div className="flex mr-[40px] items-center justify-center gap-2">
            <div className='cursor-pointer flex justify-center items-center rounded-[50%] h-[35px] w-[35px] bg-[#FFFFFF] mr-[10px]'>
              <div className="relative inline-block" onClick={toggleDropdown}>
                <Bell />
              </div>
              {isDropdownOpen && (
                <div className="absolute mt-[292px] ml-[130px] w-72 z-20 bg-[#ffff] border rounded shadow">
                  {/* Notification items will go here */}
                  <div className="flex justify-between px-4 text-[15px] font-semibold border-b-[grey/0.5] border">
                    <h3>Notifications</h3>
                    <CloseOutlined
                    />
                  </div>
                  <div className="py-2 px-4 flex gap-2 items-center cursor-pointer hover:bg-gray-100">
                    <div className='cursor-pointer flex justify-center items-center rounded-[50%] h-[35px] w-[35px] bg-[#FD3798]'>
                      <BsFillPersonFill className='text-[#ffff] text-[22px]' />
                    </div>
                    <h3>Lorem</h3>
                  </div>
                  <div className="py-2 px-4 flex gap-2 items-center cursor-pointer hover:bg-gray-100">
                    <div className='cursor-pointer flex justify-center items-center rounded-[50%] h-[35px] w-[35px] bg-[#FD3798]'>
                      <BsFillPersonFill className='text-[#ffff] text-[22px]' />
                    </div>
                    <h3>Lorem</h3>
                  </div>
                </div>
              )}
            </div>
            <div className="flex mr-[20px] items-center justify-center gap-2 items-center">
              <div className='cursor-pointer flex justify-center items-center rounded-[50%] h-[35px] w-[35px] bg-[#FFFFFF]'>
                <div className="relative inline-block"
                  onClick={() => {
                    navigate(ROUTES.DAILY_ACTIVITY.root);
                  }}
                >
                  <Calendar />
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <p className="font-semibold text-[14px] text-[#000000] mt-[6px]">
                {/* {user?.employee_name} */}
                {localStorage.getItem("user_name")}
                {/* Aditya Anand */}
              </p>
              <p className="font-semibold text-[12px] text-[#8F8F8F] mt-[-46px] text-end">
                {/* {user?.employee_name} */}
                Employee
              </p>
            </div>
            <div onClick={toggleProfile} className='relative inline-block cursor-pointer flex justify-center items-center rounded-[50%] h-[35px] w-[35px] bg-[#FD3798]'>
              <BsFillPersonFill className='text-[#ffff] text-[22px]' />
            </div>
            {isProfileOpen && (
              <div className="absolute mt-[220px] w-72 z-20 bg-[#ffff] border rounded shadow">
                {/* Notification items will go here */}
                <div className="py-2 px-4 flex gap-2 items-center cursor-pointer hover:bg-gray-100">
                  <div className='cursor-pointer flex justify-center items-center rounded-[50%] h-[35px] w-[35px] bg-[#FD3798]'>
                    <BsFillPersonFill className='text-[#ffff] text-[22px]' />
                  </div>
                  <h3 className="font-semibold"
                  onClick={() => {
                    navigate(ROUTES.ACCOUNT_DETAILS.root);
                  }}
                  >
                    Account Details
                  </h3>
                </div>
                <div className="py-2 px-4 flex gap-2 items-center cursor-pointer hover:bg-gray-100">
                  <div className='cursor-pointer flex justify-center items-center rounded-[50%] h-[35px] w-[35px] bg-[#FD3798]'>
                    <BsFillPersonFill className='text-[#ffff] text-[22px]' />
                  </div>
                  <h3 className="font-semibold"
                  onClick={() => {
                    navigate(ROUTES.COMPANY_DETAILS.root);
                  }}
                  >Company Details</h3>
                </div>
                {/* Add more items as needed */}
              </div>
            )}
          </div>

        </Header>
        <Content
          style={{
            margin: "0px 16px",
            padding: 20,
            minHeight: 280,
            maxHeight: "calc(100vh - 120px)",
            overflowY: "auto",
            position: "relative",
          }}
        >
          <Outlet context={{ setIscardWhite }} />
        </Content>
      </Layout>
    </Layout>
  );
};
export default DoctorLayout;
