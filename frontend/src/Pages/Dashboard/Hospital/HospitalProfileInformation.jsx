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
import { setHospital } from "../../../Authentication/hospitalAuthSlice";
import hospitalApi from "../../../api/hosptialApi";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";

function HospitalProfileInformation() {
  const hospital = useSelector((state) => state.hospital.value);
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
  }, [navigate]);

  useEffect(() => {
    if (hospital) {
      reset({
        hospitalName: hospital?.hospitalName,
        hospitalType: hospital?.hospitalType,
        regNumber: hospital?.regNumber,
        hospitalEmail: hospital?.hospitalEmail,
        hospitalPhoneNo: hospital?.hospitalPhoneNo,
        hospitalEmergencyPhoneNo: hospital?.hospitalEmergencyPhoneNo,
      });
    }
  }, [hospital, reset]);

  const onSubmit = async (data) => {
    try {
      const response = await hospitalApi.put(`/hospital-profile/update/${hospital._id}`, data);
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
          {/* Hospital Proflle */}
          <Profile />
          {/* Hospital profile information */}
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
                    Hospital Information
                  </h1>
                  <p className="my-0 text-gray-400">
                    Update your hospital account details.
                  </p>
                </div>
              </div>
              <input
                type="submit"
                onClick={handleSubmit(onSubmit)}
                className=" p-2 cursor-pointer bg-[var(--primary-color)] lg-w-auto my-4 mx-2 rounded-md"
                form="hospitalInformation"
                value={"Save Changes"}
              />
            </div>
            <form id="hospitalInformation">
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="hospitalName">
                    Hospital Name
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="text"
                    id="hospitalName"
                    {...register("hospitalName", { required: true })}
                  />
                  {errors.hospitalName && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
                <div className="m-4">
                  <label htmlFor="hospitalType">
                    Hospital type
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <select
                    id="hospitalType"
                    {...register("hospitalType", { required: true })}
                  >
                    <option value="government">Government</option>
                    <option value="private">Private</option>
                    <option value="trust">Trust</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.hospitalType && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
              </div>
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="regNumber">
                    Hospital Reg. No.
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="text"
                    id="regNumber"
                    {...register("regNumber", { required: true })}
                  />
                  {errors.regNumber && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
                <div className="m-4">
                  <label htmlFor="hospitalEmail">
                    Hospital Email
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="email"
                    id="hospitalEmail"
                    {...register("hospitalEmail", { required: true })}
                  />
                  {errors.hospitalEmail && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
              </div>
              <div className="lg:grid lg:grid-cols-2">
                <div className="m-4">
                  <label htmlFor="hospitalPhoneNo">
                    Hospital Mobile No.
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="text"
                    id="hospitalPhoneNo"
                    {...register("hospitalPhoneNo", { required: true })}
                  />
                  {errors.hospitalPhoneNo && (
                    <small className="text-red-500 mx-4">
                      This field is required
                    </small>
                  )}
                </div>
                <div className="m-4">
                  <label htmlFor="hospitalEmergencyPhoneNo">
                    Hospital Emergency Mobile No.
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="text"
                    id="hospitalEmergencyPhoneNo"
                    {...register("hospitalEmergencyPhoneNo", {
                      required: true,
                    })}
                  />
                  {errors.hospitalEmergencyPhoneNo && (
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

export default HospitalProfileInformation;
