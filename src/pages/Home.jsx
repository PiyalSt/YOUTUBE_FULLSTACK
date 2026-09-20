import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import VideoCard from "../components/VideoCard";
import assets from "../assets/assets";
import VideoList from "../components/VideoList";

const Home = () => {
  const [isActive, setIsActive] = useState(true);
  const [isSearch, setIsSearch] = useState(true);

  return (
    <div className="w-full h-screen bg-gray-900">
      <div className="border-b-2 border-primary/30">
        <Navbar />
      </div>

      <div className="h-[89%] flex">
        <div className="w-2/12 h-full py-4 px-2 border-r-2 border-primary/30">
          <Sidebar />
        </div>
        {isSearch ? (
          <div className="w-full p-4 overflow-y-scroll flex flex-col gap-4">
            <VideoList />
          </div>
        ) : (
          <div className="w-10/12 p-4 overflow-y-scroll">
            {isActive ? (
              <div className="grid grid-cols-3 gap-4 gap-y-8 overflow-y-scroll">
                <VideoCard />
              </div>
            ) : (
              <div className="w-full flex flex-col justify-center items-center mt-20">
                <div className="w-80">
                  <img src={assets.no_video} alt="" />
                </div>
                <div className="text-center">
                  <h4 className="text-white/80 text-xl font-semibold">
                    No videos available
                  </h4>
                  <p className="text-white/80 text-base font-normal">
                    There are no videos here available. Please try to search
                    some thing else.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
