import { Avatar, Badge, Button, Drawer } from "@heroui/react";
import {
  Bell,
  ChevronsRight,
  Droplet,
  HeartPulse,
  History,
  LogOut,
  MapPin,
  Phone,
  PhoneCall,
  SlidersHorizontal,
  UserPen,
} from "lucide-react";
import React from "react";
import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import api from "../../api/api";

function ManageProfileHeader() {
  const user = useSelector((state) => state.user.value);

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
                      <ul className="text-white">
                        <li>
                          <NavLink
                            to="/manage-profile/user-profile-informarion"
                            className={({ isActive }) =>
                              isActive
                                ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                            }
                          >
                            <UserPen className="mr-2 inline-block" />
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
                            <HeartPulse className="mr-2 inline-block" />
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
                            <MapPin className="mr-2 inline-block" />
                            Address Details
                          </NavLink>
                        </li>
                        {user?.donorId != null ? (
                          <li>
                            <NavLink
                              to="/manage-profile/donor-availability-and-preference"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <SlidersHorizontal className="mr-2 inline-block" />
                              Donor Availability & Preference
                            </NavLink>
                          </li>
                        ) : (
                          <li>
                            <NavLink
                              to="/manage-profile/current-blood-request"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <Droplet className="mr-2 inline-block" />
                              Current Blood Request
                            </NavLink>
                          </li>
                        )}
                        {user?.donorId != null ? (
                          <li>
                            <NavLink
                              to="/manage-profile/donation-history"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <History className="mr-2 inline-block" />
                              Donation History
                            </NavLink>
                          </li>
                        ) : (
                          <li>
                            <NavLink
                              to="/manage-profile/request-history"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <History className="mr-2 inline-block" />
                              Request History
                            </NavLink>
                          </li>
                        )}
                        {user?.donorId != null ? (
                          <li>
                            <NavLink
                              to="/manage-profile/donation-request"
                              className={({ isActive }) =>
                                isActive
                                  ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                  : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                              }
                            >
                              <HeartPulse className="mr-3 inline-block" />
                              Donation Request
                            </NavLink>
                          </li>
                        ) : null}

                        <li>
                          <NavLink
                            to="/manage-profile/notifications"
                            className={({ isActive }) =>
                              isActive
                                ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                            }
                          >
                            <Bell className="mr-2 inline-block" />
                            Notifications
                          </NavLink>
                        </li>
                        <li>
                          <NavLink
                            className={({ isActive }) =>
                              isActive
                                ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                                : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                            }
                          >
                            <PhoneCall className="mr-2 inline-block" />
                            Emergency Contact
                          </NavLink>
                        </li>
                      </ul>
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
          <Link>
            <Badge.Anchor className="m-4">
              <Avatar size="sm" className="bg-red-200 border border-gray-500">
                <Avatar.Fallback className="bg-[var(--bg-color)]">
                  <Bell className="text-white " />
                </Avatar.Fallback>
              </Avatar>
              <Badge color="danger" size="sm">
                5
              </Badge>
            </Badge.Anchor>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ManageProfileHeader;
