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
import { setBloodbank } from "../../../Authentication/bloodbankAuthSlice";
import { BriefcaseMedical } from "lucide-react";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";
import bloodbankApi from "../../../api/bloodbankApi";

function BloodbankServices() {
  const bloodbank = useSelector((state) => state.bloodbank.value);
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
    const getbloodbankProfile = async () => {
      try {
        const response = await bloodbankApi.get("/bloodbank-profile");
        dispatch(setBloodbank(response.data.bloodbank));
      } catch (error) {
        dispatch(setBloodbank(null));
      } finally {
        dispatch(setLoader(false));
      }
    };

    getbloodbankProfile();
  }, [navigate]);

  useEffect(() => {
    if (bloodbank?.services) {
      setValue("BloodCollection", bloodbank.services.includes("Blood Collection"));
      setValue("BloodStorage",bloodbank.services.includes("Blood Storage"));
      setValue("BloodTesting", bloodbank.services.includes("Blood Testing"));
      setValue("BloodComponentSeparation", bloodbank.services.includes("Blood Component Separation"));
      setValue("BloodTransfusion", bloodbank.services.includes("Blood Transfusion"));
      setValue("EmergencyBloodSupply", bloodbank.services.includes("Emergency Blood Supply"));
      setValue("PlasmaCollection", bloodbank.services.includes("Plasma Collection"));
      setValue("PlateletCollection", bloodbank.services.includes("Platelet Collection"));
      setValue("MobileBloodDonationCamp", bloodbank.services.includes("Mobile Blood Donation Camp"));
    }
  }, [bloodbank, setValue]);

  const onSubmit = async (data) => {
    const services = [];

    if (data.BloodCollection) {
      services.push("Blood Collection");
    }
    if (data.BloodStorage) {
      services.push("Blood Storage");
    }
    if (data.BloodTesting) {
      services.push("Blood Testing");
    }

    if (data.BloodComponentSeparation) {
      services.push("Blood Component Separation");
    }

    if (data.BloodTransfusion) {
      services.push("Blood Transfusion");
    }

    if (data.EmergencyBloodSupply) {
      services.push("Emergency Blood Supply");
    }

    if (data.PlasmaCollection) {
      services.push("Plasma Collection");
    }

    if (data.PlateletCollection) {
      services.push("Platelet Collection");
    }

    if (data.MobileBloodDonationCamp) {
      services.push("Mobile Blood Donation Camp");
    }
    try {
      const response = await bloodbankApi.put(
        `/bloodbank-profile/update/${bloodbank._id}`,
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
                <BriefcaseMedical className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div>
                  <h1 className="text-xl customFont my-0">
                    Blood Bank Services
                  </h1>
                  <p className="my-0 text-gray-400">
                    View available blood bank services and healthcare facilities.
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
                    id="BloodCollection"
                    {...register("BloodCollection")}
                  />

                  <label htmlFor="BloodCollection" className="ml-2">
                    Blood Collection
                  </label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="checkbox"
                    id="BloodStorage"
                    {...register("BloodStorage")}
                  />
                  <label htmlFor="BloodStorage">Blood Storage</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="Checkbox"
                    id="BloodTesting"
                    {...register("BloodTesting")}
                  />
                  <label htmlFor="BloodTesting">Blood Testing</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input type="Checkbox" id="BloodComponentSeparation" {...register("BloodComponentSeparation")} />
                  <label htmlFor="BloodComponentSeparation">Blood Component Separation</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="Checkbox"
                    id="BloodTransfusion"
                    {...register("BloodTransfusion")}
                  />
                  <label htmlFor="BloodTransfusion">Blood Transfusion</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="Checkbox"
                    id="EmergencyBloodSupply"
                    {...register("EmergencyBloodSupply")}
                  />
                  <label htmlFor="EmergencyBloodSupply">Emergency Blood Supply</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="Checkbox"
                    id="PlasmaCollection"
                    {...register("PlasmaCollection")}
                  />
                  <label htmlFor="PlasmaCollection">Plasma Collection</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="Checkbox"
                    id="PlateletCollection"
                    {...register("PlateletCollection")}
                  />
                  <label htmlFor="PlateletCollection">Platelet Collection</label>
                </div>
                <div className=" my-4 lg:my-0 flex items-center bg-[var(--bg-color)] p-2 rounded-xl">
                  <input
                    type="Checkbox"
                    id="MobileBloodDonationCamp"
                    {...register("MobileBloodDonationCamp")}
                  />
                  <label htmlFor="MobileBloodDonationCamp">Mobile Blood Donation Camp</label>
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

export default BloodbankServices;
