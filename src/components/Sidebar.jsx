import React from "react";
import { AiFillLike } from "react-icons/ai";
import { BsFillCollectionPlayFill, BsQuestionCircle } from "react-icons/bs";
import { FaHome } from "react-icons/fa";
import { FiSettings, FiUsers } from "react-icons/fi";
import { IoMdVideocam } from "react-icons/io";
import { LuHistory } from "react-icons/lu";

const Sidebar = () => {
  return (
    <>
      <div className="h-full flex flex-col justify-between">
        <div className="w-full flex flex-col gap-2">
          <div className="flex items-center gap-2 border-2 border-primary/30 hover:bg-primary/50 hover:border-transparent rounded-md transition-all duration-300 cursor-pointer px-4 group">
            <FaHome className="text-xl text-primary/80 group-hover:text-white/80 transition-all duration-300" />
            <p className="py-2 text-primary/80 group-hover:text-white/80 transition-all duration-300">Home</p>
          </div>
          <div className="flex items-center gap-2 border-2 border-primary/30 hover:bg-primary/50 hover:border-transparent rounded-md transition-all duration-300 cursor-pointer px-4 group">
            <AiFillLike className="text-xl text-primary/80 group-hover:text-white/80 transition-all duration-300" />
            <p className="py-2 text-primary/80 group-hover:text-white/80 transition-all duration-300">Liked Videos</p>
          </div>
          <div className="flex items-center gap-2 border-2 border-primary/30 hover:bg-primary/50 hover:border-transparent rounded-md transition-all duration-300 cursor-pointer px-4 group">
            <LuHistory className="text-xl text-primary/80 group-hover:text-white/80 transition-all duration-300" />
            <p className="py-2 text-primary/80 group-hover:text-white/80 transition-all duration-300">History</p>
          </div>
          <div className="flex items-center gap-2 border-2 border-primary/30 hover:bg-primary/50 hover:border-transparent rounded-md transition-all duration-300 cursor-pointer px-4 group">
            <IoMdVideocam className="text-xl text-primary/80 group-hover:text-white/80 transition-all duration-300" />
            <p className="py-2 text-primary/80 group-hover:text-white/80 transition-all duration-300">My Content</p>
          </div>
          <div className="flex items-center gap-2 border-2 border-primary/30 hover:bg-primary/50 hover:border-transparent rounded-md transition-all duration-300 cursor-pointer px-4 group">
            <BsFillCollectionPlayFill className="text-xl text-primary/80 group-hover:text-white/80 transition-all duration-300" />
            <p className="py-2 text-primary/80 group-hover:text-white/80 transition-all duration-300">Collections</p>
          </div>
          <div className="flex items-center gap-2 border-2 border-primary/30 hover:bg-primary/50 hover:border-transparent rounded-md transition-all duration-300 cursor-pointer px-4 group">
            <FiUsers className="text-xl text-primary/80 group-hover:text-white/80 transition-all duration-300" />
            <p className="py-2 text-primary/80 group-hover:text-white/80 transition-all duration-300">Subscribers</p>
          </div>
        </div>

        <div className="w-full flex flex-col gap-2">
          <div className="flex items-center gap-2 border-2 border-primary/30 hover:bg-primary/50 hover:border-transparent rounded-md transition-all duration-300 cursor-pointer px-4 group">
            <BsQuestionCircle className="text-xl text-primary/80 group-hover:text-white/80 transition-all duration-300" />
            <p className="py-2 text-primary/80 group-hover:text-white/80 transition-all duration-300">Support</p>
          </div>
          <div className="flex items-center gap-2 border-2 border-primary/30 hover:bg-primary/50 hover:border-transparent rounded-md transition-all duration-300 cursor-pointer px-4 group">
            <FiSettings className="text-xl text-primary/80 group-hover:text-white/80 transition-all duration-300" />
            <p className="py-2 text-primary/80 group-hover:text-white/80 transition-all duration-300">Settings</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
