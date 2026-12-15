import { useEffect } from "react";
import { useCurrentUser } from "../UserContext.jsx";
import { Button } from "@/components/ui/button";
import logo1 from "../assets/logo1.jpg";
import { useNavigate } from "react-router";
import { ThemeToggle } from "./ThemeToggle.jsx";

export default function Header({ setNewPostOpen }) {
  const { currentUser, fetchUser, logout } = useCurrentUser();
  const navigate = useNavigate()
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);
  return (
    <header className="flex items-center justify-between border-b border-border">
      <img src={logo1} alt="Company logo" className="size-20 md:size-32 rounded-full" />

      <div className="flex gap-2 p-1">
        {currentUser ? (
          <>
          <Button
              onClick={() => {
                navigate("/");
              }}
             variant="ghost"
            >
              Home
            </Button>
            <Button onClick={()=> navigate("/account")} variant="ghost">{currentUser.email}</Button>
            

            <Button
              onClick={() => setNewPostOpen(true)}
             variant="ghost"
            >
              New Post
            </Button>
            <Button
              onClick={() => {
                logout();
              }}
              variant="ghost"
            >
              Logout
            </Button>
            <ThemeToggle/>
          </>
        ) : (
          <div className="flex gap-2">
            <Button
              onClick={() => {
                navigate("/");
              }}
              variant="ghost"
            >
              Home
            </Button>
            <Button
              onClick={() => (window.location = "/register")}
              variant="ghost"
            >
              Register
            </Button>
            <Button
              onClick={() => (window.location = "/login")}
            variant='ghost'
            >
              Login
            </Button>
            <ThemeToggle/>
          </div>
        )}
      </div>
    </header>
  );
}
