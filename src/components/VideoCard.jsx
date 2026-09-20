import React from "react";
import assets, { videoAssets } from "../assets/assets";

const VideoCard = () => {
  return (
    <>
      {videoAssets.map((item, index) => (
        <div key={index} className="w-100">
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
          <div className="w-full flex gap-2 mt-2">
            <div className="w-10 h-10 rounded-full">
              <img
                className="w-full h-full rounded-full object-cover cursor-pointer"
                src={assets.music_logo}
                alt=""
              />
            </div>
            <div className="flex-1 text-white">
              <h2 className="text-base font-medium cursor-pointer">
                {item.title}
              </h2>
              <p className="text-sm cursor-pointer">{item.name}</p>
              <p className="text-sm cursor-pointer">10.3k Views · 44 minutes ago</p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default VideoCard;
