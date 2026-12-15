import { useEffect } from "react";
import { useCurrentUser } from "../UserContext.jsx";
import Button from "./Button.jsx";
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
              className="bg-gray-600 text-gray-100 px-5 py-1"
            >
              Home
            </Button>
            <Button onClick={()=> navigate("/account")} className="text-gray-100 bg-gray-800 p-2">{currentUser.email}</Button>
            

            <Button
              onClick={() => setNewPostOpen(true)}
              className="border-2 border-gray-900 bg-gray-800 backdrop-blur-2xl text-gray-100 px-5 py-1"
            >
              New Post
            </Button>
            <Button
              onClick={() => {
                logout();
              }}
              className="bg-gray-600 text-gray-100 px-5 py-1"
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
              className="bg-gray-600 text-gray-100 px-5 py-1"
            >
              Home
            </Button>
            <Button
              onClick={() => (window.location = "/register")}
              className="border-2 border-gray-900 bg-gray-500 backdrop-blur-2xl text-gray-100 px-5 py-1"
            >
              Register
            </Button>
            <Button
              onClick={() => (window.location = "/login")}
              className="border-2 border-gray-900 text-gray-100 px-5 py-1 bg-gray-500"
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
