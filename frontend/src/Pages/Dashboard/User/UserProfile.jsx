import { CircleFill, ThunderboltFill } from "@gravity-ui/icons";
import { Avatar, Badge, Chip } from "@heroui/react";
import {
  Calendar,
  Camera,
  Circle,
  Heart,
  HeartHandshake,
  ShieldAlert,
  ShieldCheck,
  Siren,
} from "lucide-react";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function UserProfile() {
  const user = useSelector((state) => state.user.value);

  const [activeDonor, setActiveDonor] = useState("Available for Donate");
  const donorStatus = () => {
    setActiveDonor((prev) =>
      prev === "Available for Donate"
        ? "Unavailable for Donate"
        : "Available for Donate",
    );
  };

  return (
    <section className="m-4 lg:m-0 lg:w-[90rem] rounded-xl" data-aos="fade-up">
      <div className="lg:m-8 p-4 bg-[var(--bg-box-color)]  grid lg:grid-cols-2 rounded-xl">
        <div className="flex flex-col justify-center items-center lg:items-stretch lg:justify-start lg:flex-row">
          <Badge.Anchor key="lg">
            <Avatar className="w-[10rem] h-[10rem] border-2">
              <Avatar.Image src="" />
              <Avatar.Fallback className="text-5xl bg-green-950 text-white">
                {user?.fullname?.charAt(0)}
              </Avatar.Fallback>
            </Avatar>
            <Badge className="w-10 h-10 bg-[var(--primary-color)]">
              <Camera className="text-white" />
            </Badge>
          </Badge.Anchor>
          <div className="mx-6 flex flex-col justify-around">
            <h1 className="text-4xl customFont my-4 mb-0 text-center lg:text-left">
              {user?.fullname}
            </h1>

            {user?.donorId != null ? (
              <>
                {user?.isVarified === false ? (
                  <Chip className="bg-yellow-950 text-yellow-300 m-auto lg:m-0 my-3">
                    <ShieldAlert /> Pending Verification
                  </Chip>
                ) : (
                  <Chip className="bg-green-950 text-green-300 m-auto lg:m-0 my-3">
                    <ShieldCheck /> Varified Donor
                  </Chip>
                )}
                <small className="text-gray-400 text-center lg:text-left my-2 lg:my-0">
                  Donor ID: <span className="text-white">{user?.donorId}</span>
                </small>
              </>
            ) : null}
            <Chip className="bg-red-950 text-white mx-auto lg:mx-0">
              <CircleFill className="text-red-500 w-2 m-1" />
              Blood Group{" "}
              <b className="text-red-300">&nbsp; {user?.bloodGroup}</b>
            </Chip>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 my-4 lg:my-0">
          <div className="hover:outline hover:outline-red-500  flex flex-col justify-around items-center p-4 h-full w-35 rounded-xl bg-[var(--bg-color)]">
            <HeartHandshake className="text-red-500 bg-red-950 w-10 h-10 p-2 rounded-xl" />
            <h1 className="customFont text-3xl">15</h1>
            <small className="uppercase text-[12px] text-center text-gray-400 font-bold">
              Blood Requests
            </small>
          </div>
          <div className="hover:outline hover:outline-green-500  flex flex-col justify-around items-center p-4 h-full w-35 rounded-xl bg-[var(--bg-color)]">
            <Siren className="text-green-500 bg-green-950 w-10 h-10 p-2 rounded-xl" />
            <h1 className="customFont text-3xl">42</h1>
            <small className="uppercase text-[12px] text-center text-gray-400 font-bold">
              Emergency Requests
            </small>
          </div>
          <div className="hover:outline hover:outline-blue-500  flex flex-col justify-around items-center p-4 h-full w-35 rounded-xl bg-[var(--bg-color)]">
            <Calendar className="text-blue-500 bg-blue-950 w-10 h-10 p-2 rounded-xl" />
            <h1 className="customFont text-sm">March 2026</h1>
            <small className="uppercase text-[12px] text-center text-gray-400 font-bold">
              Member Since
            </small>
          </div>
          <div className="hover:outline hover:outline-yellow-500  flex flex-col justify-around items-center p-4 h-full w-35 rounded-xl bg-[var(--bg-color)]">
            <ShieldCheck className="text-yellow-500 bg-yellow-950 w-10 h-10 p-2 rounded-xl" />
            <h1 className="customFont text-3xl">45</h1>
            <small className="uppercase text-[12px] text-center text-gray-400 font-bold">
              Active Blood Requests
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UserProfile;
