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

function HospitalAdminInfo() {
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
        adminName: hospital?.adminName,
        adminEmail: hospital?.adminEmail,
        adminPhone: hospital?.adminPhone,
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
                    Admin Information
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
                  <label htmlFor="adminName">
                    Admin Name
                    <span className="text-red-500 inline-block my-1">*</span>
                  </label>
                  <input
                    type="text"
                    id="adminName"
                    {...register("adminName", { required: true })}
                  />
                  {errors.adminName && (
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
                    {...register("adminEmail", { required: true })}
                  />
                  {errors.adminEmail && (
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
                    {...register("adminPhone", { required: true })}
                  />
                  {errors.adminPhone && (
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

export default HospitalAdminInfo;
