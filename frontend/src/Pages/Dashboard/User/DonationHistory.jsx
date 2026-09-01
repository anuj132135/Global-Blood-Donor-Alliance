import {
  Calendar,
  CheckCircle,
  CircleCheck,
  Contact,
  DropletsIcon,
  History,
  MapPin,
  PhoneCall,
} from "lucide-react";
import { Chip } from "@heroui/react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import api from "../../../api/api";
import { setUser } from "../../../Authentication/authSlice";
import { setLoader } from "../../../Authentication/loaderSlice";
import Header from "../../../Components/Header";
import UserSidebar from "./UserSidebar";
import UserHeader from "./UserHeader";
import UserProfile from "./UserProfile";
import Footer from "../../../Components/Footer";
import { useForm } from "react-hook-form";
function DonationHistory() {
  const user = useSelector((state) => state.user.value);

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

  // useEffect(() => {
  //   if (user) {
  //     reset({
  //       state: user?.state,
  //       city: user?.city,
  //       pincode: user?.pincode,
  //       address: user?.address,
  //     });
  //   }
  // }, [user, reset]);

  // const onSubmit = async (data) => {
  //   try {
  //     const response = await api.put(`/profile/update/${user._id}`, data);
  //     alert(response.data.message);
  //   } catch (error) {
  //     alert("Update failed:", error);
  //   }
  // };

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
          {/* Donation History */}
          <section
            className="m-4 lg:m-8 p-4 bg-[var(--bg-box-color)] rounded-xl"
            data-aos="fade-up"
          >
            <div className="flex lg:items-center justify-between flex-col lg:flex-row">
              <div className="flex items-center">
                <History className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div className="my-4 lg:my-0">
                  <h1 className="text-xl customFont my-0">Donation History</h1>
                  <p className="my-0 text-gray-400">
                    Track your active blood request and see responses from
                    donors, hospitals, or blood banks.
                  </p>
                </div>
              </div>
              <input
                type="submit"
                //   onClick={handleSubmit(onSubmit)}
                className=" p-2 cursor-pointer bg-[var(--primary-color)] my-4 mx-2 rounded-md"
                form="availability"
                value={"Save Changes"}
              />
            </div>
            <div className="grid lg:grid-cols-3 gap-5 my-6">
              <div className="border border-[var(--primary-color)] p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <p className="font-bold flex items-center">
                    <Calendar className="inline-block text-[var(--primary-color)] w-4 mr-2" />
                    Jun 12, 2026
                  </p>
                  <Chip className="bg-green-950 border border-green-500 text-green-500">
                    <CheckCircle className="w-4 mr-2" />
                    Completed
                  </Chip>
                </div>
                <div className="text-xs">
                  #GBDA-6a8e8ed48a800251366dadb5-493817
                  <span className="inline-block p-2 font-bold rounded-xl m-4 bg-[var(--primary-color)]">
                    O+
                  </span>
                </div>
                <hr className="border-gray-600 "/>
                <div className="border border-gray-600 rounded-xl my-6 flex justify-between items-start p-2">
                  <div className="flex">
                  <DropletsIcon className="text-white bg-[var(--primary-color)] p-2 rounded-xl h-10 w-10 m-4 mt-1"/>
                  <div>
                  <h1 className="text-xl font-bold">Rohan Singh</h1>
                  <p className="text-gray-400 text-sm font-bold inline-block">2 Units</p>
                  </div>
                  </div>
                  <Chip className="bg-red-950 text-red-500 border border-red-500 mx-4 float-right my-2">Urgent</Chip>
                </div>
                <div className="flex m-4">
                  <Contact className="text-gray-400 mr-2"/> 
                  <div className="leading-4">
                  <h1 className="text-sm font-bold">8933021576</h1>
                  <p className="text-gray-400">anujgupta@gmail.com</p>
                  </div>
                </div>
                <hr  className="my-5 border-gray-600"/>
                <p className="italic text-sm text-gray-300">"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque rem, officia doloremque dolore dolores veritatis, minima provident, accusantium sed cum unde debitis sint sequi fuga vel tenetur laborum itaque cupiditate!"</p>
              </div>
              <div className="border border-[var(--primary-color)] p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <p className="font-bold flex items-center">
                    <Calendar className="inline-block text-[var(--primary-color)] w-4 mr-2" />
                    Jun 12, 2026
                  </p>
                  <Chip className="bg-green-950 border border-green-500 text-green-500">
                    <CheckCircle className="w-4 mr-2" />
                    Completed
                  </Chip>
                </div>
                <div className="text-xs">
                  #GBDA-6a8e8ed48a800251366dadb5-493817
                  <span className="inline-block p-2 font-bold rounded-xl m-4 bg-[var(--primary-color)]">
                    O+
                  </span>
                </div>
                <hr className="border-gray-600 "/>
                <div className="border border-gray-600 rounded-xl my-6 flex justify-between items-start p-2">
                  <div className="flex">
                  <DropletsIcon className="text-white bg-[var(--primary-color)] p-2 rounded-xl h-10 w-10 m-4 mt-1"/>
                  <div>
                  <h1 className="text-xl font-bold">Rohan Singh</h1>
                  <p className="text-gray-400 text-sm font-bold inline-block">2 Units</p>
                  </div>
                  </div>
                  <Chip className="bg-red-950 text-red-500 border border-red-500 mx-4 float-right my-2">Urgent</Chip>
                </div>
                <div className="flex m-4">
                  <Contact className="text-gray-400 mr-2"/> 
                  <div className="leading-4">
                  <h1 className="text-sm font-bold">8933021576</h1>
                  <p className="text-gray-400">anujgupta@gmail.com</p>
                  </div>
                </div>
                <hr  className="my-5 border-gray-600"/>
                <p className="italic text-sm text-gray-300">"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque rem, officia doloremque dolore dolores veritatis, minima provident, accusantium sed cum unde debitis sint sequi fuga vel tenetur laborum itaque cupiditate!"</p>
              </div>
              <div className="border border-[var(--primary-color)] p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <p className="font-bold flex items-center">
                    <Calendar className="inline-block text-[var(--primary-color)] w-4 mr-2" />
                    Jun 12, 2026
                  </p>
                  <Chip className="bg-green-950 border border-green-500 text-green-500">
                    <CheckCircle className="w-4 mr-2" />
                    Completed
                  </Chip>
                </div>
                <div className="text-xs">
                  #GBDA-6a8e8ed48a800251366dadb5-493817
                  <span className="inline-block p-2 font-bold rounded-xl m-4 bg-[var(--primary-color)]">
                    O+
                  </span>
                </div>
                <hr className="border-gray-600 "/>
                <div className="border border-gray-600 rounded-xl my-6 flex justify-between items-start p-2">
                  <div className="flex">
                  <DropletsIcon className="text-white bg-[var(--primary-color)] p-2 rounded-xl h-10 w-10 m-4 mt-1"/>
                  <div>
                  <h1 className="text-xl font-bold">Rohan Singh</h1>
                  <p className="text-gray-400 text-sm font-bold inline-block">2 Units</p>
                  </div>
                  </div>
                  <Chip className="bg-red-950 text-red-500 border border-red-500 mx-4 float-right my-2">Urgent</Chip>
                </div>
                <div className="flex m-4">
                  <Contact className="text-gray-400 mr-2"/> 
                  <div className="leading-4">
                  <h1 className="text-sm font-bold">8933021576</h1>
                  <p className="text-gray-400">anujgupta@gmail.com</p>
                  </div>
                </div>
                <hr  className="my-5 border-gray-600"/>
                <p className="italic text-sm text-gray-300">"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque rem, officia doloremque dolore dolores veritatis, minima provident, accusantium sed cum unde debitis sint sequi fuga vel tenetur laborum itaque cupiditate!"</p>
              </div>
              <div className="border border-[var(--primary-color)] p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <p className="font-bold flex items-center">
                    <Calendar className="inline-block text-[var(--primary-color)] w-4 mr-2" />
                    Jun 12, 2026
                  </p>
                  <Chip className="bg-green-950 border border-green-500 text-green-500">
                    <CheckCircle className="w-4 mr-2" />
                    Completed
                  </Chip>
                </div>
                <div className="text-xs">
                  #GBDA-6a8e8ed48a800251366dadb5-493817
                  <span className="inline-block p-2 font-bold rounded-xl m-4 bg-[var(--primary-color)]">
                    O+
                  </span>
                </div>
                <hr className="border-gray-600 "/>
                <div className="border border-gray-600 rounded-xl my-6 flex justify-between items-start p-2">
                  <div className="flex">
                  <DropletsIcon className="text-white bg-[var(--primary-color)] p-2 rounded-xl h-10 w-10 m-4 mt-1"/>
                  <div>
                  <h1 className="text-xl font-bold">Rohan Singh</h1>
                  <p className="text-gray-400 text-sm font-bold inline-block">2 Units</p>
                  </div>
                  </div>
                  <Chip className="bg-red-950 text-red-500 border border-red-500 mx-4 float-right my-2">Urgent</Chip>
                </div>
                <div className="flex m-4">
                  <Contact className="text-gray-400 mr-2"/> 
                  <div className="leading-4">
                  <h1 className="text-sm font-bold">8933021576</h1>
                  <p className="text-gray-400">anujgupta@gmail.com</p>
                  </div>
                </div>
                <hr  className="my-5 border-gray-600"/>
                <p className="italic text-sm text-gray-300">"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque rem, officia doloremque dolore dolores veritatis, minima provident, accusantium sed cum unde debitis sint sequi fuga vel tenetur laborum itaque cupiditate!"</p>
              </div>
              <div className="border border-[var(--primary-color)] p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <p className="font-bold flex items-center">
                    <Calendar className="inline-block text-[var(--primary-color)] w-4 mr-2" />
                    Jun 12, 2026
                  </p>
                  <Chip className="bg-green-950 border border-green-500 text-green-500">
                    <CheckCircle className="w-4 mr-2" />
                    Completed
                  </Chip>
                </div>
                <div className="text-xs">
                  #GBDA-6a8e8ed48a800251366dadb5-493817
                  <span className="inline-block p-2 font-bold rounded-xl m-4 bg-[var(--primary-color)]">
                    O+
                  </span>
                </div>
                <hr className="border-gray-600 "/>
                <div className="border border-gray-600 rounded-xl my-6 flex justify-between items-start p-2">
                  <div className="flex">
                  <DropletsIcon className="text-white bg-[var(--primary-color)] p-2 rounded-xl h-10 w-10 m-4 mt-1"/>
                  <div>
                  <h1 className="text-xl font-bold">Rohan Singh</h1>
                  <p className="text-gray-400 text-sm font-bold inline-block">2 Units</p>
                  </div>
                  </div>
                  <Chip className="bg-red-950 text-red-500 border border-red-500 mx-4 float-right my-2">Urgent</Chip>
                </div>
                <div className="flex m-4">
                  <Contact className="text-gray-400 mr-2"/> 
                  <div className="leading-4">
                  <h1 className="text-sm font-bold">8933021576</h1>
                  <p className="text-gray-400">anujgupta@gmail.com</p>
                  </div>
                </div>
                <hr  className="my-5 border-gray-600"/>
                <p className="italic text-sm text-gray-300">"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque rem, officia doloremque dolore dolores veritatis, minima provident, accusantium sed cum unde debitis sint sequi fuga vel tenetur laborum itaque cupiditate!"</p>
              </div>
              <div className="border border-[var(--primary-color)] p-4 rounded-xl">
                <div className="flex items-center justify-between">
                  <p className="font-bold flex items-center">
                    <Calendar className="inline-block text-[var(--primary-color)] w-4 mr-2" />
                    Jun 12, 2026
                  </p>
                  <Chip className="bg-green-950 border border-green-500 text-green-500">
                    <CheckCircle className="w-4 mr-2" />
                    Completed
                  </Chip>
                </div>
                <div className="text-xs">
                  #GBDA-6a8e8ed48a800251366dadb5-493817
                  <span className="inline-block p-2 font-bold rounded-xl m-4 bg-[var(--primary-color)]">
                    O+
                  </span>
                </div>
                <hr className="border-gray-600 "/>
                <div className="border border-gray-600 rounded-xl my-6 flex justify-between items-start p-2">
                  <div className="flex">
                  <DropletsIcon className="text-white bg-[var(--primary-color)] p-2 rounded-xl h-10 w-10 m-4 mt-1"/>
                  <div>
                  <h1 className="text-xl font-bold">Rohan Singh</h1>
                  <p className="text-gray-400 text-sm font-bold inline-block">2 Units</p>
                  </div>
                  </div>
                  <Chip className="bg-red-950 text-red-500 border border-red-500 mx-4 float-right my-2">Urgent</Chip>
                </div>
                <div className="flex m-4">
                  <Contact className="text-gray-400 mr-2"/> 
                  <div className="leading-4">
                  <h1 className="text-sm font-bold">8933021576</h1>
                  <p className="text-gray-400">anujgupta@gmail.com</p>
                  </div>
                </div>
                <hr  className="my-5 border-gray-600"/>
                <p className="italic text-sm text-gray-300">"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque rem, officia doloremque dolore dolores veritatis, minima provident, accusantium sed cum unde debitis sint sequi fuga vel tenetur laborum itaque cupiditate!"</p>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default DonationHistory;
