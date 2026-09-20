import React from "react";
import assets, { videoAssets } from "../assets/assets";

const VideoList = () => {
  return (
    <>
      {videoAssets.map((item, index) => (
        <div key={index} className="w-full flex gap-4">
          <div className="w-100 rounded-sm relative cursor-pointer">
            <img
              className="w-full h-full rounded-sm object-cover"
              src={item.thumbnail}
              alt=""
            />
            <p className="absolute right-2 bottom-2 bg-gray-900 px-2 text-white">
              {item.duration}
            </p>
          </div>
          <div className="w-full flex flex-col gap-2 mt-2">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full">
                <img
                  className="w-full h-full rounded-full object-cover cursor-pointer"
                  src={assets.music_logo}
                  alt=""
                />
              </div>
              <p className="text-sm cursor-pointer text-white/90 font-bold">{item.name}</p>
            </div>
            <div className="flex-1 text-white/90">
              <h2 className="text-base font-medium cursor-pointer">
                {item.title}
              </h2>

              <p className="text-sm cursor-pointer">
                {item.views} · {item.uploadDate}
              </p>
              <p className="text-sm font-normal mt-1">{item.description}</p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default VideoList;
