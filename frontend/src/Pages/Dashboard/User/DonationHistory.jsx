import {
  Calendar,
  CalendarClock,
  CheckCircle,
  CircleCheck,
  CircleX,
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
import Sidebar from "../Sidebar";
import ManageProfileHeader from "../ManageProfileHeader";
import Profile from "../Profile";
import Footer from "../../../Components/Footer";
import { useForm } from "react-hook-form";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";

function DonationHistory() {
  const user = useSelector((state) => state.user.value);
  const loader = useSelector((state) => state.loader.value);
  const [donation, setDonation] = useState([]);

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

    const getDonationHistory = async () => {
      try {
        const response = await api.get("/donation-history");
        setDonation(response.data.data);
      } catch (error) {
        console.error(error.response?.data?.message || error.message);
      }
    };

    getDonationHistory();
    getProfile();
  }, [navigate]);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  return loader === true ? (
    <ProfileSkeleton />
  ) : (
    <>
      <Header />
      <main className="flex">
        {/* Side Bar */}
        <Sidebar />
        <div className="w-full">
          {/* Manage Profile */}
          <ManageProfileHeader />
          {/* User Proflle */}
          <Profile />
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
            </div>
            {donation.length === 0 ? (
              <div className="text-center text-gray-400 font-bold text-xl my-30">
                No Donation history available
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-5 my-10">
                {donation
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .map((data) => (
                    <div className="border border-[var(--primary-color)] p-4 rounded-xl">
                      <div className="flex items-center justify-between">
                        <p className="font-bold flex items-center">
                          <Calendar className="inline-block text-[var(--primary-color)] w-4 mr-2" />
                          {new Date(data.donationDate).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </p>
                        {data.status === "completed" ? (
                          <Chip className="bg-green-950 border border-green-500 text-green-500">
                            <CheckCircle className="w-4 mr-2" />
                            {data.status}
                          </Chip>
                        ) : data.status === "scheduled" ? (
                          <Chip className="bg-yellow-950 border border-yellow-500 text-yellow-500">
                            <CalendarClock className="w-4 mr-2" />
                            {data.status}
                          </Chip>
                        ) : (
                          <Chip className="bg-red-950 border border-red-500 text-red-500">
                            <CircleX className="w-4 mr-2" />
                            {data.status}
                          </Chip>
                        )}
                      </div>
                      <div className="text-xs my-6">
                        {data.requestId.bloodRequestId}
                       
                      </div>
                      <hr className="border-gray-600 " />
                      <div className="border border-gray-600 rounded-xl my-6 flex justify-between items-start p-2">
                        <div className="flex">
                          <DropletsIcon className="text-white bg-[var(--primary-color)] p-2 rounded-xl h-10 w-10 m-4 mt-1" />
                          <div>
                            <h1 className="text-xl font-bold">{data.requestId.patientName}</h1>
                            <p className="text-gray-400 text-sm font-bold inline-block">
                              {data.unitsDonated} Units
                            </p>
                          </div>
                        </div>
                        {data.requestId.urgency === "Normal" ? (
                          <Chip className="bg-green-950 text-green-500 border border-green-500 mx-4 float-right my-2">
                          {data.requestId.urgency}
                        </Chip>
                        ) : data.requestId.urgency === "Urgent" ? (
                          <Chip className="bg-yellow-950 text-yellow-500 border border-yellow-500 mx-4 float-right my-2">
                          {data.requestId.urgency}
                        </Chip>
                        ) : (
                          <Chip className="bg-red-950 text-red-500 border border-red-500 mx-4 float-right my-2">
                          {data.requestId.urgency}
                        </Chip>
                        )}
                        
                      </div>
                      <div className="flex m-4">
                        <MapPin className="text-gray-400  mr-2" size={20} />
                        <div className="leading-4">
                          <h1 className="text-sm font-bold">Address</h1>
                          <p className="text-gray-400">{data.requestId.address}</p>
                        </div>
                      </div>
                      <hr className="my-5 border-gray-600" />
                      <p className="italic text-sm text-gray-300">
                        "{data.requestId.hospital_prescriptions}"
                      </p>
                    </div>
                  ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default DonationHistory;
