import React from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { CiSearch } from "react-icons/ci";
import { IoMdMic } from "react-icons/io";
import { IoMdAdd } from "react-icons/io";
import { HiOutlineBell } from "react-icons/hi";
import Avatar from "react-avatar";

import logo from "../../public/yt_logo.png";
import profile from "../../public/profile.jpg";

function Navbar() {
  return (
    <div className="flex fixed top-1 justify-between w-[100%] bg-white px-6 py-2">
      <div className=" flex items-center space-x-4">
        <AiOutlineMenu className="text-1xl cursor-pointer" />
        <img src={logo} className="w-28 h-10 cursor-pointer" />
      </div>

      <div className="flex w-[40%] h-8">
        <div className="w-[100%] px-3 py-1 border rounded-l-full">
          <input
            type="text"
            placeholder="Search"
            className="outline-none w-[100%]"
          />
        </div>
        <button className="px-4 py-1 border rounded-r-full">
          <CiSearch size={"22px"} />
        </button>
        <IoMdMic
          size={"34px"}
          className="ml-3 border rounded-full px-1 cursor-pointer hover:bg-gray-200 duration-200"
        />
      </div>

      <div className="flex items-center space-x-5">
        <div className="flex items-center border rounded-full w-20 h-8 cursor-pointer p-2">
          <IoMdAdd className="text-2xl" />
          <p>Create</p>
        </div>

        <HiOutlineBell className="text-2xl cursor-pointe" />

        <Avatar
          src={profile}
          size="34"
          round={true}
          className="cursor-pointe"
        />
      </div>
    </div>
  );
}

export default Navbar;
