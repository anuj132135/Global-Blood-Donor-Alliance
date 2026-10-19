import { LocationArrow } from "@gravity-ui/icons";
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

function UserAddressDetails() {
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
        state: user?.state,
        city: user?.city,
        pincode: user?.pincode,
        address: user?.address,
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
          {/* User Address details */}
          <section
            className="m-4 lg:m-8 p-4 bg-[var(--bg-box-color)] rounded-xl"
            data-aos="fade-up"
          >
            <div className="flex lg:items-center justify-between flex-col lg:flex-row">
              <div className="flex items-center">
                <LocationArrow className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div className="my-4 lg:my-0">
                  <h1 className="text-xl customFont my-0">Address Details</h1>
                  <p className="my-0 text-gray-400">
                    Help recipients and healthcare providers find you when
                    needed.
                  </p>
                </div>
              </div>
              <input
                type="submit"
                onClick={handleSubmit(onSubmit)}
                className=" p-2 cursor-pointer bg-[var(--primary-color)] my-4 mx-2 rounded-md"
                form="address"
                value={"Save Changes"}
              />
            </div>
            <form id="address">
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="state">
                    State{" "}
                    <span className="text-gray-400 inline-block my-1"></span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your State"
                    id="state"
                    {...register("state")}
                  />
                  {errors.state && (
                    <small className="text-red-400 my-1">
                      {errors.state.message}
                    </small>
                  )}
                </div>
                <div className="m-4">
                  <label htmlFor="city">
                    City{" "}
                    <span className="text-gray-400 inline-block my-1"></span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your City"
                    id="city"
                    {...register("city")}
                  />
                  {errors.city && (
                    <small className="text-red-400 my-1">
                      {errors.city.message}
                    </small>
                  )}
                </div>
              </div>
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="pincode">
                    Pincode{" "}
                    <span className="text-gray-400 inline-block my-1"></span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your Pincode"
                    id="pincode"
                    {...register("pincode")}
                  />
                  {errors.pincode && (
                    <small className="text-red-400 my-1">
                      {errors.pincode.message}
                    </small>
                  )}
                </div>
              </div>
              <div className="lg:grid lg:grid-cols-1">
                <div className="m-4">
                  <label htmlFor="address">
                    Address{" "}
                    <span className="text-gray-400 inline-block my-1"></span>
                  </label>
                  <textarea
                    id="address"
                    placeholder="Enter your Address..."
                    {...register("address")}
                    className="text-red-400 my-1"
                  ></textarea>
                  {errors.address && <small>{errors.address.message}</small>}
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

export default UserAddressDetails;
