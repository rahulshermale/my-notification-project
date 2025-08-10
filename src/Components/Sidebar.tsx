import React from "react";
import { FaBahtSign } from "react-icons/fa6";
import { FaThLarge } from "react-icons/fa";
import { BsCalendarCheck, BsFillPersonFill } from "react-icons/bs";
import { PiMessengerLogoLight } from "react-icons/pi";
import { Link, useNavigate } from "react-router-dom";
import { DASHBOARD_HOME, ADMIN } from "./navigation/Constant";
export default function Sidebar() {
  const navigate = useNavigate();

  const handleDashboardClick = () => {
    navigate(DASHBOARD_HOME);
  };

  const handleAdminClick = () => {
    navigate(ADMIN);
  };

  return (
    <div className="bg-neutral-100 w-35 p-3 flex flex-col ">
      <div className="flex items-center space-x-4 container" >
        <FaBahtSign fontSize={50} />
      </div>
      <div
        className="flex items-center space-y-8 font-light px-3 py-2 mt-4 hover:bg-blue-500 hover:no-underline active:bg-neutral-600 rounded-sm text-base"
        onClick={handleDashboardClick}
      >
        <FaThLarge fontSize={30} />
      </div>
      <div className="flex items-center bg-blue-500 space-x-4 font-light px-3 py-2 hover:bg-blue-500 hover:no-underline active:bg-neutral-600 rounded-sm text-base">
        <PiMessengerLogoLight fontSize={30} />
      </div>
      <div className="flex items-center space-x-4 font-light px-3 py-2 hover:bg-blue-500 hover:no-underline active:bg-neutral-600 rounded-sm text-base">
        <BsCalendarCheck fontSize={30} />
      </div>
      <div
        className="flex items-center space-x-4 font-light px-3 py-2 hover:bg-blue-500 hover:no-underline active:bg-neutral-600 rounded-sm text-base"
        onClick={handleAdminClick}
      >
        <BsFillPersonFill fontSize={30} />
      </div>
    </div>
  );
}
