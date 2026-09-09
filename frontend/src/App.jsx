import { Route, Routes } from "react-router-dom";
import SplashScreen from "./Components/SplashScreen";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/contact";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Terms from "./Pages/Terms";
import Policy from "./Pages/Policy";
import SearchDonor from "./Pages/SearchDonor";
import Hospital from "./Pages/Hospital";
import SearchBloodBank from "./Pages/SearchBloodBank";
import UserProfileInformation from "./Pages/Dashboard/User/UserProfileInformation";
import UserMedicalInformation from "./Pages/Dashboard/User/UserMedicalInformation";
import UserAddressDetails from "./Pages/Dashboard/User/UserAddressDetails";
import CurrentBloodRequest from "./Pages/Dashboard/User/CurrentBloodRequest";
import DonorAvailabilityAndPreferences from "./Pages/Dashboard/User/DonorAvailabilityAndPreferences";
import DonationHistory from "./Pages/Dashboard/User/DonationHistory";
import UserRequestHistory from "./Pages/Dashboard/User/UserRequestHistory";
import DonationRequest from "./Pages/Dashboard/User/DonationRequest";
import Notifications from "./Pages/Dashboard/User/Notifications";
import NotFound from "./Pages/NotFound";

function App() {
  return (
    <>
    <Routes>
      <Route path="/registration" element={<Register/>}/>
      <Route path="/user-login" element={<Login/>}/>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/terms-and-conditions" element={<Terms/>}/>
      <Route path="/privacy-policy" element={<Policy/>}/>
      <Route path="/search-hospital" element={<Hospital/>}/>
      <Route path="/search-donor" element={<SearchDonor/>}/>
      <Route path="/search-blood-bank" element={<SearchBloodBank/>}/>

      <Route path="/manage-profile/user-profile-informarion" element={<UserProfileInformation/>}/>
      <Route path="/manage-profile/user-medical-information" element={<UserMedicalInformation/>}/>
      <Route path="/manage-profile/user-address-details" element={<UserAddressDetails/>}/>
      <Route path="/manage-profile/current-blood-request" element={<CurrentBloodRequest/>}/>
      <Route path="/manage-profile/donor-availability-and-preference" element={<DonorAvailabilityAndPreferences/>}/>
      <Route path="/manage-profile/donation-history" element={<DonationHistory/>}/>
      <Route path="/manage-profile/request-history" element={<UserRequestHistory/>}/>
      <Route path="/manage-profile/donation-request" element={<DonationRequest/>}/>
      <Route path="/manage-profile/notifications" element={<Notifications/>}/>
      <Route path="*" element={<NotFound/>}/>
      
    </Routes>
    </>
  );
}

export default App;
