import React, { useEffect } from "react";
import Header from "../../../Components/Header";
import Sidebar from "../Sidebar";
import Footer from "../../../Components/Footer";
import ManageProfileHeader from "../ManageProfileHeader";
import Profile from "../Profile";
import { Person } from "@gravity-ui/icons";
import { Controller, useForm, useFieldArray } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLoader } from "../../../Authentication/loaderSlice";
import { setBloodbank } from "../../../Authentication/bloodbankAuthSlice";
import bloodbankApi from "../../../api/bloodbankApi";
import { Droplets } from "lucide-react";
import { Chip, Tabs } from "@heroui/react";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";

function BloodBankBloodAvailability() {
  const bloodbank = useSelector((state) => state.bloodbank.value);
    const loader = useSelector((state) => state.loader.value);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      bloodStatus: [
        { bloodGroup: "A+", status: "Available" },
        { bloodGroup: "A-", status: "Available" },
        { bloodGroup: "B+", status: "Available" },
        { bloodGroup: "B-", status: "Available" },
        { bloodGroup: "AB+", status: "Available" },
        { bloodGroup: "AB-", status: "Available" },
        { bloodGroup: "O+", status: "Available" },
        { bloodGroup: "O-", status: "Available" },
      ],
    },
  });

  const { fields } = useFieldArray({
    control,
    name: "bloodStatus",
  });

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

  const onSubmit = async (data) => {
    try {
      const response = await bloodbankApi.put(
        `/bloodbank-profile/update/${bloodbank._id}`,
        { bloodStatus: data.bloodStatus },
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
          {/* Blood Bank Availability */}
          <section
            id="blood-services"
            className="m-4 lg:m-8 p-4 bg-[var(--bg-box-color)] rounded-xl"
            data-aos="fade-up"
          >
            <div className="flex lg:items-center justify-between flex-col lg:flex-row">
              <div className="flex items-center">
                <Droplets className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div>
                  <h1 className="text-xl customFont my-0">Blood Services</h1>
                  <p className="my-0 text-gray-400">
                    View available blood services and emergency support.
                  </p>
                </div>
              </div>
              <input
                type="submit"
                className="p-2 cursor-pointer bg-[var(--primary-color)] lg-w-auto my-4 mx-2 rounded-md"
                form="bloodServices"
                value="Save Changes"
                onClick={handleSubmit(onSubmit)}
              />
            </div>

            <form className="mt-10 lg:grid grid-cols-3 gap-10" bloodServices>
              {fields.map((field, index) => (
                <div
                  key={field.id}
                  className="border border-[var(--primary-color)] rounded-xl p-5 my-5"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex items-center">
                      <span className="font-bold text-2xl customFont bg-[var(--primary-color)] p-2 mr-4 rounded-xl">
                        {field.bloodGroup}
                      </span>
                      <span className="uppercase font-bold">Blood Type</span>
                    </span>

                    <Chip className="bg-[var(--primary-color)] text-white">
                      Blood Stocks
                    </Chip>
                  </div>

                  <input
                    type="hidden"
                    {...register(`bloodStatus.${index}.bloodGroup`)}
                  />

                  <Controller
                    name={`bloodStatus.${index}.status`}
                    control={control}
                    render={({ field: statusField }) => (
                      <Tabs
                        className="w-full max-w-md"
                        selectedKey={statusField.value}
                        onSelectionChange={statusField.onChange}
                      >
                        <Tabs.ListContainer className="bg-[var(--bg-color)]">
                          <Tabs.List>
                            <Tabs.Tab
                              id="Available"
                              className="text-green-500 hover:bg-[var(--bg-box-color)]"
                            >
                              Available
                              <Tabs.Indicator className="bg-green-950 border-2 border-green-500" />
                            </Tabs.Tab>

                            <Tabs.Tab
                              id="Low"
                              className="text-yellow-500 hover:bg-[var(--bg-box-color)]"
                            >
                              Low
                              <Tabs.Indicator className="bg-yellow-950 border-2 border-yellow-500" />
                            </Tabs.Tab>

                            <Tabs.Tab
                              id="Unavailable"
                              className="text-red-500 hover:bg-[var(--bg-box-color)]"
                            >
                              Unavailable
                              <Tabs.Indicator className="bg-red-950 border-2 border-red-500" />
                            </Tabs.Tab>
                          </Tabs.List>
                        </Tabs.ListContainer>
                      </Tabs>
                    )}
                  />
                </div>
              ))}

            </form>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default BloodBankBloodAvailability;
