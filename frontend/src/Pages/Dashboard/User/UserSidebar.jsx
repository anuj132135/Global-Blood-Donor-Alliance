import { Button, Drawer } from "@heroui/react";
import {
  Bell,
  Bookmark,
  ChevronsRight,
  Droplet,
  HeartPulse,
  History,
  LogOut,
  MapPin,
  PhoneCall,
  ShieldCheck,
  SlidersHorizontal,
  UserPen,
  Verified,
} from "lucide-react";
import React from "react";
import { Link, NavLink } from "react-router-dom";
import api from "../../../api/api";
import { useSelector } from "react-redux";
import { Pulse } from "@gravity-ui/icons";


function UserSidebar() {
  const user = useSelector((state) => state.user.value);

  const handleLogout = async () => {
    const confirmed = confirm("Are you sure you want to logout?");
    if (confirmed) {
      await api.post("/logout");
      navigate("/user-login");
    }
  };

  return (
    <aside
      className="hidden lg:sticky lg:top-[6rem] lg:block w-[5rem] h-[13rem] lg:min-h-[100vh]"
    >
      <Drawer>
        <aside className=" z-1 h-full grid left-0 bg-[var(--bg-box-color)] ">
          <div>
            <Button className="bg-[var(--bg-box-color)] p-6 lg:p-8 my-2 hover:bg-[var(--primary-color)]">
              <ChevronsRight className="w-8 h-8" />
            </Button>
            <nav className="w-full hidden lg:block scroll">
              <ul className="flex flex-col justify-center items-center">
                <li title="Personal Information">
                  <NavLink
                    to="/manage-profile/user-profile-informarion"
                    className={({ isActive }) =>
                      isActive
                        ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                        : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                    }
                  >
                    <UserPen />
                  </NavLink>
                </li>
                <li title="Medical Information">
                  <NavLink
                    to="/manage-profile/user-medical-information"
                    className={({ isActive }) =>
                      isActive
                        ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                        : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                    }
                  >
                    <HeartPulse />
                  </NavLink>
                </li>
                <li title="Address Details">
                  <NavLink
                    to="/manage-profile/user-address-details"
                    className={({ isActive }) =>
                      isActive
                        ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                        : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                    }
                  >
                    <MapPin />
                  </NavLink>
                </li>
                {user?.donorId != null ? (
                  <li title="Donor Availability & Preference">
                    <NavLink
                      to="/manage-profile/donor-availability-and-preference"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <SlidersHorizontal />
                    </NavLink>
                  </li>
                ) : (
                  <li title="Current Blood Requests">
                    <NavLink
                      to="/manage-profile/current-blood-request"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <HeartPulse />
                    </NavLink>
                  </li>
                )}
                {user?.donorId != null ? (
                  <li title="Donation History">
                    <NavLink
                      to="/manage-profile/donation-history"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <History />
                    </NavLink>
                  </li>
                ) : (
                  <li title="Request History">
                    <NavLink
                    to="/manage-profile/request-history"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <History />
                    </NavLink>
                  </li>
                )}
                {user?.donorId != null ? (
                  <li title="Donation Request">
                    <NavLink
                    to="/manage-profile/donation-request"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <Pulse className="w-6 h-6" />
                    </NavLink>
                  </li>
                ) : null}

                <li title="Notifications">
                  <NavLink
                  to="/manage-profile/notifications"
                    className={({ isActive }) =>
                      isActive
                        ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                        : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                    }
                  >
                    <Bell />
                  </NavLink>
                </li>
                <li title="Logout " className="cursor-pointer my-4">
                    <LogOut onClick={handleLogout} className="text-red-500" />
                </li>
              </ul>
            </nav>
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
                      }>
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
                      }>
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
                      }>
                        <MapPin className="inline-block mr-2" />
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
                      }>
                          <SlidersHorizontal className="inline-block mr-2" />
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
                      }>
                          <HeartPulse className="inline-block mr-2" />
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
                      }>
                          <History className="inline-block mr-2" />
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
                      }>
                          <History className="inline-block mr-2" />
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
                      }>
                          <Pulse className="inline-block mr-3" />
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
                      }>
                        <Bell className="inline-block mr-2" />
                        Notifications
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
                      <LogOut className="inline-block mr-2 " />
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
  );
}

export default UserSidebar;
