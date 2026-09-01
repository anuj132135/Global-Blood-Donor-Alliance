import React, { useEffect, useState } from "react";
import {  useNavigate } from "react-router-dom";
import {
  Button,
  Alert,
} from "@heroui/react";
import {
  ThunderboltFill,
  Key,
} from "@gravity-ui/icons";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import UserHeader from "./User/UserHeader";
import UserSidebar from "./User/UserSidebar";
import UserProfile from "./User/UserProfile";
import UserProfileCompletionCard from "./User/UserProfileCompletionCard";
import UserMedicalInformation from "./User/UserMedicalInformation"
import UserAddressDetails from "./User/UserAddressDetails";
import DonorAvailabilityAndPreferences from "./User/DonorAvailabilityAndPreferences";
import CurrentBloodRequest from "./User/CurrentBloodRequest";
import DonationHistory from "./User/DonationHistory";
import UserRequestHistory from "./User/UserRequestHistory";
import Footer from "../../Components/Footer";
import Header from "../../Components/Header";
import { setUser } from "../../Authentication/authSlice";
import { setLoader } from "../../Authentication/loaderSlice";
import api from "../../api/api";
import UserProfileInformation from "./User/UserProfileInformation";

function ManageProfile() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  useEffect(() => {
    const getProfile = async () => {
      try {
        const response = await api.get("/profile");
        dispatch(setUser(response.data.user));
      } catch (error) {
        dispatch(setUser(null));
        navigate("/user-login")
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
    formState: { errors },
  } = useForm();

 
  return (
    <>
      <Header />
      <main className="flex">
        {/* Side Bar */}
        <UserSidebar/>
        <div className="w-full">
          {/* Manage Profile */}
          <UserHeader/>
          {/* User Proflle */}
          <UserProfile/>
          <div className="flex flex-col lg:flex-row">
            <div>
              {/* Personal Information */}
              <UserProfileInformation/>
              {/* Medical Information */}
              <UserMedicalInformation/>
              {/* Address Details */}
              <UserAddressDetails/>
              {/* Donor Availability & Preference */}
              <DonorAvailabilityAndPreferences/>
              {/* Current Blood Request */}
              <CurrentBloodRequest/>
              {/* Donation History */}
              <DonationHistory/>
              {/* Request History */}
              <UserRequestHistory/>
              {/* Emergency Contact */}
              <section
                className="m-4 lg:m-8 p-4 bg-[var(--bg-box-color)] lg:w-[60rem] rounded-xl"
                data-aos="fade-up"
              >
                <div className="flex lg:items-center flex-col lg:flex-row">
                  <ThunderboltFill className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                  <div className="my-4 lg:my-0">
                    <h1 className="text-xl customFont my-0">
                      Emergency Contact
                    </h1>
                    <p className="my-0 text-gray-400">
                      Add someone who can be contacted during emergencies.
                    </p>
                  </div>
                </div>
                <form id="myForm">
                  <div className="lg:grid lg:grid-cols-3">
                    <div className="m-4">
                      <label
                        htmlFor="Contact-name"
                        className="inline-block my-1"
                      >
                        Contact Name{" "}
                      </label>
                      <input
                        type="text"
                        placeholder="Full Name"
                        id="Contact-name"
                        {...register("contactName", { required: true })}
                      />
                      {errors.contactName && (
                        <small className="text-red-400 my-1">
                          {errors.contactName.message}
                        </small>
                      )}
                    </div>
                    <div className="m-4">
                      <label
                        htmlFor="relationship"
                        className="inline-block my-1"
                      >
                        Relationship
                      </label>
                      <input
                        type="text"
                        placeholder="Relationship"
                        id="relationship"
                        {...register("relationship", { required: true })}
                      />
                      {errors.relationship && (
                        <small className="text-red-400 my-1">
                          {errors.relationship.message}
                        </small>
                      )}
                    </div>
                    <div className="m-4">
                      <label
                        htmlFor="relativeMobile"
                        className="inline-block my-1"
                      >
                        Nobile No.
                      </label>
                      <input
                        type="text"
                        placeholder="Mobile No."
                        id="relativeMobile"
                        {...register("relativeMobile", { required: true })}
                      />
                      {errors.relativeMobile && (
                        <small className="text-red-400 my-1">
                          {errors.relativeMobile.message}
                        </small>
                      )}
                    </div>
                  </div>
                </form>
              </section>
              {/* Setting & Privacy */}
              <section
                className="m-4 lg:m-8  p-4 bg-[var(--bg-box-color)] lg:w-[60rem] rounded-xl"
                data-aos="fade-up"
              >
                <div className="flex lg:items-center flex-col lg:flex-row">
                  <Key className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                  <div className="my-4 lg:my-0">
                    <h1 className="text-xl customFont my-0">
                      Account & Security
                    </h1>
                    <p className="my-0 text-gray-400">
                      Protect your account with advanced security options.
                    </p>
                  </div>
                </div>
                <form  id="myForm">
                  <div className="lg:grid lg:grid-cols-2 gap-5">
                    <div className="mt-4">
                      <label htmlFor="password">
                        Password <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="password"
                        placeholder="Enter your password"
                        id="password"
                        {...register("password", { required: true })}
                      />
                      {errors.password && (
                        <small className="text-red-400 my-1">
                          This field is required
                        </small>
                      )}
                    </div>
                    <div className="mt-4">
                      <label htmlFor="Cpassword">
                        Confirm Password <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="password"
                        placeholder="Enter your confirm password"
                        id="Cpassword"
                        {...register("Cpassword", { required: true })}
                      />
                      {errors.Cpassword && (
                        <small className="text-red-400 my-1">
                          This field is required
                        </small>
                      )}
                    </div>
                  </div>
                </form>
                <Alert status="danger" className="bg-red-950 my-8">
                  <Alert.Indicator className="text-red-400" />
                  <Alert.Content>
                    <Alert.Title className="text-red-400">
                      Delete Account
                    </Alert.Title>
                    <Alert.Description className="text-gray-400">
                      Permanently remove your donor profile, medical history
                      logs, and availability status from Global Blood Donor
                      Alliance.
                    </Alert.Description>
                    <Button
                      className="mt-2 sm:hidden"
                      size="sm"
                      variant="danger"
                    >
                      Delete Account
                    </Button>
                  </Alert.Content>
                  <Button
                    className="hidden sm:block"
                    size="sm"
                    variant="danger"
                  >
                    Delete Account
                  </Button>
                </Alert>
              </section>
            </div>
            {/* Profile Complitions */}
            <UserProfileCompletionCard/>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default ManageProfile;
