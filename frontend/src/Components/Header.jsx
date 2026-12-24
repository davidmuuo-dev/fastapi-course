import { useEffect, useState } from "react";
import { useCurrentUser } from "../UserContext.jsx";
import { Button } from "@/components/ui/button";
import { Terminal, Search, CircleX, Menu } from "lucide-react";
import { useNavigate } from "react-router";
import { ThemeToggle } from "./ThemeToggle.jsx";
import { Input } from "@/components/ui/input";
import DataPopup from "./NewPost.jsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.jsx";
export default function Header() {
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
              <div className="flex relative">
                <Input
                  placeholder="Search posts here..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                  }}
                />
                <Button
                  onClick={() => setSearchTerm("")}
                  size="icon"
                  variant="icon"
                  className="absolute top-0 right-0"
                >
                  <CircleX />
                </Button>
              </div>
              <Button
                onClick={() => console.log(searchTerm)}
                disabled={searchTerm === ""}
                variant="outline"
                size="icon"
              >
                <Search />
              </Button>
            </div>
            <div className="sm:hidden">
              <DropdownMenu className="size-fit">
                <DropdownMenuTrigger>
                  render=
                  {
                    <Button className="sm:hidden size-3xl" variant="icon">
                      <Menu />
                    </Button>
                  }
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
                    <DropdownMenuItem>
                      <Button
                        onClick={() => {
                          navigate("/posts");
                        }}
                        variant="ghost"
                      >
                        Home
                      </Button>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Button
                        onClick={() => navigate("/account")}
                        type="button"
                        variant="ghost"
                      >
                        Account
                      </Button>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <DataPopup />
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Button
                        onClick={() => {
                          logout();
                        }}
                        variant="ghost"
                      >
                        Logout
                      </Button>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <ThemeToggle />
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="sm:flex justify-between items-center gap-2 hidden ">
              <Button
                onClick={() => {
                  navigate("/posts");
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
              <DataPopup />
              <Button
                onClick={() => {
                  logout();
                }}
                variant="ghost"
              >
                Logout
              </Button>
              <ThemeToggle />
            </div>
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
