import { useEffect, useState } from "react";
import { useCurrentUser } from "../UserContext.jsx";
import { Button } from "@/components/motion/button/base";
import { Terminal, Search, ArrowRight, CircleX } from "lucide-react";
import { useNavigate } from "react-router";
import { ThemeToggle } from "./ThemeToggle.jsx";
import { Input } from "@/components/motion/input";

export default function Header({ setNewPostOpen }) {
  const { currentUser, fetchUser, logout } = useCurrentUser();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);
  return (
    <header className="flex items-center justify-between border-b border-border">
      <div className="flex items-center gap-0.5">
        <p className="bg-purple-500 rounded-sm">
          <Terminal />
        </p>
        DevLog
      </div>

      <div className="flex gap-2 p-1">
        {currentUser ? (
          <>
            <div className="flex gap-2 items-center justify-center">
              <Input
                placeholder="Search posts here..."
                value={searchTerm}
                onChange={setSearchTerm}
                leftIcon={<Search />}
                rightIcon={
                  <Button
                    onClick={() => setSearchTerm("")}
                    size="icon"
                    variant="outline"
                  >
                    <CircleX />
                  </Button>
                }
              />
              <Button
                onClick={() => console.log(searchTerm)}
                disabled={searchTerm === ""}
                variant="primary"
                size="md"
              >
                Search <ArrowRight />
              </Button>
            </div>
            <Button
              onClick={() => {
                navigate("/");
              }}
              variant="ghost"
            >
              Home
            </Button>
            <Button
              onClick={() => navigate("/account")}
              type="button"
              variant="ghost"
            >
              {currentUser.email}
            </Button>

            <Button onClick={() => setNewPostOpen(true)} variant="ghost">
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
            <ThemeToggle />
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
            <Button onClick={() => navigate("/register")} variant="ghost">
              Register
            </Button>
            <Button onClick={() => navigate("/login")} variant="ghost">
              Login
            </Button>
            <ThemeToggle />
          </div>
        )}
      </div>
    </header>
  );
}
