import { Person } from "@gravity-ui/icons";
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

function UserProfileInformation() {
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
        fullname: user?.fullname,
        email: user?.email,
        mobile: user?.mobile,
        dob: user?.dateOfBirth ? user.dateOfBirth.split("T")[0] : "",
        gender: user?.gender,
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
          {/* User profile information */}
          <section
            id="personal-info"
            className="m-4 lg:m-8 p-4 bg-[var(--bg-box-color)] rounded-xl"
            data-aos="fade-up"
          >
            <div className="flex lg:items-center justify-between flex-col lg:flex-row">
              <div className="flex items-center">
                <Person className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div>
                  <h1 className="text-xl customFont my-0">
                    Personal Information
                  </h1>
                  <p className="my-0 text-gray-400">
                    Update your basic account details.
                  </p>
                </div>
              </div>
              <input
                type="submit"
                onClick={handleSubmit(onSubmit)}
                className=" p-2 cursor-pointer bg-[var(--primary-color)] lg-w-auto my-4 mx-2 rounded-md"
                form="profileInformation"
                value={"Save Changes"}
              />
            </div>
            <form id="profileInformation">
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="fullname">
                    Full Name
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="text"
                    id="zx"
                    {...register("fullname", { required: true })}
                  />
                  {errors.fullName && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
                <div className="m-4">
                  <label htmlFor="email">
                    Email{" "}
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register("email", { required: true })}
                  />
                  {errors.email && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
              </div>
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="mobile">
                    Mobile No.
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="text"
                    id="mobile"
                    {...register("mobile", { required: true })}
                  />
                  {errors.mobile && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
                <div className="m-4">
                  <label htmlFor="dob">
                    Date of Birth
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="date"
                    id="dob"
                    {...register("dob", { required: true })}
                  />
                  {errors.dob && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
              </div>
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="gender">
                    Gender{" "}
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <select
                    id="gender"
                    {...register("gender", { required: true })}
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.gender && (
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

export default UserProfileInformation;
