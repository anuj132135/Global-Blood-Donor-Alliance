import { CircleFill } from "@gravity-ui/icons";
import { Avatar, Badge, Chip, Switch } from "@heroui/react";
import {
  Calendar,
  Camera,
  HeartHandshake,
  ShieldAlert,
  ShieldCheck,
  Siren,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../../Authentication/authSlice";
import api from "../../api/api";
import { Controller, useForm } from "react-hook-form";

function Profile() {
  const user = useSelector((state) => state.user.value);
  const hospital = useSelector((state) => state.hospital.value);
  const bloodbank = useSelector((state) => state.bloodbank.value);
  const [bloodRequests, setBloodRequests] = useState([]);
  const dispatch = useDispatch();
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      donorActive: user?.donorActive ?? false,
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        donorActive: user?.donorActive ?? false,
      });
    }
  }, [user, reset]);

  const onSubmit = async (data) => {
    try {
      const response = await api.put(`/profile/update/${user._id}`, data);
      dispatch(setUser(response.data.user));
      alert(response.data.message);
    } catch (error) {
      alert("Update failed:", error);
    }
  };

  useEffect(() => {
    const getBloodRequests = async () => {
      try {
        const response = await api.get("/all-blood-request");
        setBloodRequests(response.data.data);
      } catch (error) {
        console.error(
          "Error fetching blood requests:",
          error.response?.data?.message || error.message,
        );
      }
    };

    getBloodRequests();
  }, []);

  return (
    <section className="m-4 lg:m-0 lg:w-[90rem] rounded-xl" data-aos="fade-up">
      <div className="lg:m-8 p-4 bg-[var(--bg-box-color)]  grid lg:grid-cols-2 rounded-xl">
        <div className="flex flex-col justify-center items-center lg:items-stretch lg:justify-start lg:flex-row">
          <Badge.Anchor key="lg">
            <Avatar className="w-[10rem] h-[10rem] border-2">
              <Avatar.Image src="" />
              <Avatar.Fallback className="text-5xl bg-green-950 text-white">
                {user?.fullname?.charAt(0) ||
                  hospital?.hospitalName?.charAt(0) ||
                  bloodbank?.bloodBankName?.charAt(0)}
              </Avatar.Fallback>
            </Avatar>
            <Badge className="w-10 h-10 bg-[var(--primary-color)]">
              <Camera className="text-white" />
            </Badge>
          </Badge.Anchor>
          <div className="mx-6 flex flex-col">
            <h1 className="text-4xl customFont my-4 mb-0 text-center lg:text-left">
              {user?.fullname ||
                hospital?.hospitalName ||
                bloodbank?.bloodBankName}
            </h1>

            <div className="flex items-center justify-center">
              {user && (
                <Chip className="bg-red-950 text-white mx-auto lg:mx-0 my-2">
                  <CircleFill className="text-red-500 w-2 m-1" />
                  Blood Group
                  <b className="text-red-300">&nbsp; {user?.bloodGroup}</b>
                </Chip>
              )}
              {user?.donorId && (
                <Controller
                  name="donorActive"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      className="mx-4"
                      isSelected={field.value}
                      onChange={field.onChange}
                      onClick={handleSubmit(onSubmit)}
                    >
                      <Switch.Content>
                        <Chip className="bg-blue-950 text-white mx-auto lg:mx-0 my-2 w-30">
                          <CircleFill className="text-blue-500 w-2 m-1" />
                          {field.value ? "Active Donor" : "Active Patient"}
                        </Chip>
                      </Switch.Content>
                    </Switch>
                  )}
                />
              )}
            </div>

            {user?.donorId != null ? (
              <>
                {user?.isVarified === false ? (
                  <Chip className="bg-yellow-950 text-yellow-300 m-auto lg:m-0 my-3">
                    <ShieldAlert /> Pending Verification
                  </Chip>
                ) : (
                  <Chip className="bg-green-950 text-green-300 m-auto lg:m-0 my-3">
                    <ShieldCheck /> Verified Donor
                  </Chip>
                )}

                <small className="text-gray-400 text-center lg:text-left my-2">
                  Donor ID: <span className="text-white">{user?.donorId}</span>
                </small>
              </>
            ) : hospital != null ? (
              <>
                {hospital?.isVarified === false ? (
                  <Chip className="bg-yellow-950 text-yellow-300 m-auto lg:m-0 my-3">
                    <ShieldAlert /> Pending Verification
                  </Chip>
                ) : (
                  <Chip className="bg-green-950 text-green-300 m-auto lg:m-0 my-3">
                    <ShieldCheck /> Verified Hospital
                  </Chip>
                )}

                <small className="text-gray-400 text-center lg:text-left my-2">
                  Hospital ID:{" "}
                  <span className="text-white">{hospital?.regNumber}</span>
                </small>
              </>
            ) : bloodbank != null ? (
              <>
                {bloodbank?.isVarified === false ? (
                  <Chip className="bg-yellow-950 text-yellow-300 m-auto lg:m-0 my-3">
                    <ShieldAlert /> Pending Verification
                  </Chip>
                ) : (
                  <Chip className="bg-green-950 text-green-300 m-auto lg:m-0 my-3">
                    <ShieldCheck /> Verified Blood Bank
                  </Chip>
                )}

                <small className="text-gray-400 text-center lg:text-left my-2">
                  Blood Bank ID:{" "}
                  <span className="text-white">{bloodbank?.registrationNumber}</span>
                </small>
              </>
            ) : null}
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 my-4 lg:my-0">
          <div className="hover:outline hover:outline-red-500  flex flex-col justify-around items-center p-4 h-full w-35 rounded-xl bg-[var(--bg-color)]">
            <HeartHandshake className="text-red-500 bg-red-950 w-10 h-10 p-2 rounded-xl" />
            <h1 className="customFont text-3xl">
              {bloodRequests.filter((data) => data.status === "active").length}
            </h1>
            <small className="uppercase text-[12px] text-center text-gray-400 font-bold">
              Active Blood Requests
            </small>
          </div>
          <div className="hover:outline hover:outline-green-500  flex flex-col justify-around items-center p-4 h-full w-35 rounded-xl bg-[var(--bg-color)]">
            <Siren className="text-green-500 bg-green-950 w-10 h-10 p-2 rounded-xl" />
            <h1 className="customFont text-3xl">
              {
                bloodRequests.filter((data) => data.urgency === "Emergency")
                  .length
              }
            </h1>
            <small className="uppercase text-[12px] text-center text-gray-400 font-bold">
              Last Donation
            </small>
          </div>
          <div className="hover:outline hover:outline-blue-500  flex flex-col justify-around items-center p-4 h-full w-35 rounded-xl bg-[var(--bg-color)]">
            <Calendar className="text-blue-500 bg-blue-950 w-10 h-10 p-2 rounded-xl" />
            <h1 className="customFont text-sm">
              {new Date(user?.createdAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </h1>
            <small className="uppercase text-[12px] text-center text-gray-400 font-bold">
              Member Since
            </small>
          </div>
          <div className="hover:outline hover:outline-yellow-500  flex flex-col justify-around items-center p-4 h-full w-35 rounded-xl bg-[var(--bg-color)]">
            <ShieldCheck className="text-yellow-500 bg-yellow-950 w-10 h-10 p-2 rounded-xl" />
            <h1 className="customFont text-3xl"></h1>
            <small className="uppercase text-[12px] text-center text-gray-400 font-bold">
              Total Donation
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;
