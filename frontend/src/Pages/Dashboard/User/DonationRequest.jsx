import { CircleFill, LocationArrow } from "@gravity-ui/icons";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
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
import {
  MapContainer,
  TileLayer,
  useMap,
  Marker,
  Popup,
  Polyline,
} from "react-leaflet";
import L from "leaflet";
import {
  ArrowRightLeft,
  ArrowUpDown,
  Calendar,
  Check,
  CheckCircle,
  CircleAlert,
  Clock,
  Compass,
  Copy,
  Droplet,
  DropletIcon,
  Droplets,
  Hospital,
  HospitalIcon,
  IdCard,
  KeyRound,
  MapPin,
  MinusCircle,
  PhoneCall,
  Pin,
  Route,
  ShieldCheck,
  Siren,
  TriangleAlert,
  User2,
  XCircle,
} from "lucide-react";
import { Button, Chip } from "@heroui/react";
import { getRoadDistance } from "../../../Components/RoadDistance";
import getLocation from "../../../api/getLocaton";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";

function DonationRequest() {
  const user = useSelector((state) => state.user.value);
    const loader = useSelector((state) => state.loader.value);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [bloodRequests, setBloodRequests] = useState([]);
  const [donation, setDonation] = useState(null);
  const [route, setRoute] = useState(null);
  const [distances, setDistances] = useState([]);
  const [submittingId, setSubmittingId] = useState(null);
  const [copied, setCopied] = useState(false);
  const role = localStorage.getItem("role");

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
        const response = await api.get("/donation-request");
        setBloodRequests(response.data.data);
      } catch (error) {
        console.error(
          "Error fetching blood requests:",
          error.response?.data?.message || error.message,
        );
      }
    };

    const donation = async () => {
      try {
        const response = await api.get("/get-donation-donor");
        setDonation(response.data.data);
      } catch (error) {
        console.error(error.response?.data?.message || error.message);
      }
    };

    donation();
    getActiveBloodRequests();
  }, [bloodRequests]);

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

  const handleAcceptRequest = async (id, bloodGrop, units) => {
    try {
      const location = await getLocation();
      const requestData = {
        location: location,
        requestId: id,
        bloodGroup: bloodGrop,
        unitsDonated: units,
        donationDate: new Date(),
      };
      const response = await api.post("/create-donation", requestData);
      const statusResponse = await api.put(`/blood-request/update/${id}`, {
        status: "scheduled",
      });
      alert(response.data.message);
    } catch (error) {
      console.log(error.message || "Something went wrong");
    }
  };

  const handleCopy = async (otp) => {
    await navigator.clipboard.writeText(otp);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };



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

            {donation?.requestId?._id ? (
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
                        <h1 className="customFont text-xl">Your Jouney</h1>
                        <p className="text-gray-400 text-sm">
                          Live arterial transit line from donor to recipient
                          hospital
                        </p>
                      </div>
                    </span>
                    <div className="my-4 grid lg:grid-cols-3 gap-5">
                      <div className="bg-[var(--bg-box-color)] rounded-xl flex items-center p-4">
                        <MapPin className="h-10 w-10 bg-[var(--primary-color)] p-2 rounded-full mr-4" />
                        <span>
                          <p className="text-xs uppercase font-bold text-[var(--primary-color)]">
                            Donor Origin
                          </p>
                          <h1 className="text-sm  customFont">
                            {donation?.donorId?.fullname}
                          </h1>
                          <h1 className="text-xs text-gray-400  customFont">
                            {donation?.donorId?.address}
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
                        <HospitalIcon className="h-10 w-10 bg-[var(--primary-color)] p-2 rounded-full mr-4" />
                        <span>
                          <p className="text-xs uppercase font-bold text-[var(--primary-color)]">
                            Patient Destination
                          </p>
                          <h1 className="text-sm  customFont">
                            {donation?.requestId?.patientName}
                          </h1>
                          <h1 className="text-xs text-gray-400  customFont">
                            {donation?.requestId?.address}
                          </h1>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="p-4 bg-[var(--bg-color)] rounded-xl my-2">
                    <span className="uppercase flex items-center justify-between font-bold mb-4">
                      <User2 className="bg-red-950 text-[var(--primary-color)] p-2 w-10 h-10 rounded-xl " />
                      Your Location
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
                      Patient Details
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
                      <Chip
                        className="bg-transparent text-white border-1 my-4 lg:mt-0 border-gray-500 cursor-pointer float-right"
                        onClick={() => handleCopy(donation?.otp)}
                      >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        {copied ? "Copied!" : "Copy"}
                        OTP:{" "}
                        <b className="text-green-500 ml-1">{donation?.otp}</b>
                      </Chip>
                    </div>
                    <p className="text-gray-400 my-2 text-sm/4 clear-both ">
                      <b>Descreption: </b>"
                      {donation?.requestId?.hospital_prescriptions}"
                    </p>
                    <a
                      href={`tel:${donation?.requestId?.mobile}`}
                      className="bg-[var(--primary-color)] inline-block w-full rounded-full text-center font-bold py-1 my-2"
                    >
                      Contact Patient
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
            ) : bloodRequests.length === 0 ? (
              <div className="text-center text-gray-400 font-bold text-xl my-30">
                No Donation request available
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-5 my-10">
                {bloodRequests
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .map((data) => (
                    <div
                      className="p-4 rounded-xl border border-[var(--primary-color)]"
                      key={data._id}
                    >
                      <div className=" flex items-center justify-between mb-2">
                        <span className="p-2 font-bold bg-[var(--primary-color)] rounded-xl">
                          {data.bloodGroup}
                        </span>
                        {data.status === "active" ? (
                          <Chip
                            className="mx-2 bg-green-950 text-green-500 border border-green-500"
                            title="Status"
                          >
                            <CircleFill className="mr-1 w-3" />
                            {data.status}
                          </Chip>
                        ) : (
                          <Chip
                            className="mx-2 bg-yellow-950 text-yellow-500 border border-yellow-500"
                            title="Status"
                          >
                            <CircleFill className="mr-1 w-3" />
                            {data.status}
                          </Chip>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 my-2">
                        <b className="uppercase mr-2">Request</b>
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
                          {new Date(data.createdAt).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            },
                          )}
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
                          {new Date(data.createdAt).toLocaleTimeString(
                            "en-GB",
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true,
                            },
                          )}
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
                      <input
                        type="submit"
                        className="w-full inline-block rounded-xl py-1 bg-[var(--primary-color)] my-4"
                        disabled={isSubmitting}
                        onClick={handleSubmit(async () => {
                          setSubmittingId(data._id);

                          try {
                            await handleAcceptRequest(
                              data._id,
                              data.bloodGroup,
                              data.unitsRequired,
                            );
                          } finally {
                            setSubmittingId(null);
                          }
                        })}
                        value={
                          submittingId === data._id
                            ? "Accepting..."
                            : "Accept Request"
                        }
                      />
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

export default DonationRequest;
