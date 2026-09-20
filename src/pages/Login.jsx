import { Button, IconButton } from "@mui/material";
import React, { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { BiSolidLockAlt } from "react-icons/bi";
import { MdOutlineMailOutline } from "react-icons/md";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const Login = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const navigate = useNavigate()

  const handleSignin = () => {
    if (!email) {
      toast.error("Please enter your email");
      setEmailError(true);
      return;
    } else if (!password) {
      toast.error("Please enter your password");
      setPasswordError(true);
      return;
    } else {
      toast.success("Login successfullyl!")
      setTimeout(() => {
        navigate('/')
      }, 2000)
    }
  };

  return (
    <div className="w-full min-h-screen bg-linear-to-br from-gray-900 to-primary-dark flex items-center justify-center px-8">
      <div className="w-2xl py-10 bg-primary-dark/60 rounded-md shadow-2xl">
        <h2 className="text-center py-4 text-3xl font-semibold text-gray-200 mb-6">
          Welcome to login
        </h2>

        <div className="space-y-4">
          <div className="px-12 space-y-2">
            <div className="flex items-center gap-2 ml-6">
              <MdOutlineMailOutline className="text-white text-xl" />
              <p className="text-base text-white">Email Address</p>
            </div>
            <input
              onChange={(e) => {
                setEmail(e.target.value);
                if (!email) {
                  setEmailError(false);
                }
              }}
              className={`w-full py-3 px-6 border-2  rounded-full  text-base outline-0 shadow ${emailError ? "border-red-500 text-red-500" : "border-primary/80 text-white"}`}
              type="email"
              placeholder="Enter your email address"
            />
          </div>
          <div className="px-12 space-y-2">
            <div className="flex items-center gap-2 ml-6">
              <BiSolidLockAlt className="text-white text-lg" />
              <p className="text-base text-white">Password</p>
            </div>
            <div className="relative">
              <input
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (!password) {
                    setPasswordError(false);
                  }
                }}
                className={`w-full py-3 px-6 border-2  rounded-full  text-base outline-0 shadow ${passwordError ? "border-red-500 text-red-500" : "border-primary/80 text-white"}`}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your name"
              />
              {showPassword ? (
                <AiOutlineEye
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 -translate-1/2 right-4 text-2xl text-white/80 cursor-pointer"
                />
              ) : (
                <AiOutlineEyeInvisible
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 -translate-1/2 right-4 text-2xl text-white/80 cursor-pointer"
                />
              )}
            </div>
          </div>
          <div className="w-full px-12">
            <Button
              onClick={handleSignin}
              variant="outlined"
              sx={{
                py: "12px",
                borderRadius: "100px",
                color: "black",
                borderColor: "var(--color-primary)",
                mt: "16px",
                background: "white",
                fontWeight: "600",
              }}
              className="w-full"
            >
              Sign up
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
