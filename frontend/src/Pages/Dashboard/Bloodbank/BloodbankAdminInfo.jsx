import React, { useEffect } from "react";
import Header from "../../../Components/Header";
import Sidebar from "../Sidebar";
import Footer from "../../../Components/Footer";
import ManageProfileHeader from "../ManageProfileHeader";
import Profile from "../Profile";
import { Person } from "@gravity-ui/icons";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLoader } from "../../../Authentication/loaderSlice";
import { setBloodbank } from "../../../Authentication/bloodbankAuthSlice";
import bloodbankApi from "../../../api/bloodbankApi";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";

function BloodbankAdminInfo() {
  const bloodbank = useSelector((state) => state.bloodbank.value);
    const loader = useSelector((state) => state.loader.value);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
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

    getBloodbankProfile();
  }, [navigate]);

  useEffect(() => {
    if (bloodbank) {
      reset({
        authorizedPersonName: bloodbank?.authorizedPersonName,
        authorizedPersonEmail: bloodbank?.authorizedPersonEmail,
        authorizedPersonPhone: bloodbank?.authorizedPersonPhone,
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
          {/* Blood Bank Proflle */}
          <Profile />
          {/* Blood Bank profile information */}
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
                    Admin Information
                  </h1>
                  <p className="my-0 text-gray-400">
                    Update your blood bank account details.
                  </p>
                </div>
              </div>
              <input
                type="submit"
                onClick={handleSubmit(onSubmit)}
                className=" p-2 cursor-pointer bg-[var(--primary-color)] lg-w-auto my-4 mx-2 rounded-md"
                form="bloodbankInformation"
                value={"Save Changes"}
              />
            </div>
            <form id="bloodbankInformation">
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="adminName">
                    Admin Name
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="text"
                    id="adminName"
                    {...register("authorizedPersonName", { required: true })}
                  />
                  {errors.authorizedPersonName && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
                <div className="m-4">
                  <label htmlFor="adminEmail">
                    Admin Email
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="email"
                    id="adminEmail"
                    {...register("authorizedPersonEmail", { required: true })}
                  />
                  {errors.authorizedPersonEmail && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
              </div>
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="adminPhone">
                    Admin Mobile No.
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="text"
                    id="adminPhone"
                    {...register("authorizedPersonPhone", { required: true })}
                  />
                  {errors.authorizedPersonPhone && (
                    <small className="text-red-500 mx-4">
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

export default BloodbankAdminInfo;
