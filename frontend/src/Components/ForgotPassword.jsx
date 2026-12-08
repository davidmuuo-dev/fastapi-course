import { useRef } from "react";
import Button from "./Button";
import { Link } from "react-router";
import mainApi from "../APIs";
export default function ForgotPassword() {
  const passwordResetForm = useRef(null)
  const handlePasswordReset = async (e) => {
    e.preventDefault()
    const formData = new FormData(passwordResetForm.current)
    const request_data = Object.fromEntries(formData.entries())
    try {
      const response = await mainApi.post("/users/forgot-password",request_data)
       console.log((response).data)
    } catch (error) {
      console.log(error)
    }
   
  }
  return (
    <div className="text-gray-50 size-screen flex justify-center items-center ">
      <form ref={passwordResetForm} onSubmit={handlePasswordReset} className="flex bg-gray-600 flex-col p-5  rounded-lg mt-10 w-[95%] md:w-150 lg:max-w-250">
        <div className="w-[80%] max-w-180 flex flex-col m-auto gap-5 ">
          <p className="text-2xl font-semibold">Reset your password</p>
          <div className="flex flex-col w-full gap-1">
            <label htmlFor="email" className="text-lg">
              Email
            </label>
            <input
              type="email"
              name="email"
              className="bg-gray-700 rounded-lg p-3 outline-0  text-gray-50"
            />
          </div>
          <Button type='submit' className="bg-sky-500 rounded-lg p-2 ">Get Link</Button>
          <p className="text-gray-50">
            Remember your Password?{" "}
            <Link className="underline text-blue-500" to="/login">
              Login
            </Link>{" "}
          </p>
        </div>
      </form>
    </div>
  );
}
