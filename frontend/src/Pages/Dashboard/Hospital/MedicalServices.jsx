import React, { useEffect } from "react";
import Header from "../../../Components/Header";
import Sidebar from "../Sidebar";
import Footer from "../../../Components/Footer";
import ManageProfileHeader from "../ManageProfileHeader";
import Profile from "../Profile";
import { Person } from "@gravity-ui/icons";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLoader } from "../../../Authentication/loaderSlice";
import { setHospital } from "../../../Authentication/hospitalAuthSlice";
import hospitalApi from "../../../api/hosptialApi";
import { BriefcaseMedical } from "lucide-react";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";

function MedicalServices() {
  const hospital = useSelector((state) => state.hospital.value);
  const loader = useSelector((state) => state.loader.value);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      Emergency: false,
      BloodTransfusion: false,
      BloodBank: false,
      ICU: false,
      Ambulance: false,
      Laboratory: false,
      Surgery: false,
    },
  });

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
    if (hospital?.services) {
      setValue("Emergency", hospital.services.includes("24/7 Emergency"));
      setValue(
        "BloodTransfusion",
        hospital.services.includes("Blood Transfusion"),
      );
      setValue("BloodBank", hospital.services.includes("Blood Bank"));
      setValue("ICU", hospital.services.includes("ICU"));
      setValue("Ambulance", hospital.services.includes("Ambulance"));
      setValue("Laboratory", hospital.services.includes("Laboratory"));
      setValue("Surgery", hospital.services.includes("Surgery"));
    }
  }, [hospital, setValue]);

  const onSubmit = async (data) => {
    const services = [];

    if (data.Emergency) {
      services.push("24/7 Emergency");
    }

    if (data.BloodTransfusion) {
      services.push("Blood Transfusion");
    }

    if (data.BloodBank) {
      services.push("Blood Bank");
    }

    if (data.ICU) {
      services.push("ICU");
    }

    if (data.Ambulance) {
      services.push("Ambulance");
    }

    if (data.Laboratory) {
      services.push("Laboratory");
    }

    if (data.Surgery) {
      services.push("Surgery");
    }
    try {
      const response = await hospitalApi.put(
        `/hospital-profile/update/${hospital._id}`,
        { services },
      );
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
                <BriefcaseMedical className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div>
                  <h1 className="text-xl customFont my-0">
                    Medical Services
                  </h1>
                  <p className="my-0 text-gray-400">
                    View available medical services and healthcare facilities.
                  </p>
                </div>
              </div>
              <input
                type="submit"
                className="p-2 cursor-pointer bg-[var(--primary-color)] lg-w-auto my-4 mx-2 rounded-md"
                form="medicalServices"
                value="Save Changes"
              />
            </div>
            <form id="medicalServices" onSubmit={handleSubmit(onSubmit)}>
              <div className="lg:grid gap-5 lg:grid-cols-2">
                <div className="my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="checkbox"
                    id="Emergency"
                    {...register("Emergency")}
                  />

                  <label htmlFor="Emergency" className="ml-2">
                    24/7 Emergency
                  </label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="checkbox"
                    id="BloodTransfusion"
                    {...register("BloodTransfusion")}
                  />
                  <label htmlFor="BloodTransfusion">Blood Transfusion</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="Checkbox"
                    id="BloodBank"
                    {...register("BloodBank")}
                  />
                  <label htmlFor="BloodBank">Blood Bank</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input type="Checkbox" id="ICU" {...register("ICU")} />
                  <label htmlFor="ICU">ICU</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="Checkbox"
                    id="Ambulance"
                    {...register("Ambulance")}
                  />
                  <label htmlFor="Ambulance">Ambulance</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="Checkbox"
                    id="Laboratory"
                    {...register("Laboratory")}
                  />
                  <label htmlFor="Laboratory">Laboratory</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="Checkbox"
                    id="Surgery"
                    {...register("Surgery")}
                  />
                  <label htmlFor="Surgery">Surgery</label>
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

export default MedicalServices;
