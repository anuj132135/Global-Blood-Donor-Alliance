import { Avatar, Badge, Button, Drawer } from "@heroui/react";
import {
  Bell,
  ChevronsRight,
  Droplet,
  FileText,
  HeartPulse,
  History,
  Hospital,
  LogOut,
  MapPin,
  Phone,
  PhoneCall,
  SlidersHorizontal,
  Stethoscope,
  Syringe,
  UserPen,
} from "lucide-react";

import React from "react";
import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import api from "../../api/api";
import { Pulse } from "@gravity-ui/icons";

function ManageProfileHeader() {
  const user = useSelector((state) => state.user.value);
  const hospital = useSelector((state) => state.hospital.value);
  const bloodbank = useSelector((state) => state.bloodbank.value);

  const handleLogout = async () => {
    const confirmed = confirm("Are you sure you want to logout?");
    if (confirmed) {
      await api.post("/logout");
      navigate("/user-login");
    }
  };

  return (
    <section
      className="m-4  z-1 lg:backdrop-blur-xs lg:m-8 p-4 bg-[var(--bg-box-color)] lg:bg-[var(--bg-box-color)]/50 lg:w-[86rem] lg:grid lg:grid-cols-2 rounded-xl"
      data-aos="fade-up"
    >
      <div className="flex">
        {/* Side Bar for Mobile */}
        <aside className=" lg:hidden lg:min-h-[100vh]">
          <Drawer>
            <aside className=" z-1 h-full grid left-0 bg-[var(--bg-box-color)]">
              <div>
                <Button className="bg-[var(--bg-box-color)] p-6 lg:p-8 my-2 hover:bg-[var(--primary-color)]">
                  <ChevronsRight />
                </Button>
              </div>
            </aside>
            <Drawer.Backdrop>
              <Drawer.Content placement="left">
                <Drawer.Dialog className="bg-[var(--bg-box-color)]">
                  <Drawer.Header>
                    <div className="logo flex justify-center items-center border-b-[1px] border-gray-600 py-4">
                      <img src="/logo.png" alt="logo" className="w-10 m-4" />
                      <h1 className="customFont text-xl">
                        Global Blood Donor Alliance
                      </h1>
                      <Button slot="close" className="bg-[var(--bg-box-color)]">
                        <ChevronsRight className="h-8 w-8" />
                      </Button>
                    </div>
                  </Drawer.Header>
                  <Drawer.Body>
                    <nav className="w-full">
                      {user != null ? (
                        <ul className="text-white">
                          <li>
                            <NavLink
                              to="/manage-profile/user-profile-information"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <UserPen className="inline-block mr-2" />
                              personal Information
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/user-medical-information"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <HeartPulse className="inline-block mr-2" />
                              Medical information
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/user-address-details"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <MapPin className="inline-block mr-2" />
                              Address Details
                            </NavLink>
                          </li>
                          {user?.donorActive == true && (
                            <li>
                              <NavLink
                                to="/manage-profile/donor-availability-and-preference"
                                className={({ isActive }) =>
                                  isActive
                                    ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                    : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                }
                              >
                                <SlidersHorizontal className="inline-block mr-2" />
                                Donor Availability & Preference
                              </NavLink>
                            </li>
                          )}
                          <li>
                            <NavLink
                              to="/manage-profile/current-blood-request"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Droplet className="inline-block mr-2" />
                              Current Blood Request
                            </NavLink>
                          </li>
                          {user?.donorActive == true && (
                            <li>
                              <NavLink
                                to="/manage-profile/donation-history"
                                className={({ isActive }) =>
                                  isActive
                                    ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                    : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                }
                              >
                                <FileText className="inline-block mr-2" />
                                Donation History
                              </NavLink>
                            </li>
                          )}
                          <li>
                            <NavLink
                              to="/manage-profile/request-history"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <History className="inline-block mr-2" />
                              Request History
                            </NavLink>
                          </li>
                          {user?.donorActive == true && (
                            <li>
                              <NavLink
                                to="/manage-profile/donation-request"
                                className={({ isActive }) =>
                                  isActive
                                    ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                    : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                }
                              >
                                <Pulse className="inline-block mr-3 w-5 h-5" />
                                Donation Request
                              </NavLink>
                            </li>
                          )}
                          <li>
                            <NavLink
                              to="/manage-profile/notifications"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Bell className="inline-block mr-2" />
                              Notifications
                            </NavLink>
                          </li>
                        </ul>
                      ) : hospital != null ? (
                        <ul className="text-white">
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-profile-information"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Hospital className="inline-block mr-2" />
                              Hospital Information
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-address-details"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <MapPin className="inline-block mr-2" />
                              Location
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-medical-services"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Stethoscope className="inline-block mr-2" />
                              Medical Services
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-blood-services"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Syringe className="inline-block mr-2" />
                              Blood Services
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-blood-request"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <HeartPulse className="inline-block mr-2" />
                              Blood Requests
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/user-profile-information"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <UserPen className="inline-block mr-2" />
                              Admin Information
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-notifications"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Bell className="inline-block mr-2" />
                              Notifications
                            </NavLink>
                          </li>
                        </ul>
                      ) : bloodbank != null && (
                        <ul className="text-white">
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-profile-information"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Hospital className="inline-block mr-2" />
                              Hospital Information
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-address-details"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <MapPin className="inline-block mr-2" />
                              Location
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-medical-services"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Stethoscope className="inline-block mr-2" />
                              Medical Services
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-blood-services"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Syringe className="inline-block mr-2" />
                              Blood Services
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-blood-request"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <HeartPulse className="inline-block mr-2" />
                              Blood Requests
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/user-profile-information"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <UserPen className="inline-block mr-2" />
                              Admin Information
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/manage-profile/hospital-notifications"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Bell className="inline-block mr-2" />
                              Notifications
                            </NavLink>
                          </li>
                        </ul>
                      )}
                    </nav>
                    <ul className="my-3">
                      <li>
                        <NavLink
                          onClick={handleLogout}
                          className=" border-t border-b  hover:bg-red-900 px-16  py-4 w-full text-red-300 flex"
                        >
                          <LogOut className="mr-2 inline-block" />
                          Logout
                        </NavLink>
                      </li>
                    </ul>
                  </Drawer.Body>
                </Drawer.Dialog>
              </Drawer.Content>
            </Drawer.Backdrop>
          </Drawer>
        </aside>

        <div>
          <h1 className="customFont text-2xl lg:text-4xl text-[var(--text-color)]">
            Manage Profile
          </h1>
          <p className="text-[var(--text-color)]">
            Keep your profile updated for faster donor matching and timely
            notifications.
          </p>
        </div>
      </div>
      <div>
        <div className="flex items-center justify-end">
          {user != null ? (
            <Link to="/manage-profile/user-notifications">
              <Badge.Anchor className="m-4">
                <Avatar size="sm" className="bg-red-200 border border-gray-500">
                  <Avatar.Fallback className="bg-[var(--bg-color)]">
                    <Bell className="text-white" />
                  </Avatar.Fallback>
                </Avatar>
                <Badge color="danger" size="sm">
                  5
                </Badge>
              </Badge.Anchor>
            </Link>
          ) : hospital != null ? (
            <Link to="/manage-profile/hospital-notifications">
              <Badge.Anchor className="m-4">
                <Avatar size="sm" className="bg-red-200 border border-gray-500">
                  <Avatar.Fallback className="bg-[var(--bg-color)]">
                    <Bell className="text-white" />
                  </Avatar.Fallback>
                </Avatar>
                <Badge color="danger" size="sm">
                  5
                </Badge>
              </Badge.Anchor>
            </Link>
          ) : bloodbank != null ? (
            <Link to="/manage-profile/bloodbank-notifications">
              <Badge.Anchor className="m-4">
                <Avatar size="sm" className="bg-red-200 border border-gray-500">
                  <Avatar.Fallback className="bg-[var(--bg-color)]">
                    <Bell className="text-white" />
                  </Avatar.Fallback>
                </Avatar>
                <Badge color="danger" size="sm">
                  5
                </Badge>
              </Badge.Anchor>
            </Link>

          ) : null}
        </div>
      </div>
    </section>
  );
}

export default ManageProfileHeader;
