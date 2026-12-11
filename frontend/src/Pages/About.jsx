import { Card } from "@heroui/react";
import React, { useEffect } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../Authentication/authSlice";
import { setHospital } from "../Authentication/hospitalAuthSlice";
import { setLoader } from "../Authentication/loaderSlice";
import { AboutSkeleton } from "../Skeleton/AboutSkeleton";
import api from "../api/api";
import hospitalApi from "../api/hosptialApi";
import {
  Droplets,
  Heart,
  Hospital,
  Lock,
  MapPin,
  Search,
  Siren,
  User,
  Verified,
  Zap,
} from "lucide-react";
import bloodbankApi from "../api/bloodbankApi";
import { setBloodbank } from "../Authentication/bloodbankAuthSlice";

function About() {
  const user = useSelector((state) => state.user.value);
  const hospital = useSelector((state) => state.hospital.value);
  const bloodbank = useSelector((state) => state.bloodbank.value);
  const loader = useSelector((state) => state.loader.value);
  const role = localStorage.getItem("role");

  const dispatch = useDispatch();

  useEffect(() => {
    if (role === "User") {
      const getProfile = async () => {
        try {
          const response = await api.get("/profile");
          dispatch(setUser(response.data.user));
        } catch (error) {
          dispatch(setUser(null));
        } finally {
          dispatch(setLoader(false));
        }
      };
      getProfile();
    } else if (role === "Hospital") {
      const getHospitalProfile = async () => {
        try {
          const response = await hospitalApi.get("/hospital-profile");
          dispatch(setHospital(response.data.hospital));
        } catch (error) {
          dispatch(setHospital(null));
        } finally {
          dispatch(setLoader(false));
        }
      };

      getHospitalProfile();
    } else if (role === "Bloodbank") {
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
    }
  }, [dispatch]);

  return loader === true ? (
    <AboutSkeleton />
  ) : (
    <>
      <Header />
      {/* Why Chooose Section */}
      <div
        className="whyChoose my-10 py-10 flex justify-center items-center flex-col"
        data-aos="fade-up"
      >
        <p className="rounded-2xl border-[var(--primary-color)] border inline-block py-1 px-4 bg-red-950 text-[var(--primary-color)] font-bold">
          Why Choose Global Blood Donor Alliance?
        </p>
        <h1 className="text-2xl  md:text-5xl md:w-[60%] text-center my-8">
          Connecting Lives
          <span className="text-[var(--primary-color)]">Through Trust,</span>
          Speed, and Technology
        </h1>
        <p className="md:w-[60%] text-center">
          We make blood donation faster, safer, and more accessible by bringing
          donors, recipients, hospitals, and blood banks together on one
          reliable platform.
        </p>
        <div className=" md:mx-auto md:w-[80%] md:grid md:grid-cols-2 lg:grid-cols-3">
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <Droplets size={60} className="text-[var(--primary-color)]" />

            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Verified Donor Network
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Every donor profile is verified to help ensure safe and
                trustworthy blood donations.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <Zap size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Fast Blood Search
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Find compatible blood donors quickly based on blood group and
                location.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <Siren size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Emergency Blood Requests
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Send urgent blood requests and instantly notify nearby eligible
                donors.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <Hospital size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Hospital & Blood Bank Integration
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Connect with registered hospitals and blood banks for better
                coordination during emergencies.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <MapPin size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Smart Location Matching
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Locate nearby donors to reduce response time when every minute
                matters.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-box-color)] rounded-2xl m-6 ">
            <Lock size={60} className="text-[var(--primary-color)]" />
            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)]">
                Secure & Private
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] ">
                Your personal information is protected with secure
                authentication and privacy measures.
              </Card.Description>
            </Card.Header>
          </Card>
        </div>
      </div>

      {/* How lt works */}
      <div
        className="how-it-works my-10 py-10 flex justify-center items-center flex-col"
        data-aos="fade-up"
      >
        <p className="rounded-2xl border-[var(--primary-color)] border inline-block py-1 px-4 bg-red-950 text-[var(--primary-color)] font-bold">
          How it works
        </p>
        <h1></h1>
        <h1 className="text-2xl md:text-5xl md:w-[60%] text-center m-8">
          A Simple Process to
          <span className="text-[var(--primary-color)] "> Save Lives</span>
        </h1>
        <p className="md:w-[60%] text-center mx-4">
          Whether you're donating blood or searching for a donor, our platform
          makes the process quick, secure, and hassle-free.
        </p>
        <div className="how-it-works-card relative md:mx-auto lg:w-[80%] md:grid md:grid-cols-4 after:content-[''] after:absolute after:h-[80%] md:after:h-[2px] md:after:w-[80%] after:w-[2px] after:bg-[var(--primary-color)] md:after:left-[10%] after:left-[50%] md:after:top-[30%] after:top-[10%] ">
          <Card className=" p-6 bg-[var(--bg-color)] md:bg-transparent m-10 md:m-6 flex justify-center items-center">
            <User
              size={150}
              className="bg-[var(--bg-box-color)] p-6 rounded-full text-[var(--primary-color)]"
            />

            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)] text-center">
                Register
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] text-center ">
                Create your free account with your blood group and location in
                under a minute.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-color)] md:bg-transparent m-10 md:m-6 flex justify-center items-center">
            <Verified
              size={150}
              className="bg-[var(--bg-box-color)] p-6 rounded-full text-[var(--primary-color)]"
            />

            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)] text-center">
                Verify Your Account
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] text-center ">
                Confirm your identity and health eligibility to earn your
                verified donor badge.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-color)] md:bg-transparent m-10 md:m-6 flex justify-center items-center">
            <Search
              size={150}
              className="bg-[var(--bg-box-color)] p-6 rounded-full text-[var(--primary-color)]"
            />

            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)] text-center">
                Search or Donate Blood
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] text-center ">
                Find available donors nearby or respond to requests when you are
                eligible to give.
              </Card.Description>
            </Card.Header>
          </Card>
          <Card className=" p-6 bg-[var(--bg-color)] md:bg-transparent m-10 md:m-6 flex justify-center items-center">
            <Heart
              size={150}
              className="bg-[var(--bg-box-color)] p-6 rounded-full text-[var(--primary-color)]"
            />

            <Card.Header>
              <Card.Title className="text-xl my-6 text-[var(--text-color)] text-center">
                Save Lives
              </Card.Title>
              <Card.Description className="text-[var(--text-color)] text-center ">
                Complete the donation and track the real impact your
                contribution has made.
              </Card.Description>
            </Card.Header>
          </Card>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;
