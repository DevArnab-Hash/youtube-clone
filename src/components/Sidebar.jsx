import React from "react";
import { SlHome } from "react-icons/sl";
import { SiYoutubeshorts } from "react-icons/si";
import { MdOutlineSubscriptions } from "react-icons/md";
import { GoHistory } from "react-icons/go";
import { MdOutlinePlaylistPlay } from "react-icons/md";
import { GoVideo } from "react-icons/go";
import { GiGraduateCap } from "react-icons/gi";
import { MdOutlineWatchLater } from "react-icons/md";
import { BiLike } from "react-icons/bi";
import { RiDownloadLine } from "react-icons/ri";
import { FaChevronRight } from "react-icons/fa6";
import { RiShoppingBag4Line } from "react-icons/ri";
import { LuMusic4 } from "react-icons/lu";
import { PiFilmSlate } from "react-icons/pi";
import { CgMediaLive } from "react-icons/cg";
import { SiYoutubegaming } from "react-icons/si";
import { IoNewspaperOutline } from "react-icons/io5";
import { TfiCup } from "react-icons/tfi";
import { GiHanger } from "react-icons/gi";
import { MdOutlinePodcasts } from "react-icons/md";

import { FaYoutube } from "react-icons/fa";
import { SiYoutubestudio } from "react-icons/si";
import { SiYoutubemusic } from "react-icons/si";
import { SiYoutubekids } from "react-icons/si";

import { LuSettings } from "react-icons/lu";
import { MdOutlinedFlag } from "react-icons/md";
import { IoMdHelpCircleOutline } from "react-icons/io";
import { MdOutlineFeedback } from "react-icons/md";

function Sidebar() {
  const ItemsHome = [
    {
      id: 1,
      name: "Home",
      icon: <SlHome />,
    },
    {
      id: 2,
      name: "Shorts",
      icon: <SiYoutubeshorts />,
    },
    {
      id: 3,
      name: "Subscriptions",
      icon: <MdOutlineSubscriptions />,
    },
  ];

  const ItemsYou = [
    {
      id: 4,
      name: "History",
      icon: <GoHistory />,
    },
    {
      id: 5,
      name: "Playlists",
      icon: <MdOutlinePlaylistPlay />,
    },
    {
      id: 6,
      name: "Your videos",
      icon: <GoVideo />,
    },
    {
      id: 7,
      name: "Your courses",
      icon: <GiGraduateCap />,
    },
    {
      id: 8,
      name: "Watch Later",
      icon: <MdOutlineWatchLater />,
    },
    {
      id: 9,
      name: "Liked videos",
      icon: <BiLike />,
    },
    {
      id: 10,
      name: "Downloads",
      icon: <RiDownloadLine />,
    },
  ];

  const ItemsExplore = [
    {
      id: 11,
      name: "Shopping",
      icon: <RiShoppingBag4Line />,
    },
    {
      id: 12,
      name: "Music",
      icon: <LuMusic4 />,
    },
    {
      id: 13,
      name: "Films",
      icon: <PiFilmSlate />,
    },
    {
      id: 14,
      name: "Live",
      icon: <CgMediaLive />,
    },
    {
      id: 15,
      name: "Gaming",
      icon: <SiYoutubegaming />,
    },
    {
      id: 16,
      name: "News",
      icon: <IoNewspaperOutline />,
    },
    {
      id: 17,
      name: "Sport",
      icon: <TfiCup />,
    },
    {
      id: 18,
      name: "Courses",
      icon: <GiGraduateCap />,
    },
    {
      id: 19,
      name: "Fashion and beauty",
      icon: <GiHanger />,
    },
    {
      id: 20,
      name: "Podcasts",
      icon: <MdOutlinePodcasts />,
    },
  ];

  const ItemsMore = [
    {
      id: 21,
      name: "Youtube Premium",
      icon: <FaYoutube />,
    },
    {
      id: 22,
      name: "Youtube Studio",
      icon: <SiYoutubestudio />,
    },
    {
      id: 23,
      name: "Youtube Music",
      icon: <SiYoutubemusic />,
    },
    {
      id: 24,
      name: "Youtube Kids",
      icon: <SiYoutubekids />,
    },
  ];

  const ItemsSetting = [
    {
      id: 25,
      name: "Setting",
      icon: <LuSettings />,
    },
    {
      id: 26,
      name: "Report history",
      icon: <MdOutlinedFlag />,
    },
    {
      id: 27,
      name: "Help",
      icon: <IoMdHelpCircleOutline />,
    },
    {
      id: 28,
      name: "Send feedback",
      icon: <MdOutlineFeedback />,
    },
  ];

  return (
    // Home section
    <div className="px-6 w-[16%] h-[calc(100vh-70px)] overflow-y-scroll overflow-x-hidden mt-18">
      <div className="space-y-2 items-center">
        {ItemsHome.map((item) => {
          return (
            <div
              className="flex items-center space-x-4 hover:bg-gray-300 duration-300 rounded-xl p-1"
              key={item.id}
            >
              <div className="text-sm cursor-pointer">{item.icon}</div>
              <span className="cursor-pointer text-xs">{item.name}</span>
            </div>
          );
        })}
      </div>
      <br />
      <hr />

      {/* You Section */}
      <div className="space-y-2 items-center mt-4">
        <div className="flex items-center space-x-1 ">
          <h1>You</h1>
          <span>
            <FaChevronRight />
          </span>
        </div>
        {ItemsYou.map((item) => {
          return (
            <div
              className="flex items-center space-x-4 hover:bg-gray-300 duration-300 rounded-xl p-1"
              key={item.id}
            >
              <div className="text-sm cursor-pointer">{item.icon}</div>
              <span className="cursor-pointer text-xs" size="15">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
      <br />
      <hr />

      {/* Explore */}
      <div className="space-y-2 items-center mt-4">
        <div className="items-center space-x-1 ">
          <h1>Explore</h1>
        </div>
        {ItemsExplore.map((item) => {
          return (
            <div
              className="flex items-center space-x-4 hover:bg-gray-300 duration-300 rounded-xl p-1"
              key={item.id}
            >
              <div className="text-sm cursor-pointer">{item.icon}</div>
              <span className="cursor-pointer text-xs" size="15">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
      <br />
      <hr />

      {/* More From Youtube section */}
      <div className="space-y-2 items-center mt-4">
        <div className="items-center space-x-1 ">
          <h1>More from Youtube</h1>
        </div>
        {ItemsMore.map((item) => {
          return (
            <div
              className="flex items-center space-x-4 hover:bg-gray-300 duration-300 rounded-xl p-1"
              key={item.id}
            >
              <div className="text-sm cursor-pointer text-red-500">
                {item.icon}
              </div>
              <span className="cursor-pointer text-xs" size="15">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
      <br />
      <hr />

      {/* Setting Section */}
      <div className="space-y-2 items-center mt-4">
        {ItemsSetting.map((item) => {
          return (
            <div
              className="flex items-center space-x-4 hover:bg-gray-300 duration-300 rounded-xl p-1"
              key={item.id}
            >
              <div className="text-sm cursor-pointer">{item.icon}</div>
              <span className="cursor-pointer text-xs" size="15">
                {item.name}
              </span>
            </div>
          );
        })}
      </div>
      <br />
      <hr />
      <br />
      <div className="text-xs font-semibold text-gray-500">
        <span>
          About Press Copyright <br /> Contact us Creator Advertise <br />
          Developers <br />
          <br />
          <p>
            Terms Privacy Policy & Safety <br />
            How YouTube works <br />
            Test new features
          </p>
          <br />
          <span className=" text-gray-400 font-bold">
            © 2025 Dev-Arnab-Hash
          </span>
        </span>
      </div>
      <br />
    </div>
  );
}

export default Sidebar;
