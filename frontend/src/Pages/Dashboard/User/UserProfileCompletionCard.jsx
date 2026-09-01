import { CheckShape, XmarkShape } from "@gravity-ui/icons";
import { Check, CircleCheck } from "lucide-react";
import React from "react";

function UserProfileCompletionCard() {
  return (
    <section
      className="lg:m-8 lg:sticky lg:top-20 m-4 p-4 bg-[var(--bg-box-color)] w-[22rem] h-[35rem] rounded-xl"
      data-aos="fade-up"
    >
      <div className="flex items-center">
        <CheckShape className="h-12 w-12 text-[var(--primary-color)] bg-red-950 p-3 rounded-md mr-4" />
        <div>
          <h1 className="text-xl customFont my-0">Profile Completion</h1>
          <p className="my-0 text-green-400">100%</p>
        </div>
      </div>
      <div className="my-8">
        <input
          type="range"
          className="w-full appearance-none accent-white bg-gradient-to-r from-red-500 to-green-500 rounded-full"
        />
      </div>
      <div>
        <div className="flex  my-2 items-center justify-between border py-4 rounded-xl border-green-400 text-green-400">
          <span className="flex items-center">
            <CircleCheck className="mx-4" /> Personal Information
          </span>{" "}
          <small className="uppercase font-bold mx-4">Verified</small>
        </div>
        <div className="flex my-2 items-center justify-between border py-4 rounded-xl border-green-400 text-green-400">
          <span className="flex items-center">
            <CircleCheck className="mx-4" /> Medical Information
          </span>{" "}
          <small className="uppercase font-bold mx-4">Verified</small>
        </div>
        <div className="flex my-2 items-center justify-between border py-4 rounded-xl border-green-400 text-green-400">
          <span className="flex items-center">
            <CircleCheck className="mx-4" /> Address Details
          </span>{" "}
          <small className="uppercase font-bold mx-4">Verified</small>
        </div>
        <div className="flex my-2 items-center justify-between border py-4 rounded-xl border-green-400 text-green-400">
          <span className="flex items-center">
            <CircleCheck className="mx-4" /> Donation Preferences
          </span>{" "}
          <small className="uppercase font-bold mx-4">Verified</small>
        </div>
        <div className="flex my-2 items-center justify-between border py-4 rounded-xl border-red-400 text-red-400">
          <span className="flex items-center">
            <XmarkShape className="mx-4" /> Emergency Contacts
          </span>{" "}
          <small className="uppercase font-bold mx-4">Not Verified</small>
        </div>
      </div>
    </section>
  );
}

export default UserProfileCompletionCard;
