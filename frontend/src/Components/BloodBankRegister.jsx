import React from "react";
import Logo from "../assets/logo.png";
import { Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Droplet } from "lucide-react";
import getLocation from "../api/getLocaton";
import bloodbankApi from "../api/bloodbankApi";

function BloodBankRegister() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  // submit data
  const onSubmit = async (data) => {
    try {
      const location = await getLocation();
      const requestData = {
        ...data,
        location,
      };
      const response = await bloodbankApi.post("/register-bloodbank", requestData);
      localStorage.setItem("role",response.data.role);
      alert(response.data.message);
      reset();
      navigate("/");
    } catch (error) {
      alert(error.response?.statusText || "Something went wrong");
    }
  };


  return (
    <>
      <div className="form relative z-10 p-8 w-full rounded-xl bg-[var(--bg-box-color)] ">
        <h1 className="customFont text-3xl lg:text-4xl ">
          <img src={Logo} alt="Logo" className="w-15 mr-4 my-4 lg:hidden" />
          Register Your Blood Bank
        </h1>
        <p className="my-4">
          Register your blood bank with Global Blood Donor Alliance and help
          patients find blood availability quickly.
        </p>
        <form
          className="flex flex-col gap-4"
          method="POST"
          onSubmit={handleSubmit(onSubmit)}
        >
          <h1 className="customFont flex items-center">
            <Droplet className="text-[var(--primary-color)] mr-4" />
            Organization Details
          </h1>

          {/* Blood Bank Name */}
          <div className="lg:grid lg:grid-cols-1">
            <label htmlFor="bloodBankName">
              Blood Bank Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter blood bank name"
              id="bloodBankName"
              {...register("bloodBankName", { required: true })}
            />
            {errors.bloodBankName && (
              <small className="text-red-400 my-1">
                This field is required
              </small>
            )}
          </div>
          <div className="lg:grid lg:grid-cols-2 gap-4">
            {/* Blood Bank Type */}
            <div>
              <label htmlFor="bloodBankType">
                Blood Bank Type <span className="text-red-500">*</span>
              </label>
              <select
                id="bloodBankType"
                {...register("bloodBankType", { required: true })}
              >
                <option value="">Blood Bank Type</option>
                <option value="Government">Government</option>
                <option value="Private">Private</option>
                <option value="Trust">Trust</option>
                <option value="Other">Other</option>
              </select>
              {errors.bloodBankType && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
            {/* Registration Number */}
            <div>
              <label htmlFor="registrationNumber">
                Registration Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your registration number"
                id="registrationNumber"
                {...register("registrationNumber", { required: true })}
              />
              {errors.registrationNumber && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
          </div>
          <div className="lg:grid lg:grid-cols-2 gap-4">
            {/* Blood Bank Email */}
            <div>
              <label htmlFor="email">
                Blood Bank Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Enter blood bank email"
                id="email"
                {...register("email", { required: true })}
              />
              {errors.email && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
            {/* Blood Bank Mobile Number */}
            <div>
              <label htmlFor="phone">
                Blood Bank Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter blood bank phone number"
                id="phone"
                {...register("phone", { required: true })}
              />
              {errors.phone && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
          </div>
          <div className="lg:grid lg:grid-cols-2 gap-4">
            {/* Country */}
            <div>
              <label htmlFor="country">
                Country <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your country"
                id="country"
                {...register("country", { required: true })}
              />
              {errors.country && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
            {/* State */}
            <div className="mt-4 md:mt-0">
              <label htmlFor="state">
                State<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your state"
                id="state"
                {...register("state", { required: true })}
              />
              {errors.state && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
          </div>
          <div className="lg:grid lg:grid-cols-2 gap-4">
            {/* City */}
            <div>
              <label htmlFor="city">
                City <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your city"
                id="city"
                {...register("city", { required: true })}
              />
              {errors.city && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
            {/* Pincode */}
            <div className="mt-4 md:mt-0">
              <label htmlFor="pincode">
                Pincode <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your Pincode"
                id="pincode"
                {...register("pincode", {
                  required: "This field is required",
                  pattern: {
                    value: /^[1-9][0-9]{5}$/,
                    message: "Please enter a valid 6-digit pincode",
                  },
                })}
              />
              {errors.pincode && (
                <small className="text-red-400 my-1">
                  {errors.pincode.message}
                </small>
              )}
            </div>
          </div>
          {/* Adress */}
          <div className="lg:grid lg:grid-cols-1">
            <label htmlFor="completeAddress">
              Complete Address <span className="text-red-500">*</span>
            </label>
            <textarea
              id="completeAddress"
              {...register("completeAddress", { required: true })}
            ></textarea>
            {errors.completeAddress && (
              <small className="text-red-400 my-1">
                This field is required
              </small>
            )}
          </div>

          <h1 className="customFont flex items-center">
            <Droplet className="text-[var(--primary-color)] mr-4" />
            Authorized Person
          </h1>
          <div className="lg:grid lg:grid-cols-1 gap-4">
            {/* Admin Name */}
            <div>
              <label htmlFor="authorizedPersonName">
                Admin Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter Administrator Name"
                id="authorizedPersonName"
                {...register("authorizedPersonName", { required: true })}
              />
              {errors.authorizedPersonName && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
          </div>
          <div className="lg:grid lg:grid-cols-2 gap-4">
            {/* Admin Email */}
            <div>
              <label htmlFor="authorizedPersonEmail">
                Admin Email <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter Email"
                id="authorizedPersonEmail"
                {...register("authorizedPersonEmail", { required: true })}
              />
              {errors.authorizedPersonEmail && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
            {/* Admin Phone */}
            <div>
              <label htmlFor="authorizedPersonPhone">
                Admin Phone <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter Phone Number"
                id="authorizedPersonPhone"
                {...register("authorizedPersonPhone", { required: true })}
              />
              {errors.authorizedPersonPhone && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
          </div>
          <div className="lg:grid lg:grid-cols-2 gap-4">
            {/* Password */}
            <div>
              <label htmlFor="password">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="Password"
                placeholder="Enter your password"
                id="password"
                {...register("password", { required: true })}
              />
              {errors.password && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>

            {/* Confirm Password */}
            <div className="mt-4 md:mt-0">
              <label htmlFor="Cpassword">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <input
                type="Password"
                placeholder="Enter your confirm password"
                id="Cpassword"
                {...register("Cpassword", { required: true })}
              />
              {errors.Cpassword && (
                <small className="text-red-400 my-1">
                  This field is required
                </small>
              )}
            </div>
          </div>

          <h1 className="customFont flex items-center">
            <Droplet className="text-[var(--primary-color)] mr-4" />
            Blood Bank Services
          </h1>

          {/* Services */}
          <div className="lg:grid lg:grid-cols-2 gap-2">
            <div className="bg-[var(--bg-color)] rounded-xl flex items-center">
              <input
                type="checkbox"
                id="bloodCollection"
                value="Blood Collection"
                {...register("services")}
              />
              <label htmlFor="bloodCollection">Blood Collection</label>
            </div>
            <div className="bg-[var(--bg-color)] rounded-xl flex items-center">
              <input
                type="checkbox"
                id="BloodStorage"
                value="Blood Storage"
                {...register("services")}
              />
              <label htmlFor="bloodStorage">Blood Storage</label>
            </div>
            <div className="bg-[var(--bg-color)] rounded-xl flex items-center">
              <input
                type="checkbox"
                id="bloodTesting"
                value="Blood Testing"
                {...register("services")}
              />
              <label htmlFor="bloodTesting">Blood Testing</label>
            </div>
            <div className="bg-[var(--bg-color)] rounded-xl flex items-center">
              <input
                type="checkbox"
                id="bloodComponentSeparation"
                value="Blood Component Separation"
                {...register("services")}
              />
              <label htmlFor="bloodComponentSeparation">
                Blood Component Separation
              </label>
            </div>
            <div className="bg-[var(--bg-color)] rounded-xl flex items-center">
              <input
                type="checkbox"
                id="bloodTransfusion"
                value="Blood Transfusion"
                {...register("services")}
              />
              <label htmlFor="bloodTransfusion">Blood Transfusion</label>
            </div>
            <div className="bg-[var(--bg-color)] rounded-xl flex items-center">
              <input
                type="checkbox"
                id="emergencyBloodSupply"
                value="Emergency Blood Supply"
                {...register("services")}
              />
              <label htmlFor="emergencyBloodSupply">
                Emergency Blood Supply
              </label>
            </div>
            <div className="bg-[var(--bg-color)] rounded-xl flex items-center">
              <input
                type="checkbox"
                id="PlasmaCollection"
                value="Plasma Collection"
                {...register("services")}
              />
              <label htmlFor="PlasmaCollection">Plasma Collection</label>
            </div>
            <div className="bg-[var(--bg-color)] rounded-xl flex items-center">
              <input
                type="checkbox"
                id="plateletCollection"
                value="Platelet Collection"
                {...register("services")}
              />
              <label htmlFor="plateletCollection">Platelet Collection</label>
            </div>
            <div className="bg-[var(--bg-color)] rounded-xl flex items-center">
              <input
                type="checkbox"
                id="mobileBloodDonationCamp"
                value="Mobile Blood Donation Camp"
                {...register("services")}
              />
              <label htmlFor="mobileBloodDonationCamp">
                Mobile Blood Donation Camp
              </label>
            </div>
          </div>

          <div>
            <label className="flex items-center flex-wrap">
              <input
                type="checkbox"
                {...register("terms", {
                  required: "You must accept the terms and conditions",
                })}
              />
              I accept the &nbsp;
              <Link
                to="/terms-and-conditions"
                className="text-red-500 underline"
              >
                Terms & Conditions
              </Link>
              &nbsp; and &nbsp;
              <Link to="/privacy-policy" className="text-red-500 underline">
                Privacy Policy
              </Link>
              .
            </label>
            {errors.terms && (
              <small className="text-red-400">{errors.terms.message}</small>
            )}
          </div>
          <input
            type={isSubmitting ? "disable" : "submit"}
            className=" w-full bg-[var(--primary-color)] py-6 font-bold text-md"
            value={isSubmitting ? "Submitting..." : "Create Account"}
          />
          <p className="text-center">
            Already have an account?
            <Link to="/user-login" className="text-[var(--primary-color)]">
              sign in
            </Link>
          </p>
        </form>
      </div>
    </>
  );
}

export default BloodBankRegister;
