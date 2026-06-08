import { BrowserRouter, Routes, Route } from "react-router-dom";


import Login from "./pages/Login";
import VerifyOtp from "./pages/VerifyOtp";
import CreateProfile from "./pages/psychologist/CreateProfile";
import PsychologistLogin from "./pages/psychologist/PsychologistLogin";
import PsychologistSignUp from "./pages/psychologist/PsychologistSignUp";
import AdminApproval from "./pages/admin/AdminApproval";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import PsychologistDetail from "./pages/psychologist/PsychologistDetail";
import PsychologistDashboard from "./pages/psychologist/PsychologistDashboard";
import PsychologistList from "./pages/psychologist/PsychologistList";
import ManageSlots from "./pages/psychologist/ManageSlots";
import MyAppointments from "./pages/patient/MyAppointments";
import PsychologistAppointments from "./pages/psychologist/PsychologistAppointments";

function App() {

  // const handleSuccess = async (credentialResponse) => {

  //   console.log("Google Response:", credentialResponse.credential);

  //   try {

  //     const response = await axios.post(
  //       "http://localhost:3000/auth/google",
  //       {
  //         token: credentialResponse.credential
  //       }
  //     );

  //     console.log("Google Response :".credential);

  //   } catch (error) {

  //     console.log(error.response?.data || error.message);

  //   }
  // };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
     
        <Route path="/psychologist/login"   element={<PsychologistLogin />} />
        <Route path="/psychologist/signup"  element={<PsychologistSignUp/>} />
        <Route path="/psychologist/profile" element={<CreateProfile />} />
        <Route path="/psychologist/dashboard" element={<PsychologistDashboard/>}/> 
         <Route path="/psychologist/:id" element={<PsychologistDetail/>}/> 
        
        <Route path="/psychologists" element={<PsychologistList/>}/>
       

        <Route path="/admin/approval" element={<AdminApproval/>}/>
        <Route path="/admin/login" element={<AdminLogin/>}/>
        <Route path="/admin/dashboard" element={<AdminDashboard/>}/>

        <Route path="/psychologist/slots" element={<ManageSlots/>}/>
        <Route path="/my-appointments" element={<MyAppointments/>}/>  
        <Route path="/psychologist/appointments" element={<PsychologistAppointments/>}/>      
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;