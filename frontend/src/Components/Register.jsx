import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";
import mainApi from "../APIs";
import { getError } from "./utils/getError";
import { ArrowRight, Eye } from "lucide-react";
import { EyeOff } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import DevLog from "./DevLog";
import { ThemeToggle } from "./ThemeToggle";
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
    <div className="mt-10 flex justify-center items-center bg-background text-foreground">
      <Card className="w-full max-w-[70%] sm:max-w-sm relative">
        <div className="absolute top-2 right-2"><ThemeToggle/></div>
        <CardHeader className="w-full flex flex-col items-center">
          <DevLog/>
          <CardTitle className='text-4xl mt-6 text-center'>Join us.</CardTitle>
          <CardDescription  className='text-center'>
            Create an account to write posts, save bookmarks, and join discussions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={newUser} onSubmit={handleRegister}>
            <FieldGroup>
              <Field>
                <FieldLabel>Username</FieldLabel>
                <Input type="text" name="username" placeholder="Username..." />
              </Field>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input
                  type="email"
                  name="email"
                  placeholder="email@example.com"
                />
              </Field>
              <Field>
                <FieldLabel>Password</FieldLabel>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Pasword..."
                    className="grow"
                    value={password}
                    minLength={8}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <Button
                    type="button"
                    variant="icon"
                    className="absolute right-0 top-0"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {" "}
                    {showPassword ? (
                      <EyeOff className="text-2xl" />
                    ) : (
                      <Eye className="text-2xl" />
                    )}
                  </Button>
                </div>
              </Field>
              <Field>
                <FieldLabel>Confirm password</FieldLabel>
                <div className="relative">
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
                  <Button
                    type="button"
                    variant="icon"
                    className="absolute right-0 top-0"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="text-2xl" />
                    ) : (
                      <Eye className="text-2xl" />
                    )}
                  </Button>
                </div>
              </Field>
            </FieldGroup>
            <div>
              {isFocused && (
                <p
                  className={
                    password === confirmPassword
                      ? "text-success"
                      : "text-destructive"
                  }
                >
                  {password === confirmPassword
                    ? "Password matches"
                    : "Password does not match."}
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-col">
              <div className="flex justify-between w-full">
                <Button
                  onClick={() => navigate("/")}
                  type="button"
                  variant="outline"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={
                    !confirmPassword ||
                    password !== confirmPassword ||
                    password.length < 8
                  }
                >
                  Create <ArrowRight/>
                </Button>
              </div>
              <CardAction>
                <Link to='/login'  className="inline-block text-sm underline-offset-4 hover:underline mt-1">
                  Already have an account?
                </Link>
              </CardAction>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
