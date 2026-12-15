import { useEffect, useState, React } from "react";

import {
  Button,
  Label,
  ListBox,
  Select,
  Avatar,
  Card,
  Chip,
  Modal,
} from "@heroui/react";
import Header from "../Components/Header";
import Counter from "../Components/Counter";
import Footer from "../Components/Footer";
import "./Home.css";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import bloodbankApi from "../api/bloodbankApi";
import { locationData } from "../api/locationData";
import getLocation from "../api/getLocaton";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../Authentication/authSlice";
import { setHospital } from "../Authentication/hospitalAuthSlice";
import { setBloodbank } from "../Authentication/bloodbankAuthSlice";
import { setLoader } from "../Authentication/loaderSlice";
import { HomeSkeleton } from "../Skeleton/HomeSkeleton";
import {
  Ambulance,
  Clock,
  Droplet,
  Droplets,
  Heart,
  HeartHandshake,
  HeartPulse,
  Hospital,
  Lock,
  MapPin,
  Phone,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
  Siren,
  User,
  Users,
  Verified,
  Zap,
} from "lucide-react";
import BecomeDonor from "../Components/BecomeDonor";
import hospitalApi from "../api/hosptialApi";
import BloodRequest from "../Components/BloodRequest";
import { Controller, useForm } from "react-hook-form";
import { CircleFill, Envelope, HeartFill, StarFill } from "@gravity-ui/icons";

function Home() {
  const user = useSelector((state) => state.user.value);
  const hospital = useSelector((state) => state.hospital.value);
  const bloodbank = useSelector((state) => state.bloodbank.value);
  const loader = useSelector((state) => state.loader.value);
  const role = localStorage.getItem("role");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [searchDonor, setSearchDonor] = useState([]);
  const [showAllDonors, setShowAllDonors] = useState(false);

  const states = Object.keys(locationData.India);

  const cities = selectedState ? locationData.India[selectedState] || [] : [];

  const dispatch = useDispatch();

  useEffect(() => {
    if (role === "User") {
      const getProfile = async () => {
        try {
          const response = await api.get("/profile");
          dispatch(setUser(response.data.user));
        } catch (error) {
          dispatch(setUser(null));
        } finally {
          dispatch(setLoader(false));
        }
      };
      getProfile();
    } else if (role === "Hospital") {
      const getHospitalProfile = async () => {
        try {
          const response = await hospitalApi.get("/hospital-profile");
          dispatch(setHospital(response.data.hospital));
        } catch (error) {
          dispatch(setHospital(null));
        } finally {
          dispatch(setLoader(false));
        }
      };

      getHospitalProfile();
    } else if (role === "Bloodbank") {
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

      getBloodbankProfile();
    }
  }, [dispatch]);

  const {
    register,
    setValue,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      bloodGroup: "",
      state: "",
      city: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await api.get("/search-donor", {
        params: data,
      });
      alert(response.data.message)
      setSearchDonor(response.data.data);
    } catch (error) {
      console.error("Search failed:", error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return loader === true ? (
    <HomeSkeleton />
  ) : (
    <>
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <div
        className="mx-auto max-w-7xl py-10  my-10 flex flex-col lg:flex-row md:items-center md:justify-center"
        data-aos="fade-up"
      >
        <div className="hero-section p-4 md:py-20 md:pr-20  lg:w-[50%] flex lg:block items-center justify-center flex-col">
          <p className="rounded-2xl border-[var(--primary-color)] border inline-block py-1 px-4 bg-red-950 text-[var(--primary-color)] font-bold">
            Global Blood Donor Alliance
          </p>
          <h1 className=" text-5xl md:text-7xl/21 my-4 text-center lg:text-left">
            Every <span className="text-[var(--primary-color)]">Drop </span>
            Saves a Life
          </h1>
          <p className="text-center lg:text-left">
            Every blood donation can save up to 3 lives. Join the Global Blood
            Donor Alliance and connect blood donors, recipients, hospitals, and
            blood banks on one trusted platform.
          </p>

          {user != null ? (
            <>
              <BecomeDonor className="m-2 mb-8 md:m-4 p-6 bg-transparent border" />
            </>
          ) : hospital != null || bloodbank != null ? (
            <BloodRequest className="bg-[var(--primary-color)] my-6" />
          ) : (
            <>
              <Link to="/user-login" className="no-underline">
                <Button className="bg-red-500 m-2 mt-8 md:m-4 p-6">
                  <HeartHandshake />
                  Blood Request
                </Button>
              </Link>
              <Link to="/user-login" className="no-underline">
                <Button className="m-2 mb-8 md:m-4 p-6 bg-transparent border">
                  <Droplet />
                  Become a Donor
                </Button>
              </Link>
            </>
          )}
        </div>
        <div className="hero-image md:scale-150 lg:w-[50%] mx-auto">
          <div className="circle"></div>
          <div className="heart">
            <HeartPulse size={100} />
          </div>
        </div>
      </div>

      {/* Counter Section */}
      <div
        className="counter mx-auto py-10  my-10  flex flex-col items-center justify-around md:flex-row w-[80%] bg-[var(--bg-box-color)] rounded-xl"
        data-aos="fade-up"
      >
        <div className="p-4 ">
          <Counter target={250000} />
          <p className="text-center">Registered Donors</p>
        </div>
        <div className="p-4 ">
          <Counter target={1200} />
          <p className="text-center">Hospitals</p>
        </div>
        <div className="p-4 ">
          <Counter target={850} />
          <p className="text-center">Blood Banks</p>
        </div>
        <div className="p-4 ">
          <Counter target={100000} />
          <p className="text-center">Lives Saved</p>
        </div>
      </div>

      {/* Find Blood Section */}
      <div
        className="search-donors flex items-center justify-center flex-col py-20 "
        data-aos="fade-up"
      >
        <p className="rounded-2xl border-[var(--primary-color)] border inline-block py-1 px-4 bg-red-950 text-[var(--primary-color)] font-bold">
          FIND BLOOD
        </p>
        <h1 className="text-3xl md:text-5xl m-4 text-center">
          Find the Right
          <span className="text-[var(--primary-color)]"> Blood Donor</span>
        </h1>
        <p className="text-center mx-4">
          Connect with nearby donors quickly during emergencies or planned
          medical procedures.
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="py-10 bg-[var(--bg-box-color)] px-8 my-10 rounded-2xl lg:w-[60%] flex flex-col justify-center items-center"
        >
          <div className="md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
            {/* bloodGroup */}
            <Controller
              name="bloodGroup"
              rules={{ required: "This field is required" }}
              control={control}
              render={({ field }) => (
                <Select
                  className="w-[256px] my-10"
                  selectedKey={field.value || ""}
                  onSelectionChange={(key) => field.onChange(key)}
                  name={field.name}
                >
                  <Label className="text-[var(--text-color)]">
                    Blood Group
                  </Label>

                  <Select.Trigger className="bg-[var(--bg-box-color)] text-[var(--text-color)] border border-white">
                    <Select.Value placeholder="Select blood group" />
                    <Select.Indicator />
                  </Select.Trigger>

                  <Select.Popover>
                    <ListBox className="bg-[var(--bg-box-color)]">
                      <ListBox.Item id="A+" textValue="A+">
                        A+
                      </ListBox.Item>
                      <ListBox.Item id="A-" textValue="A-">
                        A-
                      </ListBox.Item>
                      <ListBox.Item id="B+" textValue="B+">
                        B+
                      </ListBox.Item>
                      <ListBox.Item id="B-" textValue="B-">
                        B-
                      </ListBox.Item>
                      <ListBox.Item id="AB+" textValue="AB+">
                        AB+
                      </ListBox.Item>
                      <ListBox.Item id="AB-" textValue="AB-">
                        AB-
                      </ListBox.Item>
                      <ListBox.Item id="O+" textValue="O+">
                        O+
                      </ListBox.Item>
                      <ListBox.Item id="O-" textValue="O-">
                        O-
                      </ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>
              )}
            />

            {/* State */}
            <Controller
              name="state"
              control={control}
              render={({ field }) => (
                <Select
                  className="w-[256px] my-10"
                  selectedKey={field.value || null}
                  onSelectionChange={(key) => {
                    const state = key ? String(key) : "";

                    field.onChange(state);
                    setSelectedState(state);

                    // Reset city when state changes
                    setSelectedCity("");
                    setValue("city", "");
                    setValue("hospital", "");
                  }}
                >
                  <Label className="text-[var(--text-color)]">State</Label>

                  <Select.Trigger className="bg-[var(--bg-box-color)] text-[var(--text-color)] border border-white">
                    <Select.Value placeholder="Select state" />
                    <Select.Indicator />
                  </Select.Trigger>

                  <Select.Popover>
                    <ListBox className="bg-[var(--bg-box-color)]">
                      {states.map((state) => (
                        <ListBox.Item key={state} id={state} textValue={state}>
                          {state}
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                </Select>
              )}
            />

            {/* City */}
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <Select
                  className="w-[256px] my-10"
                  isDisabled={!selectedState}
                  selectedKey={field.value || null}
                  onSelectionChange={(key) => {
                    const city = key ? String(key) : "";

                    field.onChange(city);
                    setSelectedCity(city);
                    setValue("hospital", "");
                  }}
                >
                  <Label className="text-[var(--text-color)]">City</Label>

                  <Select.Trigger className="bg-[var(--bg-box-color)] text-[var(--text-color)] border border-white">
                    <Select.Value placeholder="Select city" />
                    <Select.Indicator />
                  </Select.Trigger>

                  <Select.Popover>
                    <ListBox className="bg-[var(--bg-box-color)]">
                      {cities.map((city) => (
                        <ListBox.Item key={city} id={city} textValue={city}>
                          {city}
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                </Select>
              )}
            />
          </div>
          <Button type="submit" className="bg-[var(--primary-color)]">
            <Search />
            Find Available Donors
          </Button>
        </form>
      </div>
      {/* search Donor cards */}
      <section className="lg:grid grid-cols-3 gap-10 w-[80%] mx-auto">
        {
          <>
            {(showAllDonors ? searchDonor : searchDonor.slice(0, 3)).map(
              (data) => {
                return (
                  <div
                    className="m-4 bg-[var(--bg-box-color)] rounded-xl p-4"
                    key={data._id}
                  >
                    <div className="flex justify-between items-center border-b-1 pb-4">
                      <div className="flex">
                        <Avatar className="m-2 w-15 h-15 rounded-xl">
                          <Avatar.Image
                            alt={data.fullname}
                            src="https://img.heroui.chat/image/avatar?w=400&h=400&u=3"
                          />
                          <Avatar.Fallback>
                            {data.fullname.charAt(0)}
                          </Avatar.Fallback>
                        </Avatar>
                        <span className="py-2">
                          <h1 className="customFont text-[var(--primary-color)]">
                            {data.fullname}
                          </h1>
                          <p className="inline-block mx-1 text-xs text-gray-300">
                            {data.gender},{" "}
                            {new Date().getFullYear() -
                              new Date(data.dateOfBirth).getFullYear()}{" "}
                            years
                          </p>
                          <p className="inline-block mx-1 text-xs text-gray-300">
                            {data.donorId}
                          </p>
                        </span>
                      </div>
                      <span className="bg-[var(--primary-color)] p-3 rounded-2xl text-xl font-bold">
                        {data.bloodGroup}
                      </span>
                    </div>
                    <div className="flex justify-between items-center my-4">
                      {data.availableForDonation === true ? (
                        <Chip className="bg-green-950 text-green-100 border-1 border-green-600">
                          <CircleFill className="w-2 text-green-500 mr-1" />
                          Available Now
                        </Chip>
                      ) : (
                        <Chip className="bg-red-950 text-red-100 border-1 border-red-600">
                          <CircleFill className="w-2 text-red-500 mr-1" />
                          Not Available
                        </Chip>
                      )}
                      <small>
                        <MapPin className="w-3 inline mr-2" />
                        {data.city}, {data.state}
                      </small>
                    </div>
                    <div className="flex justify-between items-center my-8">
                      <div className="px-4 py-2 rounded-xl border-1 border-gray-500">
                        <h1 className="text-gray-400 text-sm font-bold">
                          Last Donation
                        </h1>
                        <p className="font-bold text-xs">
                          <Clock className="w-3 mr-2 inline" />
                          {data.lastDonation === null
                            ? "Not Available"
                            : new Date(data.lastDonation).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                },
                              )}
                        </p>
                      </div>
                      <div className="px-4 py-2 rounded-xl border-1 border-gray-500">
                        <h1 className="text-gray-400 text-sm font-bold">
                          Total Donations
                        </h1>
                        <p className="font-bold text-red-400 text-xs">
                          <HeartFill className="w-4 mr-2 inline" />{" "}
                          {data.totalDonation} Times
                        </p>
                      </div>
                    </div>
                    <div className="bg-red-950 text-xs text-red-400 rounded-xl px-2">
                      <Clock className="w-4 inline mr-2" />
                      Emergency 24/7 Transport Ready
                    </div>
                    <div className="flex justify-between items-center my-8">
                      <Modal>
                        <Button className="bg-transparent border-1 rounded-xl">
                          View Profile
                        </Button>
                        <Modal.Backdrop>
                          <Modal.Container>
                            <Modal.Dialog className="sm:max-w-[30rem] bg-[var(--bg-box-color)]">
                              <Modal.CloseTrigger />
                              <Modal.Header>
                                <div className="flex justify-between items-center border-b-1 pb-4">
                                  <div className="flex">
                                    <Avatar className="m-2 w-15 h-15 rounded-xl">
                                      <Avatar.Image
                                        alt={data.fullname}
                                        src="https://img.heroui.chat/image/avatar?w=400&h=400&u=3"
                                      />
                                      <Avatar.Fallback>
                                        {data.fullname.charAt(0)}
                                      </Avatar.Fallback>
                                    </Avatar>
                                    <span className="py-2">
                                      <h1 className="customFont text-[var(--primary-color)]">
                                        {data.fullname}
                                      </h1>
                                      <p className="inline-block mx-1 text-xs text-gray-300">
                                        {data.gender},{" "}
                                        {new Date().getFullYear() -
                                          new Date(
                                            data.dateOfBirth,
                                          ).getFullYear()}{" "}
                                        yrs
                                      </p>
                                      <p className="inline-block mx-1 text-xs text-gray-300">
                                        {data.donorId}
                                      </p>
                                    </span>
                                  </div>
                                  <span className="bg-[var(--primary-color)] p-4 rounded-2xl">
                                    {data.bloodGroup}
                                  </span>
                                </div>
                              </Modal.Header>
                              <Modal.Body>
                                <div className="lg:flex justify-between items-center my-4">
                                  <div className="flex my-4 bg-[var(--bg-color)] justify-center items-center flex-col border py-2 px-6 rounded-xl">
                                    <h1 className="text-white">
                                      Total Donations
                                    </h1>
                                    <p className="text-red-500 font-bold">
                                      <HeartFill className="inline" />{" "}
                                      {data.totalDonation}
                                    </p>
                                  </div>
                                  <div className="flex my-4 bg-[var(--bg-color)] justify-center items-center flex-col border py-2 px-6 rounded-xl">
                                    <h1 className="text-white">Rest Period</h1>
                                    <p className="font-bold text-white">
                                      {data.lastDonation
                                        ? Math.floor(
                                            (new Date().getTime() -
                                              new Date(
                                                data.lastDonation,
                                              ).getTime()) /
                                              (1000 * 60 * 60 * 24),
                                          ) + " days ago"
                                        : "No donation"}
                                    </p>
                                  </div>
                                </div>

                                <div className="text-white">
                                  <h1 className="my-4 font-bold uppercase">
                                    <Clock className="inline w-4 mr-2" />
                                    Verified Health & Eligibility Checks
                                  </h1>
                                  <div className="grid lg:grid-cols-2 gap-5">
                                    <p className="bg-[var(--bg-color)] p-4 rounded-xl bg-green-950 text-green-100">
                                      <Users className="w-3 inline mr-2" />
                                      Weight:&nbsp;
                                      <b className="text-green-500">
                                        {data.weight} kg
                                      </b>{" "}
                                    </p>
                                    <p className="bg-[var(--bg-color)] p-4 rounded-xl bg-green-950 text-green-100">
                                      <ShieldCheck className="w-3 inline mr-2" />
                                      Member since:{" "}
                                      <b className="text-green-500">
                                        {new Date(
                                          data.createdAt,
                                        ).toLocaleDateString("en-IN", {
                                          month: "short",
                                          year: "numeric",
                                        })}
                                      </b>
                                    </p>
                                  </div>
                                </div>
                              </Modal.Body>
                              <Modal.Footer>
                                <Button
                                  className="w-full bg-[var(--primary-color)]"
                                  slot="close"
                                  onClick={() =>
                                    (window.location.href = `tel:${data.mobile}`)
                                  }
                                >
                                  <PhoneCall />
                                  Connect & Call Donor
                                </Button>
                              </Modal.Footer>
                            </Modal.Dialog>
                          </Modal.Container>
                        </Modal.Backdrop>
                      </Modal>
                      <Button
                        className="w-30 rounded-xl bg-[var(--primary-color)]"
                        onClick={() =>
                          (window.location.href = `tel:${data.mobile}`)
                        }
                      >
                        <Phone /> Call
                      </Button>
                    </div>
                  </div>
                );
              },
            )}

            {searchDonor.length > 3 && (
              <div className="flex justify-center my-6">
                <Button
                  className="bg-[var(--primary-color)] rounded-xl"
                  onPress={() => setShowAllDonors((prev) => !prev)}
                >
                  {showAllDonors ? "Show Less" : "View More Donors"}
                </Button>
              </div>
            )}
          </>
        }
      </section>

      {/* Emergency Response Section */}
      <div
        className="emergency relative md:p-8 p-4 my-10 bg-linear-to-r from-[var(--primary-color)] to-[var(--bg-box-color)] rounded-2xl w-[80%] mx-auto"
        data-aos="fade-up"
      >
        <div>
          <span className=" inline-block border p-2 py-1 rounded-full">
            24/7 Emergency Response
          </span>
          <h1 className="text-2xl my-4 md:text-5xl">Need Blood Urgently?</h1>
          <p className="md:w-[60%]">
            Every second matters during a medical emergency. Submit an emergency
            blood request to instantly connect with nearby compatible donors,
            hospitals, and blood banks.
          </p>
          {role == "Hospital" || role == "User" || role == "Bloodbank" ? (
            <>
              <BloodRequest className="my-8 bg-[var(--text-color)] text-[var(--primary-color)] px-8" />
            </>
          ) : (
            <>
              <Link to="/user-login" className="no-underline">
                <Button className="my-8 bg-[var(--text-color)] text-[var(--primary-color)] px-8">
                  <HeartHandshake />
                  Create Blood Request
                </Button>
              </Link>
            </>
          )}
        </div>
        <Ambulance
          size={250}
          className="text-gray-500 absolute ambulance hidden md:block md:right-20 md:bottom-5"
        />
      </div>

      {/* Why Chooose Section */}
      <div
        className="whyChoose my-10 py-10 flex justify-center items-center flex-col"
        data-aos="fade-up"
      >
        <p className="rounded-2xl border-[var(--primary-color)] border inline-block py-1 px-4 bg-red-950 text-[var(--primary-color)] font-bold">
          Why Choose Global Blood Donor Alliance?
        </p>
        <h1 className="text-2xl  md:text-5xl md:w-[60%] text-center my-8">
          Connecting Lives
          <span className="text-[var(--primary-color)]">Through Trust,</span>
          Speed, and Technology
        </h1>
        <p className="md:w-[60%] text-center">
          We make blood donation faster, safer, and more accessible by bringing
          donors, recipients, hospitals, and blood banks together on one
          reliable platform.
        </p>
        <div className=" md:mx-auto md:w-[80%] md:grid md:grid-cols-2 lg:grid-cols-3">
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <Droplets size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Verified Donor Network
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Every donor profile is verified to help ensure safe and
                trustworthy blood donations.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <Zap size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Fast Blood Search
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Find compatible blood donors quickly based on blood group and
                location.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <Siren size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Emergency Blood Requests
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Send urgent blood requests and instantly notify nearby eligible
                donors.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <Hospital size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Hospital & Blood Bank Integration
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Connect with registered hospitals and blood banks for better
                coordination during emergencies.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <MapPin size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Smart Location Matching
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Locate nearby donors to reduce response time when every minute
                matters.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <Lock size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Secure & Private
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Your personal information is protected with secure
                authentication and privacy measures.
              </Card.Description>
            </Card.Header>
          </Card>
        </div>
      </div>

      {/* How lt works */}
      <div
        className="how-it-works my-10 py-10 flex justify-center items-center flex-col"
        data-aos="fade-up"
      >
        <p className="rounded-2xl border-[var(--primary-color)] border inline-block py-1 px-4 bg-red-950 text-[var(--primary-color)] font-bold">
          How it works
        </p>
        <h1></h1>
        <h1 className="text-2xl md:text-5xl md:w-[60%] text-center m-8">
          A Simple Process to
          <span className="text-[var(--primary-color)] "> Save Lives</span>
        </h1>
        <p className="md:w-[60%] text-center mx-4">
          Whether you're donating blood or searching for a donor, our platform
          makes the process quick, secure, and hassle-free.
        </p>
        <div className="how-it-works-card relative md:mx-auto lg:w-[80%] md:grid md:grid-cols-4 after:content-[''] after:absolute after:h-[80%] md:after:h-[2px] md:after:w-[80%] after:w-[2px] after:bg-[var(--primary-color)] md:after:left-[10%] after:left-[50%] md:after:top-[30%] after:top-[10%] ">
          <Card className=" p-6 bg-[var(--bg-color)] md:bg-transparent m-10 md:m-6 flex justify-center items-center">
            <User
              size={150}
              className="bg-[var(--bg-box-color)] p-6 rounded-full text-[var(--primary-color)]"
            />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)] text-center">
                Register
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] text-center ">
                Create your free account with your blood group and location in
                under a minute.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-color)] md:bg-transparent m-10 md:m-6 flex justify-center items-center">
            <Verified
              size={150}
              className="bg-[var(--bg-box-color)] p-6 rounded-full text-[var(--primary-color)]"
            />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)] text-center">
                Verify Your Account
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] text-center ">
                Confirm your identity and health eligibility to earn your
                verified donor badge.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-color)] md:bg-transparent m-10 md:m-6 flex justify-center items-center">
            <Search
              size={150}
              className="bg-[var(--bg-box-color)] p-6 rounded-full text-[var(--primary-color)]"
            />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)] text-center">
                Search or Donate Blood
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] text-center ">
                Find available donors nearby or respond to requests when you are
                eligible to give.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-color)] md:bg-transparent m-10 md:m-6 flex justify-center items-center">
            <Heart
              size={150}
              className="bg-[var(--bg-box-color)] p-6 rounded-full text-[var(--primary-color)]"
            />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)] text-center">
                Save Lives
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] text-center ">
                Complete the donation and track the real impact your
                contribution has made.
              </Card.Description>
            </Card.Header>
          </Card>
        </div>
      </div>

      {/* Blood Compatibility */}
      <div
        className="compatibility my-10 py-10 flex justify-center items-center flex-col"
        data-aos="fade-up"
      >
        <p className="rounded-2xl border-[var(--primary-color)] border inline-block py-1 px-4 bg-red-950 text-[var(--primary-color)] font-bold">
          Blood Compatibility
        </p>
        <h1></h1>
        <h1 className="text-2xl md:text-5xl md:w-[60%] text-center m-8">
          Know Which Blood Types Can
          <span className="text-[var(--primary-color)] ">
            {" "}
            Donate and Receive
          </span>
        </h1>
        <p className="md:w-[60%] text-center mx-4">
          Understanding blood compatibility helps ensure safe and successful
          blood transfusions. Use the guide below to see which blood groups are
          compatible with each other.
        </p>
        <div className=" md:mx-auto lg:w-[80%] md:grid md:grid-cols-3 lg:grid-cols-4">
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 min-w-80 md:min-w-60  ">
            <span className=" bg-[#411e1f] w-15 h-15 text-2xl flex justify-center items-center rounded-full text-[var(--primary-color)]">
              A+
            </span>
            <Card.Header>
              <p className="my-1 text-gray-400">Donate To</p>
              <h2 className="my-1">A+, AB+</h2>
              <p className="my-1 text-gray-400">Receive from</p>
              <h2 className="my-1">A+, A-, O+, O-</h2>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 min-w-80 md:min-w-60  ">
            <span className=" bg-[#411e1f] w-15 h-15 text-2xl flex justify-center items-center rounded-full text-[var(--primary-color)]">
              A-
            </span>
            <Card.Header>
              <p className="my-1 text-gray-400">Donate To</p>
              <h2 className="my-1">A+, A-, AB+, AB-</h2>
              <p className="my-1 text-gray-400">Receive from</p>
              <h2 className="my-1">A-, O-</h2>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 min-w-80 md:min-w-60  ">
            <span className=" bg-[#411e1f] w-15 h-15 text-2xl flex justify-center items-center rounded-full text-[var(--primary-color)]">
              B+
            </span>
            <Card.Header>
              <p className="my-1 text-gray-400">Donate To</p>
              <h2 className="my-1">B+, AB+</h2>
              <p className="my-1 text-gray-400">Receive from</p>
              <h2 className="my-1">B+, B-, O+, O-</h2>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 min-w-80 md:min-w-60  ">
            <span className=" bg-[#411e1f] w-15 h-15 text-2xl flex justify-center items-center rounded-full text-[var(--primary-color)]">
              B-
            </span>
            <Card.Header>
              <p className="my-1 text-gray-400">Donate To</p>
              <h2 className="my-1">B+, B-, AB+, AB-</h2>
              <p className="my-1 text-gray-400">Receive from</p>
              <h2 className="my-1">B-, O-</h2>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 min-w-80 md:min-w-60  ">
            <span className=" bg-[#411e1f] w-15 h-15 text-2xl flex justify-center items-center rounded-full text-[var(--primary-color)]">
              AB+
            </span>
            <Card.Header>
              <p className="my-1 text-gray-400">Donate To</p>
              <h2 className="my-1">AB+</h2>
              <p className="my-1 text-gray-400">Receive from</p>
              <h2 className="my-1">All types</h2>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 min-w-80 md:min-w-60  ">
            <span className=" bg-[#411e1f] w-15 h-15 text-2xl flex justify-center items-center rounded-full text-[var(--primary-color)]">
              AB-
            </span>
            <Card.Header>
              <p className="my-1 text-gray-400">Donate To</p>
              <h2 className="my-1">AB+, AB-</h2>
              <p className="my-1 text-gray-400">Receive from</p>
              <h2 className="my-1">AB-, A-, B-, O-</h2>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 min-w-80 md:min-w-60  ">
            <span className=" bg-[#411e1f] w-15 h-15 text-2xl flex justify-center items-center rounded-full text-[var(--primary-color)]">
              O+
            </span>
            <Card.Header>
              <p className="my-1 text-gray-400">Donate To</p>
              <h2 className="my-1">O+, A+, B+, AB+</h2>
              <p className="my-1 text-gray-400">Receive from</p>
              <h2 className="my-1">O+, O-</h2>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 min-w-80 md:min-w-60  ">
            <span className=" bg-[#411e1f] w-15 h-15 text-2xl flex justify-center items-center rounded-full text-[var(--primary-color)]">
              O-
            </span>
            <Card.Header>
              <p className="my-1 text-gray-400">Donate To</p>
              <h2 className="my-1">All types</h2>
              <p className="my-1 text-gray-400">Receive from</p>
              <h2 className="my-1">O-</h2>
            </Card.Header>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Home;
