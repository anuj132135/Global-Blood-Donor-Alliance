import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Chip } from "@heroui/react";
import { CircleFill, Envelope } from "@gravity-ui/icons";
import { Link } from "react-router-dom";

function contact() {
  return (
    <>
      <Header />
      <main>
        <section className="text-center my-12">
          <Chip className="bg-red-950 text-[var(--primary-color)] border border-red-500">
            <CircleFill className="w-2 mr-2" /> Contact Page
          </Chip>
          <h1 className="customFont text-6xl">We're Here to Help</h1>
          <p className="text-xl my-4 px-100">
            Have a question, need support, or want to learn more about our blood
            donation network? Get in touch with us.
          </p>
        </section>
        <section className="grid lg:grid-cols-3 gap-10 mx-10 my-12">
          <div className="p-8 bg-[var(--bg-box-color)] rounded-xl">
            <h1 className="customFont text-2xl">Get in Touch</h1>
            <p>
              Our dedicated coordination team is available to assist blood
              donors, recipient families, partner hospitals, and blood banks
              with any queries or platform guidance.
            </p>
            <div className="flex items-center justify-start  p-4">
              <Envelope className="text-[var(--primary-color)] mr-4 w-10 h-10 border p-2 rounded-xl border-[var(--primary-color)]" />
              <span>
                <span className="uppercase text-xs">Email Support</span>
                <Link to="mailto:support@globalblooddonoralliance.com">
                  <h1 className="font-bold">
                    support@globalblooddonoralliance.com
                  </h1>
                </Link>
                <p>
                  For platform inquiries, donor verification, and partnerships.
                </p>
              </span>
            </div>
          </div>
          <div className="p-8 bg-[var(--bg-box-color)] rounded-xl col-span-2">
            <h1>Send us a message</h1>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default contact;
