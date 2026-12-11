import { LocationArrow } from "@gravity-ui/icons";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../../../api/api";
import { setLoader } from "../../../Authentication/loaderSlice";
import Header from "../../../Components/Header";
import Sidebar from "../Sidebar";
import ManageProfileHeader from "../ManageProfileHeader";
import bloodbankApi from "../../../api/bloodbankApi";
import Profile from "../Profile";
import Footer from "../../../Components/Footer";
import { setBloodbank } from "../../../Authentication/bloodbankAuthSlice";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";


function BloodbankAddressDetails() {
   const bloodbank = useSelector((state) => state.bloodbank.value);
    const loader = useSelector((state) => state.loader.value);

  const dispatch = useDispatch();

  const navigate = useNavigate();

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

    getBloodbankProfile();
  }, [navigate]);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    if (bloodbank) {
      reset({
        country: bloodbank?.country,
        state: bloodbank?.state,
        city: bloodbank?.city,
        pincode: bloodbank?.pincode,
        completeAddress: bloodbank?.completeAddress,
      });
    }
  }, [bloodbank, reset]);

  const onSubmit = async (data) => {
    try {
      const response = await bloodbankApi.put(`/bloodbank-profile/update/${bloodbank._id}`, data);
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
                form="bloodbankAddress"
                value={"Save Changes"}
              />
            </div>
            <form id="bloodbankAddress">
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
                    {...register("completeAddress")}
                    className="text-red-400 my-1"
                  ></textarea>
                  {errors.completeAddress && <small>{errors.address.message}</small>}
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

export default BloodbankAddressDetails