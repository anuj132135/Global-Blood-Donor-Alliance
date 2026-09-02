import { CircleFill, LocationArrow } from "@gravity-ui/icons";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../../../api/api";
import { setUser } from "../../../Authentication/authSlice";
import { setLoader } from "../../../Authentication/loaderSlice";
import Header from "../../../Components/Header";
import UserSidebar from "./UserSidebar";
import UserHeader from "./UserHeader";
import UserProfile from "./UserProfile";
import Footer from "../../../Components/Footer";
import { Calendar, Clock, Droplet, Droplets, MapPin, Pin } from "lucide-react";
import { Button, Chip } from "@heroui/react";

function DonationRequest() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  useEffect(() => {
    const getProfile = async () => {
      try {
        const response = await api.get("/profile");
        dispatch(setUser(response.data.user));
      } catch (error) {
        dispatch(setUser(null));
        navigate("/user-login");
      } finally {
        dispatch(setLoader(false));
      }
    };

    getProfile();
  }, [navigate]);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  return (
    <>
      <Header />
      <main className="flex">
        {/* Side Bar */}
        <UserSidebar />
        <div className="w-full">
          {/* Manage Profile */}
          <UserHeader />
          {/* User Proflle */}
          <UserProfile />
          {/* User Address details */}
          <section
            className="m-4 lg:m-8 p-4 bg-[var(--bg-box-color)] rounded-xl"
            data-aos="fade-up"
          >
            <div className="flex lg:items-center justify-between flex-col lg:flex-row">
              <div className="flex items-center">
                <Droplet className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div className="my-4 lg:my-0">
                  <h1 className="text-xl customFont my-0">Donation Requests</h1>
                  <p className="my-0 text-gray-400">
                    View and respond to blood donation requests that match your
                    blood group and availability.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid lg:grid-cols-3 gap-5 my-10">
              <div className="p-4 rounded-xl border border-[var(--primary-color)]">
                <div className=" flex items-center justify-between mb-2">
                  <span className="p-2 font-bold bg-[var(--primary-color)] rounded-xl">
                    A+
                  </span>
                  <Chip className="bg-green-950 text-green-500 border border-green-500 font-bold">
                    active
                  </Chip>
                </div>
                <p className="text-xs text-gray-400 my-2"><b className="uppercase mr-2">Request</b> #GBDA-6a8e8ed48a800251366dadb5116341</p>
                <h1 className="font-bold custom-font">Rahul Sharma</h1>
                <p className="text-xs text-gray-400"><MapPin className="inline-block w-4 mr-2"/>Swaroop Nagar, Kanpur</p>
                <div className="grid lg:grid-cols-2 my-2 mx-4 text-xs">
                  <p><Droplets className="w-4 inline-block mr-2 text-[var(--primary-color)]"/>2 Units</p>
                  <p><Calendar className="w-4 inline-block mr-2 text-[var(--primary-color)]"/>05 Sep 2026</p>
                  <p><Pin className="w-4 inline-block mr-2 text-[var(--primary-color)]"/>3.5 km</p>
                  <p><Clock className="w-4 inline-block mr-2 text-[var(--primary-color)]"/>10:30 AM</p>
                </div>
                <p className="w-full bg-red-950 text-red-500 border border-red-500 rounded-xl px-2 my-4 py-1 font-bold text-sm  "><CircleFill className="w-3 mx-4 inline-block"/>Emergency</p>
                <p className="text-xs text-gray-400 italic my-2"><b className="">Hospital Prescreptions: </b>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum velit architecto ad dolor modi harum quibusdam amet ea vero nisi. Iure, repudiandae? Fugiat ut, porro ea dolor non nostrum asperiores.</p>
                <Button className="w-full bg-[var(--primary-color)] my-4">Accept Request</Button>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default DonationRequest;
