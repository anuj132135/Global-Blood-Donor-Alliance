import { Alert, Button, Chip, Table } from "@heroui/react";
import {
  AlertCircle,
  CheckCircle,
  ChevronLeft,
  Heart,
  MinusCircle,
  Siren,
  TriangleAlert,
  User,
  XCircle,
} from "lucide-react";
import { CircleFill } from "@gravity-ui/icons";
import React, { useEffect, useState } from "react";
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

function CurrentBloodRequest() {
  const user = useSelector((state) => state.user.value);
  const [bloodRequests, setBloodRequests] = useState([]);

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

    const getActiveAndScheduledBloodRequest = async () => {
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

    getActiveAndScheduledBloodRequest();
    getProfile();
  }, [navigate, bloodRequests]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blood request?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(`/delete-bloodrequest/${id}`);

      setBloodRequests((prevRequests) =>
        prevRequests.filter((request) => request._id !== id),
      );

      alert("Blood request deleted successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete blood request");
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
          {/* User Current Blood request */}
          <section
            className="m-4 lg:m-8 p-4 bg-[var(--bg-box-color)] rounded-xl"
            data-aos="fade-up"
          >
            <div className="flex lg:items-center justify-between flex-col lg:flex-row">
              <div className="flex items-center">
                <Heart className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div className="my-4 lg:my-0">
                  <h1 className="text-xl customFont my-0">
                    Current Blood Request
                  </h1>
                  <p className="my-0 text-gray-400">
                    Track your active blood request and see responses from
                    donors, hospitals, or blood banks.
                  </p>
                </div>
              </div>
            </div>
            {bloodRequests.length === 0 ? (
              <div className="text-center text-gray-400 font-bold text-xl my-30">
                No blood request available
              </div>
            ) : (
              <div className="my-4 grid lg:grid-cols-3 gap-5 my-10">
                {bloodRequests
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .map((data) => (
                    <div
                      key={data._id}
                      className="border border-[var(--primary-color)] rounded-xl p-5 items-center justify-between lg:my-0 my-4"
                    >
                      <div className="text-xs lg:flex items-center justify-between mb-2">
                        <p className="font-bold lg:mb-0 mb-4">
                          <span className=" inline-block w-full ">
                            {data.bloodRequestId}
                          </span>
                          <span className=" text-gray-400">
                            {new Date(data.createdAt).toLocaleDateString(
                              "en-GB",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                          </span>
                        </p>
                        <p className="flex items-center">
                          {data.urgency == "Normal" ? (
                            <Chip
                              className="uppercase mr-2 bg-green-950 text-green-500 border border-green-500"
                              title="Urgency"
                            >
                              <MinusCircle className=" mr-1 w-3" />
                              {data.urgency}
                            </Chip>
                          ) : data.urgency == "Urgent" ? (
                            <Chip
                              className="uppercase mr-2 bg-yellow-950 text-yellow-500 border border-yellow-500"
                              title="Urgency"
                            >
                              <TriangleAlert className=" mr-1 w-3" />
                              {data.urgency}
                            </Chip>
                          ) : (
                            <Chip
                              className="uppercase mr-2 bg-red-950 text-red-500 border border-red-500"
                              title="Urgency"
                            >
                              <Siren className=" mr-1 w-3" />
                              {data.urgency}
                            </Chip>
                          )}
                          {data.status == "active" ? (
                            <Chip
                              className="mx-2 bg-green-950 text-green-500 border border-green-500"
                              title="Status"
                            >
                              <CircleFill className="mr-1 w-3" />
                              {data.status}
                            </Chip>
                          ) : data.status == "fulfilled" ? (
                            <Chip
                              className=" mr-2 bg-gray-950 text-gray-500 border border-gray-500"
                              title="Status"
                            >
                              <CheckCircle className=" mr-1 w-3" />
                              {data.status}
                            </Chip>
                          ): data.status == "scheduled" ? (
                            <Chip
                              className=" mr-2 bg-yellow-950 text-yellow-500 border border-yellow-500"
                              title="Status"
                            >
                              <CheckCircle className=" mr-1 w-3" />
                              {data.status}
                            </Chip>
                          ) : (
                            <Chip
                              className=" mr-2 bg-red-950 text-red-500 border border-red-500"
                              title="Status"
                            >
                              <XCircle className=" mr-1 w-3" />
                              {data.status}
                            </Chip>
                          )}
                        </p>
                      </div>
                      <div className="flex items-center">
                        <span className="inline-block bg-[var(--primary-color)] p-4 rounded-xl customFont text-xl ">
                          {data.bloodGroup}
                        </span>
                        <div className="mx-4 my-0">
                          <p className="text-gray-400 uppercase text-xs">
                            <User className="w-3 text-[var(--primary-color)] inline-block mr-1" />
                            Patient
                          </p>
                          <h1 className="font-bold text-xl">
                            {data.patientName}
                          </h1>
                          <div className="flex items-center">
                            <p className="mr-4">
                              <span className="font-bold text-xl">
                                {data.unitsRequired}{" "}
                              </span>
                              Units
                            </p>
                          </div>
                        </div>
                      </div>
                      <i className="text-gray-400 text-sm inline-block mt-2">
                        {data.hospital_prescriptions}
                      </i>
                      <Button
                        className="bg-transparent border border-[var(--primary-color)] text-[var(--primary-color)] mt-4 float-right"
                        onClick={() => handleDelete(data._id)}
                      >
                        Cancel Blood Request
                      </Button>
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

export default CurrentBloodRequest;
