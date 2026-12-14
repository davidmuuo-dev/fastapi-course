import { useRef, useState } from "react";
import Button from "./Button";
import { Link, useNavigate } from "react-router";
import mainApi from "../APIs";
import { getError } from "./utils/getError";
import { GoEye } from "react-icons/go";
import { GoEyeClosed } from "react-icons/go";
export default function Register({
  setStateMessage,
  setOpenMessageModal,
  setState,
}) {
  const newUser = useRef(null);
  const navigate = useNavigate();
  const [password, setPassword] = useState();
  const [confirmPassword, setConfirmPassword] = useState();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState();
  const [showConfirmPassword, setShowConfirmPassword] = useState();
  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      throw new Error("Your password must match.");
    }
    const form_data = new FormData(newUser.current);
    const userData = Object.fromEntries(form_data.entries());
    try {
      const response = await mainApi.post("/users", userData);
      if (response.status == 201) {
        setState("success");
        setStateMessage(`Account Registered Succesfully`);
        setOpenMessageModal(true);
        navigate("/login");
      } else {
        console.log(response);
      }
    } catch (error) {
      const errorMessage = getError(error);
      setStateMessage(errorMessage);
      setState("error");
      setOpenMessageModal(true);
    }
  };
  return (
    <>
      <div className="size-full flex justify-center items-center">
        <form
          ref={newUser}
          onSubmit={handleRegister}
          className="flex flex-col w-[80%] md:w-[40%] lg:w-[30%] gap-5 mt-30  bg-gray-700 rounded-md shadow-2xl shadow-gray-800 p-4"
        >
          <p className="text-gray-100"> Create an account with us.</p>
          <Input type="text" name="username" placeholder="Username..." v />
          <Input type="email" name="email" placeholder="Email..." />
          <div className="flex justify-between items-center border border-gray-300 rounded-lg  bg-gray-400">
            <Input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Pasword..."
              className="grow"
              value={password}
              minLength={8}
              onChange={(e) => setPassword(e.target.value)}
            />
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
          <div className="flex justify-between items-center border border-gray-300 rounded-lg  bg-gray-400">
            {" "}
            <Input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Pasword..."
              className="grow"
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onFocus={() => setIsFocused(true)}
            />{" "}
            <button
              className="pr-1"
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              {" "}
              {showConfirmPassword ? (
                <GoEyeClosed className="text-2xl" />
              ) : (
                <GoEye className="text-2xl" />
              )}
            </button>
          </div>
          <div>
            {isFocused && (
              <p
                className={
                  password === confirmPassword
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {password === confirmPassword
                  ? "Password matches"
                  : "Password does not match."}
              </p>
            )}
          </div>
          <div className="flex justify-between p-2">
            <Button
              onClick={() => navigate("/")}
              className="bg-gray-500  px-3 py-1"
              type="button"
            >
              Cancel
            </Button>
            <button
              className="bg-sky-400 px-3 py-1 rounded-lg disabled:bg-sky-500/30"
              type="submit"
              disabled={
                !confirmPassword ||
                password !== confirmPassword ||
                password.length < 8
              }
            >
              Submit
            </button>
          </div>
          <p className="text-gray-100">
            Already have an account?{" "}
            <Link className="underline text-blue-500" to="/login">
              Login
            </Link>{" "}
          </p>
        </form>
      </div>
    </>
  );
}

function Input({
  type,
  name,
  placeholder,
  value,
  onChange,
  onFocus,
  className,
  minLength,
}) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required
      minLength={minLength}
      onFocus={onFocus}
      className={`outline-none  rounded-lg p-2 bg-gray-400 ${className}`}
    />
  );
}
