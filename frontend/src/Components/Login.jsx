import { useRef, useState } from "react";
import Button from "./Button";
import { Link, useNavigate } from "react-router";
import mainApi from "../APIs.jsx";
import { useCurrentUser } from "../UserContext.jsx";
import { getError } from "./utils/getError.js";
import { GoEye } from "react-icons/go";
import { GoEyeClosed } from "react-icons/go";
export default function Login({
  setOpenMessageModal,
  setStateMessage,
  setState,
}) {
  const loginForm = useRef(null);
  const { fetchUser } = useCurrentUser();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState("");
  const [email,setEmail] = useState("")
  async function handleLogin(e) {
    e.preventDefault();

    try {
      const form_data = new FormData(loginForm.current);
      const response = await mainApi.post("/users/token", form_data);
      if (response.status == 200) {
        localStorage.setItem("access_token", response.data.access_token);
        setOpenMessageModal(true);
        setStateMessage("Login successful");
        setState("success");
        fetchUser();
        navigate("/");
        //setOpenMessageModal(false);
      }
    } catch (error) {
      const errorMessage = getError(error);
      setStateMessage(errorMessage);
      setState("error");
      setOpenMessageModal(true);
    }
  }
  return (
    <>
      <div className="size-full flex justify-center items-center ">
        <form
          onSubmit={handleLogin}
          ref={loginForm}
          className="flex flex-col w-[80%] md:w-[40%] lg:w-[30%] gap-5 mt-30  bg-gray-700 rounded-md shadow-2xl shadow-gray-800 p-4"
        >
          <p className="text-gray-100">Login to continue.</p>
          <Input type="email" name="username" placeholder="Email..." value={email} onChange={(e) => setEmail(e.target.value)} required ref={email} />
          <div className="flex justify-between items-center border border-gray-300 rounded-lg  bg-gray-400">
            <Input
              className="grow"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Pasword..."
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />{" "}
            <button
              className="pr-1"
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {" "}
              {showPassword ? (
                <GoEyeClosed className="text-2xl" />
              ) : (
                <GoEye className="text-2xl" />
              )}
            </button>
          </div>
          <div className="flex justify-between p-2">
            <Button
              onClick={() => navigate("/")}
              className="bg-gray-500 px-3 py-1"
              type="button"
            >
              Cancel
            </Button>
            <button className="bg-sky-500 px-3 py-1 disabled:bg-sky-500/30 rounded-lg" type="submit" disabled={password.length < 8 || email == ''}>
              Submit
            </button>
          </div>
          <p className="text-gray-100">
            Don't have an account?{" "}
            <Link className="underline text-blue-500" to="/register">
              Register
            </Link>{" "}
          </p>
          <p className="text-gray-100">
            Forgot Password?{" "}
            <Link className="underline text-blue-500" to="/forgot-password">
              Reset Password
            </Link>{" "}
          </p>
        </form>
      </div>
    </>
  );
}

function Input({ type, name, placeholder, value, onChange, className }) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required
      className={`outline-none  rounded-lg p-2 bg-gray-400 ${className} `}
    />
  );
}
