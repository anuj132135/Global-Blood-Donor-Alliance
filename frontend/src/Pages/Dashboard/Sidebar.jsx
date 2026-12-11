import { Button, Drawer } from "@heroui/react";
import {
  Bell,
  Bookmark,
  ChevronsRight,
  Droplet,
  FileText,
  HeartPulse,
  History,
  Hospital,
  LogOut,
  MapPin,
  PhoneCall,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  Syringe,
  UserPen,
  Verified,
} from "lucide-react";
import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import api from "../../api/api";
import { useSelector } from "react-redux";
import { Pulse } from "@gravity-ui/icons";

function Sidebar() {
  const user = useSelector((state) => state.user.value);
  const hospital = useSelector((state) => state.hospital.value);
  const bloodbank = useSelector((state) => state.bloodbank.value);
  const navigate = useNavigate();

  const handleLogout = async () => {
    const confirmed = confirm("Are you sure you want to logout?");
    if (confirmed) {
      await api.post("/logout");
      navigate("/user-login");
    }
  };

  return (
    <aside className="hidden lg:sticky lg:top-[6rem] lg:block w-[5rem] h-[13rem] lg:min-h-[100vh]">
      <Drawer>
        <aside className=" z-1 h-full grid left-0 bg-[var(--bg-box-color)] ">
          <div>
            <Button className="bg-[var(--bg-box-color)] p-6 lg:p-8 my-2 hover:bg-[var(--primary-color)]">
              <ChevronsRight className="w-8 h-8" />
            </Button>
            <nav className="w-full hidden lg:block scroll">
              {user != null ? (
                <ul className="flex flex-col justify-center items-center">
                  <li title="Personal Information">
                    <NavLink
                      to="/manage-profile/user-profile-information"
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
                  {user?.donorActive == true && (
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
                  )}
                  <li title="Current Blood Requests">
                    <NavLink
                      to="/manage-profile/current-blood-request"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <Droplet />
                    </NavLink>
                  </li>

                  {user?.donorActive == true && (
                    <li title="Donation History">
                      <NavLink
                        to="/manage-profile/donation-history"
                        className={({ isActive }) =>
                          isActive
                            ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                            : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                        }
                      >
                        <FileText />
                      </NavLink>
                    </li>
                  )}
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
                  {user?.donorActive == true && (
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
                  )}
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
              ) : hospital != null ? (
                <ul className="flex flex-col justify-center items-center">
                  <li title="Hospital Information">
                    <NavLink
                      to="/manage-profile/hospital-profile-information"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <Hospital />
                    </NavLink>
                  </li>
                  <li title="Location">
                    <NavLink
                      to="/manage-profile/hospital-address-details"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <MapPin />
                    </NavLink>
                  </li>
                  <li title="Hospital Services">
                    <NavLink
                      to="/manage-profile/hospital-medical-services"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <Stethoscope />
                    </NavLink>
                  </li>
                  <li title="Blood Availability">
                    <NavLink
                      to="/manage-profile/hospital-blood-services"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <Syringe />
                    </NavLink>
                  </li>
                  <li title="Blood Requests">
                    <NavLink
                      to="/manage-profile/hospital-blood-request"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <HeartPulse />
                    </NavLink>
                  </li>
                  <li title="Admin Informaton">
                    <NavLink
                      to="/manage-profile/hospital-admin-information"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <UserPen />
                    </NavLink>
                  </li>
                  <li title="Notifications">
                    <NavLink
                      to="/manage-profile/hospital-notifications"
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
              ) : bloodbank != null && (
                <ul className="flex flex-col justify-center items-center">
                  <li title="Bloodbank Information">
                    <NavLink
                      to="/manage-profile/bloodbank-profile-information"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <Hospital />
                    </NavLink>
                  </li>
                  <li title="Location">
                    <NavLink
                      to="/manage-profile/bloodbank-address-details"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <MapPin />
                    </NavLink>
                  </li>
                  <li title="Blood Bank Services">
                    <NavLink
                      to="/manage-profile/bloodbank-medical-services"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <Stethoscope />
                    </NavLink>
                  </li>
                  <li title="Blood Availability">
                    <NavLink
                      to="/manage-profile/bloodbank-blood-services"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <Syringe />
                    </NavLink>
                  </li>
                  <li title="Blood Requests">
                    <NavLink
                      to="/manage-profile/bloodbank-blood-request"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <HeartPulse />
                    </NavLink>
                  </li>
                  <li title="Admin Informaton">
                    <NavLink
                      to="/manage-profile/bloodbank-admin-information"
                      className={({ isActive }) =>
                        isActive
                          ? "inline-block px-5 bg-red-500 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                          : "inline-block px-5 rounded-xl py-3 w-[100%] hover:bg-[var(--primary-color)]"
                      }
                    >
                      <UserPen />
                    </NavLink>
                  </li>
                  <li title="Notifications">
                    <NavLink
                      to="/manage-profile/bloodbank-notifications"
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
              )}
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
                  ) : (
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
                          Hospital Services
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
                          Blood Availability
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
                          to="/manage-profile/hospital-admin-information"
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

export default Sidebar;
