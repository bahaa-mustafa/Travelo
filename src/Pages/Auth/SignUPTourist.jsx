import "../auth.css";
import AuthBreadCrumb from "./components/AuthBreadCrumb";
import { Logo } from "./components/Logo";

import { AuthContainer } from "./components/AuthContainer";
import SideImg from "./components/SideImg";
import SignUpTouristForm from "./components/forms/SignUpTouristForm";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";


export default function SignUPTourist() {
  const{isAuth} = useAuth()
  if(isAuth){
    return <Navigate to="/" replace />;
  }
  return (
    <AuthContainer>
      <div className="flex justify-center gap-5 xl:gap-50">
        <div className="flex flex-col gap-5 w-100 max-w-full">
          <div className="pt-4 flex justify-between items-center">
            <Logo />
            <Link to={"/"} className="text-gray-500 font-semibold hover:text-gray-600">Back to Home</Link>
            {/* <AuthBreadCrumb userType={"tourist"} /> */}
          </div>
          <SignUpTouristForm />
        </div>
        <SideImg />
      </div>
    </AuthContainer>
  );
}
