import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";
import mainApi from "../APIs.jsx";
import { useCurrentUser } from "../UserContext.jsx";
import { getError } from "./utils/getError.js";
import { GoEye } from "react-icons/go";
import { GoEyeClosed } from "react-icons/go";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldLabel, FieldGroup } from "@/components/ui/field";
import DevLog from "./DevLog.jsx";
import { ArrowRight } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle.jsx";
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
  const [email, setEmail] = useState("");
  async function handleLogin(e) {
    e.preventDefault();

    try {
      const form_data = new FormData(loginForm.current);
      const response = await mainApi.post("/users/token", form_data);
      if (response.status == 200) {
        localStorage.setItem("access_token", response.data.access_token);
        setOpenMessageModal(true);
        setStateMessage("Login successful");
        setState("basic");
        fetchUser();
        navigate("/posts");
        //setOpenMessageModal(false);
      }
    } catch (error) {
      const errorMessage = getError(error);
      setStateMessage(errorMessage);
      setState("destructive");
      setOpenMessageModal(true);
    }
  }
  return (
    <div className="mt-10 flex justify-center items-center bg-background text-foreground">
      <Card className="w-full max-w-[70%] sm:max-w-sm relative">
        <div className="absolute top-2 right-2"><ThemeToggle/></div>
        <CardHeader className="w-full flex flex-col items-center">
          <DevLog/>
          <CardTitle className='text-4xl mt-6 text-center'>Welcome back.</CardTitle>
          <CardDescription className=' text-center'>
            Log in to write posts, save bookmarks, and join discussions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} ref={loginForm}>
            <FieldGroup>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input
                  type="email"
                  name="username"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  ref={email}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel>Password</FieldLabel>
                  <Link
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    to="/forgot-password"
                  >
                    Forgot Password ?
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    className="grow"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Pasword..."
                    value={password}
                    required
                    onChange={(e) => setPassword(e.target.value)}
                  />{" "}
                  <Button
                    variant="icon"
                    type="button"
                    className="absolute right-0 top-0"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {" "}
                    {showPassword ? (
                      <GoEyeClosed className="text-2xl" />
                    ) : (
                      <GoEye className="text-2xl" />
                    )}
                  </Button>
                </div>
              </Field>
            </FieldGroup>

            <div className="mt-3">
              <div className="flex flex-col w-full">
                <div className="flex justify-between p-2">
                  <Button
                    onClick={() => navigate("/")}
                    variant="outline"
                    type="button"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="default"
                    disabled={password.length < 8 || email == ""}
                  >
                    Login <ArrowRight/>
                  </Button>
                </div>
                <CardAction>
                  <Link
                    to="/register"
                    className="inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Don't have an account?
                  </Link>
                </CardAction>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
