import { Switch } from "@heroui/react";
import { Stethoscope } from "lucide-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../../../api/api";
import { setUser } from "../../../Authentication/authSlice";
import { setLoader } from "../../../Authentication/loaderSlice";
import Header from "../../../Components/Header";
import Sidebar from "../Sidebar";
import ManageProfileHeader from "../ManageProfileHeader";
import Profile from "../Profile";
import Footer from "../../../Components/Footer";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";

function UserMedicalInformation() {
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
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    if (user) {
      reset({
        weight: user?.weight,
        lastDonation: user?.lastDonation ? user.lastDonation.split("T")[0] : "",
        bloodGroup: user?.bloodGroup,
      });
    }
  }, [user, reset]);

  const onSubmit = async (data) => {
    try {
      const response = await api.put(`/profile/update/${user._id}`, data);
      alert(response.data.message);
    } catch (error) {
      console.error("Update failed:", error);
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
          {/* User medical information */}
          <section
            id="medical-info"
            className="m-4 lg:m-8 p-4 bg-[var(--bg-box-color)] rounded-xl"
            data-aos="fade-up"
          >
            <div className="flex lg:items-center justify-between flex-col lg:flex-row">
              <div className="flex items-center">
                <Stethoscope className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div className="my-4 lg:my-0">
                  <h1 className="text-xl customFont my-0">
                    Medical Information
                  </h1>
                  <p className="my-0 text-gray-400">
                    Maintain accurate medical details for safe blood donation.
                  </p>
                </div>
              </div>
              <input
                type="submit"
                onClick={handleSubmit(onSubmit)}
                className=" p-2 cursor-pointer bg-[var(--primary-color)] my-4 mx-2 rounded-md"
                form="medicalInfo"
                value={"Save Changes"}
              />
            </div>
            <form id="medicalInfo">
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="last-donation">
                    Last Blood Donation Date
                  </label>
                  <input
                    type="date"
                    placeholder="Enter your Full name"
                    id="last-donation"
                    {...register("lastDonation")}
                  />
                </div>
                <div className="m-4">
                  <label htmlFor="weight">
                    Weight (Kg)
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="number"
                    id="weight"
                    {...register("weight", {
                      required: "This field is required",
                      min: {
                        value: 45,
                        message: "Weight must be at least 45Kg",
                      },
                    })}
                  />
                  {errors.weight && (
                    <small className="text-red-400 my-1">
                      {errors.weight.message}
                    </small>
                  )}
                </div>
              </div>
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="blood-grp">
                    Blood Group
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <select
                    id="blood-grp"
                    {...register("bloodGroup", { required: true })}
                  >
                    <option value="">Select</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                  {errors.bloodGroup && (
                    <small className="text-red-400 my-1">
                      This field is required
                    </small>
                  )}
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

export default UserMedicalInformation;
