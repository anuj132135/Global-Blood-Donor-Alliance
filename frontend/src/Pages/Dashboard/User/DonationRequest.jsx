import { CircleFill, LocationArrow } from "@gravity-ui/icons";
import React, { useEffect, useState } from "react";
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
import {
  Calendar,
  CheckCircle,
  Clock,
  Droplet,
  Droplets,
  MapPin,
  MinusCircle,
  Pin,
  Siren,
  TriangleAlert,
  XCircle,
} from "lucide-react";
import { Button, Chip } from "@heroui/react";
import { getRoadDistance } from "../../../Components/RoadDistance";
import getLocation from "../../../api/getLocaton";

function DonationRequest() {
  const user = useSelector((state) => state.user.value);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [bloodRequests, setBloodRequests] = useState([]);
  const [distances, setDistances] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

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

  useEffect(() => {
    const getActiveBloodRequests = async () => {
      try {
        const response = await api.get("/active-blood-request");
        setBloodRequests(response.data.data);
      } catch (error) {
        console.error(
          "Error fetching blood requests:",
          error.response?.data?.message || error.message,
        );
      }
    };

    getActiveBloodRequests();
  }, [bloodRequests]);

  useEffect(() => {
    if (!user?.location?.coordinates || !bloodRequests.length) return;
    const calculateDistances = async () => {
      const result = {};

      for (const request of bloodRequests) {
        if (!request.location?.coordinates) continue;

        const distance = await getRoadDistance(user.location, request.location);

        result[request._id] = distance;
      }

      setDistances(result);
    };

    calculateDistances();
  }, [user, bloodRequests]);

  const handleAcceptRequest = async (id, bloodGrop, units) => {
    try {
      const location = await getLocation();
      const requestData = {
        location: location,
        requestId: id,
        bloodGrop: bloodGrop,
        uniisDonated: units,
        donationDate: new Date(),
      };
      const response = await api.post("/create-blood-request", requestData);

      alert(response.data.message);
      reset();
    } catch (error) {
      alert(error.message || "Something went wrong");
    }
  };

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
              {bloodRequests
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .map((data) => (
                  <div className="p-4 rounded-xl border border-[var(--primary-color)]">
                    <div className=" flex items-center justify-between mb-2">
                      <span className="p-2 font-bold bg-[var(--primary-color)] rounded-xl">
                        {data.bloodGroup}
                      </span>
                      <Chip
                        className="mx-2 bg-green-950 text-green-500 border border-green-500"
                        title="Status"
                      >
                        <CircleFill className="mr-1 w-3" />
                        {data.status}
                      </Chip>
                    </div>
                    <p className="text-xs text-gray-400 my-2">
                      <b className="uppercase mr-2">Request</b>{" "}
                      {data.bloodRequestId}
                    </p>
                    <h1 className="font-bold custom-font">
                      {data.patientName}
                    </h1>
                    <p className="text-xs text-gray-400">
                      <MapPin className="inline-block w-4 mr-2" />
                      {data.address}
                    </p>
                    <div className="grid lg:grid-cols-2 my-2 mx-4 text-xs">
                      <p>
                        <Droplets className="w-4 inline-block mr-2 text-[var(--primary-color)]" />
                        {data.unitsRequired} Units
                      </p>
                      <p>
                        <Calendar className="w-4 inline-block mr-2 text-[var(--primary-color)]" />
                        {new Date(data.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                      <p>
                        <Pin className="w-4 inline-block mr-2 text-[var(--primary-color)]" />
                        {distances[data._id] !== undefined &&
                        distances[data._id] !== null
                          ? `${distances[data._id].toFixed(1)} km`
                          : "Calculating..."}
                      </p>
                      <p>
                        <Clock className="w-4 inline-block mr-2 text-[var(--primary-color)]" />
                        {new Date(data.createdAt).toLocaleTimeString("en-GB", {
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })}
                      </p>
                    </div>
                    {data.urgency == "Normal" ? (
                      <p className="w-full flex items-center bg-green-950 text-green-500 border border-green-500 rounded-xl px-2 my-4 py-1 font-bold text-sm  ">
                        <MinusCircle className="w-4 mx-4 inline-block" />
                        {data.urgency} (24hr)
                      </p>
                    ) : data.urgency == "Urgent" ? (
                      <p className="w-full flex items-center bg-yellow-950 text-yellow-500 border border-yellow-500 rounded-xl px-2 my-4 py-1 font-bold text-sm  ">
                        <TriangleAlert className="w-4 mx-4 inline-block" />
                        {data.urgency} (12hr)
                      </p>
                    ) : (
                      <p className="w-full flex items-center bg-red-950 text-red-500 border border-red-500 rounded-xl px-2 my-4 py-1 font-bold text-sm  ">
                        <Siren className="w-4 mx-4 inline-block" />
                        {data.urgency} (1-2hr)
                      </p>
                    )}
                    <p className="text-xs text-gray-400 italic my-2 min-h-10">
                      <b className="">Hospital Prescreptions: </b>"
                      {data.hospital_prescriptions}"
                    </p>
                    <form>
                      <Button
                        type="button"
                        className="w-full bg-[var(--primary-color)] my-4"
                        onClick={() => handleAcceptRequest}
                      >
                        {isSubmitting ? "Accepting..." : "Accept Request"}
                      </Button>
                    </form>
                  </div>
                ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default DonationRequest;
