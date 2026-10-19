import { Envelope, Handset, ThunderboltFill } from "@gravity-ui/icons";
import { Switch } from "@heroui/react";
import { Smartphone } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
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
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";

function DonorAvailabilityAndPreferences() {
  const user = useSelector((state) => state.user.value);
    const loader = useSelector((state) => state.loader.value);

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
    control,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      availableForDonation: user?.availableForDonation ?? false,
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        donationRadius: user?.donationRadius,
        availableForDonation: user?.availableForDonation ?? false,
      });
    }
  }, [user, reset]);

  const onSubmit = async (data) => {
    try {
      const response = await api.put(`/profile/update/${user._id}`, data);
      alert(response.data.message);
    } catch (error) {
      alert("Update failed:", error);
    }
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
          {/* Donor Availablity and preference */}
          <section
            className="m-4 lg:m-8 p-4 bg-[var(--bg-box-color)] rounded-xl"
            data-aos="fade-up"
          >
            <div className="flex lg:items-center justify-between flex-col lg:flex-row">
              <div className="flex items-center">
                <ThunderboltFill className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div className="my-4 lg:my-0">
                  <h1 className="text-xl customFont my-0">
                    Donor Availability & Preferences
                  </h1>
                  <p className="my-0 text-gray-400">
                    Control your donation availability and preferences.
                  </p>
                </div>
              </div>
              <input
                type="submit"
                onClick={handleSubmit(onSubmit)}
                className=" p-2 cursor-pointer bg-[var(--primary-color)] my-4 mx-2 rounded-md"
                form="availability"
                value={"Save Changes"}
              />
            </div>
            <form id="availability">
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4 bg-[var(--bg-color)] p-4 rounded-xl flex items-center">
                  <div>
                    <h1 className="customFont text-md">
                      Available for Emergency Donation
                    </h1>
                    <p className="text-gray-500 text-sm/4 my-2">
                      When enabled, your profile appears in real-time dispatch
                      searches for nearby trauma hospitals.
                    </p>
                  </div>
                  <Controller
                    name="availableForDonation"
                    control={control}
                    render={({ field }) => (
                      <Switch
                        size="md"
                        className="mx-4"
                        isSelected={field.value}
                        onChange={field.onChange}
                        onClick={handleSubmit(onSubmit)}
                      >
                        <Switch.Content>
                          <Switch.Control>
                            <Switch.Thumb />
                          </Switch.Control>
                        </Switch.Content>
                      </Switch>
                    )}
                  />
                </div>
                <div className="m-4  bg-[var(--bg-color)] p-4 rounded-xl">
                  <label htmlFor="radius">
                    Preferred Donation Radius
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <select id="radius" {...register("donationRadius")}>
                    <option value="5km">Within 5 Km</option>
                    <option value="10km">Within 10 Km</option>
                    <option value="20km">Within 20 Km</option>
                    <option value="50km">Within 50 Km</option>
                    <option value="anywhere">Within Anywhere</option>
                  </select>
                </div>
              </div>
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default DonorAvailabilityAndPreferences;
