import React, { useEffect } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Chip } from "@heroui/react";
import { CircleFill, Envelope } from "@gravity-ui/icons";
import { Link } from "react-router-dom";
import { BadgeQuestionMarkIcon, MapPin, PhoneCall } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  ArrowsRotateLeft,
  Box,
  ChevronDown,
  CreditCard,
  PlanetEarth,
  Receipt,
  ShoppingBag,
} from "@gravity-ui/icons";
import {Accordion} from "@heroui/react";
import api from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../Authentication/authSlice";
import { setLoader } from "../Authentication/loaderSlice";
import { setHospital } from "../Authentication/hospitalAuthSlice";
import hospitalApi from "../api/hosptialApi";
import ContactSkeleton from "../Skeleton/ContactSkeleton";
import bloodbankApi from "../api/bloodbankApi";
import { setBloodbank } from "../Authentication/bloodbankAuthSlice";

function contact() {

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
            const response = await hospitalApiz.get("/hospital-profile");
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
  

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await api.post("/create-contact", data);
      alert(response.data.message);
      reset();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const items = [
  {
    content:"You can register in minutes by clicking the \"Donate Blood\" button on our homepage. You will be asked to provide your blood group, age verification (18–65 years), basic health eligibility confirmation, and preferred donation district. Once submitted, our regional team sends an instant verification SMS.",
    icon: <BadgeQuestionMarkIcon/>,
    title: "How can I register as a blood donor?",
  },
  {
    content:"For scheduled procedures, submit a Patient Requirement Request with the required hospital name, blood unit count, and patient blood type. For critical or surgical emergencies requiring blood within 2 hours, use our Emergency Blood Request hotline or fast-track emergency dispatch service.",
    icon: <BadgeQuestionMarkIcon />,
    title: "How do I request blood for a patient?",
  },
  {
    content: "All registered donors undergo a multi-tier screening process: phone verification, government-issued photo ID checks, and a standardized medical history questionnaire adhering to NACO and WHO blood donation safety protocols. Donors must observe the mandatory 90-day waiting period between whole blood donations.",
    icon: <BadgeQuestionMarkIcon />,
    title: "How are donors verified?",
  },
  {
    content:
      "Yes. Accredited healthcare institutions, licensed blood banks, and clinical labs can register as Institutional Partners. Institutional accounts gain direct access to our real-time regional donor registry, rapid volunteer dispatch tools, and automated inventory sync integrations.",
    icon: <BadgeQuestionMarkIcon />,
    title: "Can hospitals and blood banks join the platform?",
  },
  {
    content:
      "Log in to your Global Blood Donor Alliance portal dashboard and navigate to \"Profile & Settings\". You can update your contact number, residential city, active donation status (Available, Temporarily Unavailable, or Post-Donation Cooldown), and notification preferences at any time.",
    icon: <BadgeQuestionMarkIcon />,
    title: "How can I update my profile or donation availability?",
  },
  {
    content:
      "The Global Blood Donor Alliance maintains a strict zero-tolerance policy against financial solicitation or fraudulent requests. You can submit an issue through our contact form above by choosing \"Other\" or email compliance@globalblooddonoralliance.org with incident documentation. All reports are investigated within 4 hours.",
    icon: <BadgeQuestionMarkIcon />,
    title: "How can I report an issue or fraudulent donor activity?",
  },
];

  return loader === true ? (
    <ContactSkeleton />
  ) : (
    
    <>
      <Header />
      <main>
        <section className="text-center my-12 mx-4">
          <Chip className="bg-red-950 text-[var(--primary-color)] border border-red-500">
            <CircleFill className="w-2 mr-2" /> Contact Page
          </Chip>
          <h1 className="customFont text-6xl ">We're Here to Help</h1>
          <p className="text-xl my-4 lg:px-100">
            Have a question, need support, or want to learn more about our blood
            donation network? Get in touch with us.
          </p>
        </section>
        <section className="grid lg:grid-cols-3 gap-10 lg:mx-10 my-12">
          <div className="p-8 bg-[var(--bg-box-color)] my-4 lg:my-0 rounded-xl ">
            <h1 className="customFont text-2xl">Get in Touch</h1>
            <p>
              Our dedicated coordination team is available to assist blood
              donors, recipient families, partner hospitals, and blood banks
              with any queries or platform guidance.
            </p>
            <div className="flex items-center justify-start border-[var(--primary-color)] hover:border text-sm my-4 rounded-xl p-4 ">
              <Envelope className="text-[var(--primary-color)] mr-4 w-10 h-10 border p-2 rounded-xl border-[var(--primary-color)]" />
              <span>
                <span className="uppercase text-xs text-gray-400">
                  Email Support
                </span>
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
            <div className="flex items-center justify-start border-[var(--primary-color)] hover:border text-sm my-4 rounded-xl p-4">
              <PhoneCall className="text-[var(--primary-color)] mr-4 w-10 h-10 border p-2 rounded-xl border-[var(--primary-color)]" />
              <span>
                <span className="uppercase text-xs text-gray-400">
                  Phone Support
                </span>
                <Link to="tel:+91 9876543210">
                  <h1 className="font-bold">+91 9876543210</h1>
                </Link>
                <p>
                  Toll-free platform helpline for donors and registered centers.
                </p>
              </span>
            </div>
            <div className="flex items-center justify-start border-[var(--primary-color)] hover:border text-sm my-4 rounded-xl p-4">
              <MapPin className="text-[var(--primary-color)] mr-4 w-10 h-10 border p-2 rounded-xl border-[var(--primary-color)]" />
              <span>
                <span className="uppercase text-xs text-gray-400">
                  Office address
                </span>
                <h1 className="font-bold">Kanpur, Uttar Pradesh, India</h1>
                <p>Alliance Coordination Hub & Regional Blood Logistics</p>
              </span>
            </div>
          </div>
          <div className="p-8 bg-[var(--bg-box-color)] rounded-xl lg:col-span-2">
            <h1 className="customFont text-2xl">Send us a message</h1>
            <p>
              Fill out the form and our team will get back to you within 24
              hours.
            </p>
            <form className="grid lg:grid-cols-2 gap-5" onSubmit={handleSubmit(onSubmit)}>
              <div>
              <label className=" inline-block" htmlFor="fullname">Full Name</label>
                <input type="text" id="fullname" {...register("fullname", { required: true })} />
                {errors.fullname && <small>This field is required</small>}
              </div>
              <div>
              <label className=" inline-block" htmlFor="email">Email Address</label>
                <input type="email" id="email" {...register("email", { required: true })} />
                {errors.email && <small>This field is required</small>}
              </div>
              <div>
              <label className=" inline-block" htmlFor="phone">Mobile No.</label>
                <input type="phone" id="phone" {...register("phone", { required: true })} />
                {errors.phone && <small>This field is required</small>}
              </div>
              <div>
              <label className=" inline-block" htmlFor="user-type">User Type</label>
              <select id="user-type" {...register("userType", {required: true})}>
                <option value="donor">Donor</option>
                <option value="patient">Patient</option>
                <option value="hospital">Hospital</option>
                <option value="bloodBank">Blood Bank</option>
                <option value="other">Other</option>
              </select>
                {errors.userType && <small>This field is required</small>}
              </div>
              <div className="col-span-2">
              <label className=" inline-block" htmlFor="subject">Subject</label>
                <input type="subject" id="subject" {...register("subject", { required: true })} />
                {errors.subject && <small>This field is required</small>}
              </div>
              <div className="col-span-2">
              <label className=" inline-block" htmlFor="message">Subject</label>
              <textarea id="message" {...register("message", {required: true})}></textarea>
                {errors.message && <small>This field is required</small>}
              </div>
              <input type="submit" className="col-span-2" />
            </form>
          </div>
        </section>
        <section className=" text-center my-12 mx-4" >
          <Chip className=" uppercase bg-transparent text-[var(--primary-color)] border border-[var(--primary-color)] my-4">HELP & INFORMATION</Chip>
          <h1 className="customFont text-5xl " id="faq">Frequently Asked Questions</h1>
          <p className="text-sm my-4 lg:px-100">Quick answers to common questions about donation, requests, and our alliance network.</p>
           <Accordion className="w-[50%] mx-auto my-10 ">
            {items.map((item, index) => (
              <Accordion.Item key={index} className="bg-[var(--bg-box-color)] rounded-2xl my-2 ">
                <Accordion.Heading>
                  <Accordion.Trigger className="h-20">
                    {item.icon ? (
                      <span className="me-6 size-4 shrink-0 text-muted ">{item.icon}</span>
                    ) : null}
                    {item.title}
                    <Accordion.Indicator>
                      <ChevronDown />
                    </Accordion.Indicator>
                  </Accordion.Trigger>
                </Accordion.Heading>
                <Accordion.Panel>
                  <Accordion.Body className="text-white text-left">{item.content}</Accordion.Body>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
           </Accordion>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default contact;
