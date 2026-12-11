import React, { useEffect, useState } from "react";
import Header from "../../../Components/Header";
import Sidebar from "../Sidebar";
import Footer from "../../../Components/Footer";
import ManageProfileHeader from "../ManageProfileHeader";
import Profile from "../Profile";
import { Controller, useForm, useFieldArray } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLoader } from "../../../Authentication/loaderSlice";
import { setBloodbank } from "../../../Authentication/bloodbankAuthSlice";
import bloodbankApi from "../../../api/bloodbankApi";
import { ArrowRightLeft, ArrowUpDown, Check, CheckCircle, CircleAlert, Compass, Droplets, Heart, Hospital, HospitalIcon, IdCard, MapPin, MinusCircle, PhoneCall, Route, ShieldCheck, Siren, TriangleAlert, User, User2 } from "lucide-react";
import api from "../../../api/api"
import { CircleFill } from "@gravity-ui/icons";
import { Alert, Button, Chip, Table } from "@heroui/react";
import { getRoadDistance } from "../../../Components/RoadDistance";
import {
  MapContainer,
  TileLayer,
  useMap,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import { InputOTP } from "@heroui/react";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";

function BloodbankBloodRequest() {
  const bloodbank = useSelector((state) => state.bloodbank.value);
    const loader = useSelector((state) => state.loader.value);

  const [bloodRequests, setBloodRequests] = useState([]);
    const [donation, setDonation] = useState(null);
      const [route, setRoute] = useState(null);
    const [copied, setCopied] = useState(false);
    const [distances, setDistances] = useState([]);
    const [submittingId, setSubmittingId] = useState(null)

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    const getBloodbankProfile = async () => {
      try {
        const response = await bloodbankApi.get("/bloodbank-profile");
        dispatch(setBloodbank(response.data.bloodbank));
      } catch (error) {
        dispatch(setBloodbank(null));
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

    getBloodbankProfile();
  }, [navigate, bloodRequests]);

    useEffect(() => {
      const loadRoute = async () => {
        const result = await getRoadDistance(
          donation?.location,
          donation?.requestId?.location,
        );
  
        setRoute(result);
      };
  
      if (donation?.location && donation?.requestId?.location) {
        loadRoute();
      }
    }, [donation?.location, donation?.requestId?.location]);
  
    const handleDelete = async (id) => {
      const confirmDelete = window.confirm(
        "Are you sure you want to cancel this blood request?",
      );
  
      if (!confirmDelete) {
        return;
      }
  
      try {
        await api.put(`/blood-request/cancel/${id}`);
  
        setBloodRequests((prevRequests) =>
          prevRequests.filter((request) => request._id !== id),
        );
  
        alert("Blood request cancelled successfully");
      } catch (error) {
        alert(error.response?.data?.message || "Failed to cancel blood request");
      }
    };
  
    const onSubmitOTP = async (data) => {
      try {
        const response = await api.put(
          `/donation/otp/${donation?.requestId?._id}`,
          data,
        );
        await api.put(`/blood-request/fulfill/${donation?.requestId?._id}`);
        alert(response.data.message);
        reset();
      } catch (error) {
        alert(error.response?.data?.message || error.message);
      }
    };

  useEffect(() => {
    const donation = async () => {
      try {
        const response = await api.get("/get-donation-patient");
        setDonation(response.data.data);
      } catch (error) {
        console.error(error.response?.data?.message || error.message);
      }
    };

    donation();
  }, []);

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
          {/* Blood Bank Proflle */}
          <Profile />
          {/* Blood Bank Blood Request */}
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
            ) : donation?.requestId?._id ? (
              <div className="grid lg:grid-cols-3 lg:gap-5 my-10">
                <div className="col-span-2">
                  <MapContainer
                    center={[
                      (donation?.location?.coordinates[1] +
                        donation?.requestId?.location?.coordinates[1]) /
                        2,
                      (donation?.location?.coordinates[0] +
                        donation?.requestId?.location?.coordinates[0]) /
                        2,
                    ]}
                    zoom={13}
                    scrollWheelZoom={true}
                    className="w-full h-100 rounded-xl my-4"
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker
                      position={[
                        donation?.location?.coordinates[1],
                        donation?.location?.coordinates[0],
                      ]}
                    >
                      <Popup>
                        <b>Donor: </b>
                        {donation?.donorId?.fullname}
                      </Popup>
                    </Marker>
                    <Marker
                      position={[
                        donation?.requestId?.location?.coordinates[1],
                        donation?.requestId?.location?.coordinates[0],
                      ]}
                    >
                      <Popup>
                        <b>Donor: </b>
                        {donation?.donorId?.fullname}
                      </Popup>
                    </Marker>
                    {route?.geometry?.coordinates?.length > 0 && (
                      <Polyline
                        positions={route.geometry.coordinates.map(
                          ([lng, lat]) => [lat, lng],
                        )}
                        pathOptions={{
                          weight: 5,
                        }}
                      />
                    )}
                  </MapContainer>
                  <div className="bg-[var(--bg-color)] rounded-xl my-2 p-4">
                    <span className="flex items-center">
                      <Route className="text-[var(--primary-color)] bg-red-950 p-3 w-10 h-10 rounded-xl mr-4" />
                      <div>
                        <h1 className="customFont text-xl">Distance</h1>
                        <p className="text-gray-400 text-sm">
                          Live arterial transit line from donor to recipient
                          Blood Bank
                        </p>
                      </div>
                    </span>
                    <div className="my-4 grid lg:grid-cols-3 gap-5">
                      <div className="bg-[var(--bg-box-color)] rounded-xl flex items-center p-4">
                        <HospitalIcon className="h-10 w-10 bg-[var(--primary-color)] p-2 rounded-full mr-4" />
                        <span>
                          <p className="text-xs uppercase font-bold text-[var(--primary-color)]">
                            Patient Origin
                          </p>
                          <h1 className="text-sm  customFont">
                            {donation?.requestId?.patientName}
                          </h1>
                          <h1 className="text-xs text-gray-400  customFont">
                            {donation?.requestId?.address}
                          </h1>
                        </span>
                      </div>
                      <div className="bg-[var(--bg-box-color)] rounded-xl p-4 flex flex-col items-center justify-center ">
                        <div className="flex items-center justify-center ">
                          <p className="customFont text-[var(--primary-color)]">
                            {route?.distance.toFixed(2)} km
                          </p>
                          <CircleFill className="w-2 text-gray-500 mx-4" />
                          <p className="customFont">
                            {Math.round(route?.duration)} min{" "}
                          </p>
                        </div>
                        <ArrowRightLeft className="hidden lg:block text-[var(--primary-color)]" />
                        <ArrowUpDown className="block lg:hidden text-[var(--primary-color)]" />
                      </div>
                      <div className="bg-[var(--bg-box-color)] rounded-xl flex items-center p-4">
                        <MapPin className="h-10 w-10 bg-[var(--primary-color)] p-2 rounded-full mr-4" />
                        <span>
                          <p className="text-xs uppercase font-bold text-[var(--primary-color)]">
                            Donor Destination
                          </p>
                          <h1 className="text-sm  customFont">
                            {donation?.donorId?.fullname}
                          </h1>
                          <h1 className="text-xs text-gray-400  customFont">
                            {donation?.donorId?.address}
                          </h1>
                        </span>
                      </div>
                    </div>
                    <form
                      onSubmit={handleSubmit(onSubmitOTP)}
                      className="my-4 lg:grid grid-cols-3 gap-15"
                    >
                      <InputOTP
                        maxLength={6}
                        className="my-4 lg:my-0 "
                        {...register("otp", { required: true })}
                      >
                        <InputOTP.Group>
                          <InputOTP.Slot
                            index={0}
                            className="bg-transparent border border-gray-500 text-[var(--text-color)]"
                          />
                          <InputOTP.Slot
                            index={1}
                            className="bg-transparent border border-gray-500 text-[var(--text-color)]"
                          />
                          <InputOTP.Slot
                            index={2}
                            className="bg-transparent border border-gray-500 text-[var(--text-color)]"
                          />
                        </InputOTP.Group>
                        <InputOTP.Separator className="bg-gray-500" />
                        <InputOTP.Group>
                          <InputOTP.Slot
                            index={3}
                            className="bg-transparent border border-gray-500 text-[var(--text-color)]"
                          />
                          <InputOTP.Slot
                            index={4}
                            className="bg-transparent border border-gray-500 text-[var(--text-color)]"
                          />
                          <InputOTP.Slot
                            index={5}
                            className="bg-transparent border border-gray-500 text-[var(--text-color)]"
                          />
                        </InputOTP.Group>
                      </InputOTP>
                      {errors.otp && (
                        <small className="text-red-500">
                          This field is required
                        </small>
                      )}
                      <input
                        type="submit"
                        value={"Enter OTP"}
                        className="cursor-pointer"
                      />
                    </form>
                  </div>
                </div>
                <div>
                  <div className="p-4 bg-[var(--bg-color)] rounded-xl my-2">
                    <span className="uppercase flex items-center justify-between font-bold mb-4">
                      <User2 className="bg-red-950 text-[var(--primary-color)] p-2 w-10 h-10 rounded-xl " />
                      Donor Location
                      <Chip className="bg-green-950 text-green-500 border border-green-800">
                        <CircleFill className="mr-2 w-2" />
                        {donation?.status}
                      </Chip>
                    </span>
                    <div className="lg:flex items-center justify-between my-2">
                      <div className="flex items-center">
                        <span className="inline-block mr-4 bg-red-950 px-4 py-2 rounded-xl border border-[var(--primary-color)]">
                          {donation?.donorId?.fullname?.charAt(0)}
                        </span>
                        <span>
                          <h1 className="text-xl customFont">
                            {donation?.donorId?.fullname}
                            <ShieldCheck className="text-green-500 inline-block w-5" />
                          </h1>
                          <p className="text-xs text-gray-300">
                            Blood Donor{" "}
                            <CircleFill className="w-1 inline-block mx-2" />{" "}
                            {donation?.donorId?.donorId}
                          </p>
                        </span>
                      </div>
                      <div className="text-gray-300 my-2 lg:w-25 lg:my-0 lg:flex items-center flex-col justify-between">
                        <p className="text-sm my-1 inline-block ">
                          Blood Group
                        </p>
                        <span className=" inline-block lg:block text-center border border-[var(--primary-color)] text-[var(--primary-color)] rounded-xl lg:mx-4 bg-red-950 text-xs px-2 font-bold">
                          <Droplets
                            className="inline-block w-3 mr-1 "
                            fill="red"
                          />
                          {donation?.donorId?.bloodGroup}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs my-6 flex">
                      <MapPin className="w-4 mr-2 text-[var(--primary-color)] inline-block" />
                      <div>
                        <span className="text-gray-400">Current Location</span>
                        <h1 className="customFont">
                          {donation?.donorId?.address}
                        </h1>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-[var(--bg-color)] rounded-xl my-2">
                    <span className="uppercase flex items-center justify-between font-bold my-4">
                      <Hospital className="bg-red-950 text-[var(--primary-color)] p-2 w-10 h-10 rounded-xl" />
                      Your Details
                      {donation?.requestId?.urgency === "Emergency" ? (
                        <Chip className="bg-red-950 text-red-500 border border-red-800">
                          <CircleFill className="mr-2 w-2" />
                          {donation?.requestId?.urgency}
                        </Chip>
                      ) : donation?.requestId?.urgency === "Urgent" ? (
                        <Chip className="bg-yellow-950 text-yellow-500 border border-yellow-800">
                          <CircleFill className="mr-2 w-2" />
                          {donation?.requestId?.urgency}
                        </Chip>
                      ) : (
                        <Chip className="bg-green-950 text-green-500 border border-green-800">
                          <CircleFill className="mr-2 w-2" />
                          {donation?.requestId?.urgency}
                        </Chip>
                      )}
                    </span>
                    <div className="lg:flex items-center justify-between my-2">
                      <div className="flex">
                        <span>
                          <h1 className="text-xl customFont">
                            {donation?.requestId?.patientName}
                            <ShieldCheck className="text-green-500 inline-block w-5" />
                          </h1>
                          <p className="text-xs text-gray-300">
                            Request ID{" "}
                            <CircleFill className="w-1 inline-block mx-2" />
                            {donation?.requestId?.bloodRequestId}
                          </p>
                        </span>
                      </div>
                      <div className="text-gray-300 lg:w-25 my-2 lg:my-0 lg:flex items-center flex-col justify-between ">
                        <p className="text-sm my-1 inline-block ">
                          Blood Group
                        </p>
                        <span className=" inline-block lg:block text-center border border-[var(--primary-color)] text-[var(--primary-color)] rounded-xl mx-4 bg-red-950 text-xs px-2 font-bold">
                          <Droplets
                            className="inline-block w-3 mr-1 "
                            fill="red"
                          />
                          {donation?.requestId?.bloodGroup}
                        </span>
                        <span>
                          Need:{" "}
                          <p className="inline-block text-sm text-white font-bold lg:my-2 ">
                            {donation?.requestId?.unitsRequired} Units
                          </p>
                        </span>
                      </div>
                    </div>
                    <div className="text-xs my-6 lg:flex items-center justify-between ">
                      <div className="flex">
                        <MapPin className="w-8 mr-2 text-[var(--primary-color)] inline-block" />
                        <div>
                          <span className="text-gray-400">
                            Current Location
                          </span>
                          <h1 className="customFont">
                            {donation?.requestId?.address}
                          </h1>
                        </div>
                      </div>
                     
                    </div>
                    <p className="text-gray-400 my-2 text-sm/4 clear-both ">
                      <b>Descreption: </b>"
                      {donation?.requestId?.hospital_prescriptions}"
                    </p>
                    <a
                      href={`tel:${donation?.donorId?.mobile}`}
                      className="bg-[var(--primary-color)] inline-block w-full rounded-full text-center font-bold py-1 my-2"
                    >
                      Contact Donor
                    </a>
                  </div>
                  <div className="p-4 bg-[var(--bg-color)] rounded-xl my-2 ">
                    <span className="uppercase flex items-center justify-between font-bold">
                      <CircleAlert className="bg-yellow-950 text-yellow-500 p-2 w-10 h-10 rounded-xl" />
                      Before You Start
                    </span>
                    <div className="p-2 bg-[var(--bg-box-color)] text-sm my-4 rounded-xl flex items-center">
                      <IdCard className=" text-[var(--primary-color)] mr-2 inline-block p-2 m-2 w-8 h-8 bg-red-950" />
                      <p>Carrry your Donor ID</p>
                    </div>
                    <div className="p-2 bg-[var(--bg-box-color)] text-sm my-4 rounded-xl flex items-center">
                      <Check className=" text-[var(--primary-color)] mr-2 inline-block p-2 m-2 w-8 h-8 bg-red-950" />
                      <p>Confirm your arrival with the patient recepient</p>
                    </div>
                    <div className="p-2 bg-[var(--bg-box-color)] text-sm my-4 rounded-xl flex items-center">
                      <Compass className=" text-[var(--primary-color)] mr-2 inline-block p-2 m-2 w-8 h-8 bg-red-950" />{" "}
                      <p>Follow the navigation route</p>
                    </div>
                    <div className="p-2 bg-[var(--bg-box-color)] text-sm my-4 rounded-xl flex items-center">
                      <PhoneCall className=" text-[var(--primary-color)] mr-2 inline-block p-2 m-2 w-8 h-8 bg-red-950" />
                      <p>
                        Contact the patient or recepient if you face any issue
                      </p>
                    </div>
                  </div>
                </div>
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
                          ) : data.status == "scheduled" ? (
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

export default BloodbankBloodRequest;
