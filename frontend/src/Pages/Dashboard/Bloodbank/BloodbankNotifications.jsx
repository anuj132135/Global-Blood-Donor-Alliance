import {
  EllipsisVertical,
  Pencil,
  SquarePlus,
  TrashBin,
} from "@gravity-ui/icons";
import { Description, Dropdown, Kbd, Label, Separator } from "@heroui/react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLoader } from "../../../Authentication/loaderSlice";
import Header from "../../../Components/Header";
import Sidebar from "../Sidebar";
import ManageProfileHeader from "../ManageProfileHeader";
import Profile from "../Profile";
import Footer from "../../../Components/Footer";
import {
  Bell,
  BellDot,
  Calendar,
  Check,
  Clock,
  Droplet,
  Droplets,
  HeartHandshake,
  MapPin,
  MoveRight,
  Pin,
  ShieldCheck,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { Button, Chip } from "@heroui/react";
import bloodbankApi from "../../../api/bloodbankApi";
import { setBloodbank } from "../../../Authentication/bloodbankAuthSlice";
import ProfileSkeleton from "../../../Skeleton/ProfileSkeleton";

function BloodbankNotifications() {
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
          {/* Notifications */}
          <section
            className="m-4 lg:m-8 p-4 bg-[var(--bg-box-color)] rounded-xl"
            data-aos="fade-up"
          >
            <div className="flex lg:items-center justify-between flex-col lg:flex-row">
              <div className="flex items-center">
                <Bell className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
                <div className="my-4 lg:my-0">
                  <h1 className="text-xl customFont my-0">Notifications</h1>
                  <p className="my-0 text-gray-400">
                    Stay updated with blood requests, donations, appointments,
                    and account activity.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:w-[60%] mx-auto">
              <form>
                <input
                  type="serarch"
                  className="w-full"
                  placeholder="Search Notifications..."
                />
                <div className="flex truncate my-4 flex-wrap lg:flex-nowrap">
                  <div className="relative my-2">
                    <input
                      type="radio"
                      id="all"
                      className="absolute peer invisible -z-10 "
                      {...register("bloodGroup")}
                    />
                    <label
                      className="inline-block cursor-pointer peer-checked:bg-[var(--primary-color)] w-25 text-center rounded-4xl bg-transparent border border-gray-500 "
                      style={{ padding: "4px" }}
                      htmlFor="all"
                    >
                      All 20
                    </label>
                  </div>
                  <div className="relative my-2">
                    <input
                      type="radio"
                      id="a+"
                      className="absolute peer invisible -z-10 "
                      {...register("bloodGroup")}
                    />
                    <label
                      className="inline-block cursor-pointer peer-checked:bg-[var(--primary-color)] mx-2 text-center rounded-2xl bg-transparent border border-gray-500"
                      style={{ padding: "4px 10px" }}
                      htmlFor="a+"
                    >
                      Unread 2
                    </label>
                  </div>
                  <div className="relative my-2">
                    <input
                      type="radio"
                      id="a-"
                      className="absolute peer invisible -z-10 "
                      {...register("bloodGroup")}
                    />
                    <label
                      className="inline-block cursor-pointer peer-checked:bg-[var(--primary-color)] mx-2  text-center rounded-2xl bg-transparent border border-gray-500 "
                      style={{ padding: "4px 10px" }}
                      htmlFor="a-"
                    >
                      <Droplet className="inline-block w-4 mr-2" /> Blood
                      Requests 6
                    </label>
                  </div>
                  <div className="relative my-2">
                    <input
                      type="radio"
                      id="b+"
                      className="absolute peer invisible -z-10 "
                      {...register("bloodGroup")}
                    />
                    <label
                      className="inline-block cursor-pointer peer-checked:bg-[var(--primary-color)] mx-2  text-center rounded-2xl bg-transparent border border-gray-500"
                      style={{ padding: "4px 10px" }}
                      htmlFor="b+"
                    >
                      <HeartHandshake className="inline-block w-4 mr-2" />
                      Donations 4
                    </label>
                  </div>
                  <div className="relative my-2">
                    <input
                      type="radio"
                      id="b-"
                      className="absolute peer invisible -z-10 "
                      {...register("bloodGroup")}
                    />
                    <label
                      className="inline-block cursor-pointer peer-checked:bg-[var(--primary-color)] mx-2 text-center rounded-2xl bg-transparent border border-gray-500"
                      style={{ padding: "4px 10px" }}
                      htmlFor="b-"
                    >
                      <TriangleAlert className="w-4 mr-2 inline-block" />
                      Emergency 8
                    </label>
                  </div>
                  <div className="relative my-2">
                    <input
                      type="radio"
                      id="ab+"
                      className="absolute peer invisible -z-10 "
                      {...register("bloodGroup")}
                    />
                    <label
                      className="inline-block cursor-pointer peer-checked:bg-[var(--primary-color)] mx-2 text-center rounded-2xl bg-transparent border border-gray-500"
                      style={{ padding: "4px 10px" }}
                      htmlFor="ab+"
                    >
                      <ShieldCheck className="w-4 mr-2 inline-block" /> Accout 2
                    </label>
                  </div>
                </div>
              </form>
              <div className=" border border-[var(--primary-color)] p-4 rounded-xl my-4">
                <div className="flex justify-between">
                  <div className="flex ">
                    <BellDot className="border w-15 h-9 lg:w-12 lg:h-12 lg:p-3 p-2 rounded-xl border-[var(--primary-color)] text-[var(--primary-color)] inline-block mr-4" />
                    <div className="text-sm">
                      <h1 className="customFont">Emergency Blood Request</h1>
                      <p className="text-gray-400 text-xs">
                        An emergency blood request for O+ has been posted near
                        you.
                      </p>
                    </div>
                  </div>
                  <Dropdown>
                    <Button
                      isIconOnly
                      aria-label="Menu"
                      className="bg-[var(--bg-box-color)]"
                    >
                      <EllipsisVertical className="outline-none text-white" />
                    </Button>
                    <Dropdown.Popover className="bg-[var(--bg-box-color)]">
                      <Dropdown.Menu>
                        <Dropdown.Section>
                          <Dropdown.Item
                            id="mark-as-read"
                            className="hover:bg-[var(--primary-color)]"
                          >
                            <Check className="w-4 mr-2 text-green-600" /> Mark
                            as Read
                          </Dropdown.Item>
                          <Dropdown.Item
                            id="delete"
                            className="hover:bg-[var(--primary-color)]"
                          >
                            <Trash2 className="w-4 mr-2 text-red-600" />
                            Delete
                          </Dropdown.Item>
                        </Dropdown.Section>
                      </Dropdown.Menu>
                    </Dropdown.Popover>
                  </Dropdown>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-400 text-sm mx-16 ">10 minutes ago</p>
                  <MoveRight className="text-[var(--primary-color)] mr-4 cursor-pointer" />
                </div>
              </div>
              <div className=" border border-[var(--primary-color)] p-4 rounded-xl my-4">
                <div className="flex justify-between">
                  <div className="flex ">
                    <BellDot className="border w-15 h-9 lg:w-12 lg:h-12 lg:p-3 p-2 rounded-xl border-[var(--primary-color)] text-[var(--primary-color)] inline-block mr-4" />
                    <div className="text-sm">
                      <h1 className="customFont">Emergency Blood Request</h1>
                      <p className="text-gray-400 text-xs">
                        An emergency blood request for O+ has been posted near
                        you.
                      </p>
                    </div>
                  </div>
                  <Dropdown>
                    <Button
                      isIconOnly
                      aria-label="Menu"
                      className="bg-[var(--bg-box-color)]"
                    >
                      <EllipsisVertical className="outline-none text-white" />
                    </Button>
                    <Dropdown.Popover className="bg-[var(--bg-box-color)]">
                      <Dropdown.Menu>
                        <Dropdown.Section>
                          <Dropdown.Item
                            id="mark-as-read"
                            className="hover:bg-[var(--primary-color)]"
                          >
                            <Check className="w-4 mr-2 text-green-600" /> Mark
                            as Read
                          </Dropdown.Item>
                          <Dropdown.Item
                            id="delete"
                            className="hover:bg-[var(--primary-color)]"
                          >
                            <Trash2 className="w-4 mr-2 text-red-600" />
                            Delete
                          </Dropdown.Item>
                        </Dropdown.Section>
                      </Dropdown.Menu>
                    </Dropdown.Popover>
                  </Dropdown>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-400 text-sm mx-16 ">10 minutes ago</p>
                  <MoveRight className="text-[var(--primary-color)] mr-4 cursor-pointer" />
                </div>
              </div>
              <div className=" border border-[var(--primary-color)] p-4 rounded-xl my-4">
                <div className="flex justify-between">
                  <div className="flex ">
                    <BellDot className="border w-15 h-9 lg:w-12 lg:h-12 lg:p-3 p-2 rounded-xl border-[var(--primary-color)] text-[var(--primary-color)] inline-block mr-4" />
                    <div className="text-sm">
                      <h1 className="customFont">Emergency Blood Request</h1>
                      <p className="text-gray-400 text-xs">
                        An emergency blood request for O+ has been posted near
                        you.
                      </p>
                    </div>
                  </div>
                  <Dropdown>
                    <Button
                      isIconOnly
                      aria-label="Menu"
                      className="bg-[var(--bg-box-color)]"
                    >
                      <EllipsisVertical className="outline-none text-white" />
                    </Button>
                    <Dropdown.Popover className="bg-[var(--bg-box-color)]">
                      <Dropdown.Menu>
                        <Dropdown.Section>
                          <Dropdown.Item
                            id="mark-as-read"
                            className="hover:bg-[var(--primary-color)]"
                          >
                            <Check className="w-4 mr-2 text-green-600" /> Mark
                            as Read
                          </Dropdown.Item>
                          <Dropdown.Item
                            id="delete"
                            className="hover:bg-[var(--primary-color)]"
                          >
                            <Trash2 className="w-4 mr-2 text-red-600" />
                            Delete
                          </Dropdown.Item>
                        </Dropdown.Section>
                      </Dropdown.Menu>
                    </Dropdown.Popover>
                  </Dropdown>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-400 text-sm mx-16 ">10 minutes ago</p>
                  <MoveRight className="text-[var(--primary-color)] mr-4 cursor-pointer" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default BloodbankNotifications;
