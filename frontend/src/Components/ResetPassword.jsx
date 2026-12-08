import { useRef, useState } from "react";
import Button from "./Button";
import { useNavigate, useSearchParams } from "react-router";
import mainApi from "../APIs";
export default function ResetPassword() {
  const [newPassword, setNewPassword] = useState();
  const [confirmPassword, setConfirmPassword] = useState("");
  const [searchParams] = useSearchParams();
  const submitBtn = useRef(null);
  const navigate = useNavigate();
  const handleResetPassword = async (e) => {
    e.preventDefault();
    const token = searchParams.get("token");
    if (!token) {
      console.log("No token in the url");
      submitBtn.current.disable = true;
    }
    if (newPassword != confirmPassword) {
      console.log("Password does not match");
    } else {
      submitBtn.current.disabled = true;
      submitBtn.current.textContent = "Resetting...";
    }
    try {
      const response = await mainApi.post("/users/reset-password", {
        token: token,
        new_password: newPassword,
      });
      if (response.status == 200) {
        console.log(
          "Password Reset Successfully. You can now login using your new Password",
        );
        navigate("/login");
      }
      console.log(response);
    } catch (error) {
      console.log(error.response?.data);
    } finally {
      submitBtn.current.disabled = false;
      submitBtn.current.textContent = "Reset Password";
    }
  };
  return (
    <div>
      <div className="text-gray-50 size-screen flex justify-center items-center ">
        <div className="flex bg-gray-600 flex-col p-5  rounded-lg mt-10 w-[95%] md:w-150 lg:max-w-250">
          <div className="w-[80%] max-w-180 flex flex-col m-auto gap-5 ">
            <p className="text-2xl font-semibold">Reset your password</p>
            <div className="flex flex-col w-full gap-1">
              <label htmlFor="new_password" className="text-lg">
                New Password
              </label>
              <input
                type="password"
                name="new_password"
                className="bg-gray-700 rounded-lg p-3 outline-0  text-gray-50"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={8}
              />
              <label htmlFor="confirm_password" className="text-lg">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirm_password"
                className="bg-gray-700 rounded-lg p-3 outline-0  text-gray-50"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={8}
              />
              <p
                className={
                  newPassword === confirmPassword
                    ? "text-xs text-green-500"
                    : "text-xs text-red-500"
                }
              >
                {newPassword === confirmPassword
                  ? "Password matches"
                  : "Password does not match."}
              </p>
            </div>
            <div className="w-full flex justify-between">
              <Button
                type="button"
                className="bg-sky-500 rounded-lg p-2 w-[40%] "
              >
                Cancel
              </Button>

              <button
                onClick={handleResetPassword}
                type="submit"
                className="bg-sky-500 rounded-lg p-2 w-[40%] "
                ref={submitBtn}
              >
                Reset Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
