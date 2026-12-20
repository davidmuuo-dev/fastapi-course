import {
  ArrowRight,
  CloudLightning,
  Menu,
  Settings,
  SquareChevronDown,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/motion/dropdown-menu";
import { Link } from "react-router";
import { ThemeToggle } from "./ThemeToggle";
import image1 from '../assets/image-1.jpg'
import image2 from '../assets/image-2.jpg'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
export default function LandingPage() {
  return (
    <div>
      <div className="flex  justify-around m-auto items-baseline w-[96%] sm:[75%] sm:max-w-350">
        <div className="flex items-center gap-0.4 text-xs sm:text-lg">
          <p className="bg-purple-500 rounded-xs">
            <Terminal className="sm:size-7 size-3" />
          </p>
          DevLog
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button className="sm:hidden" variant="icon">
              <Menu />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
            <DropdownMenuItem>
              <Link to="/login" className="size-full">
                Login
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link to="/register" className="size-full">
                Register
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link to="/posts" className="size-full">
                Posts
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="sm:flex justify-between items-center gap-2 hidden ">
          <Button variant="ghost">
            <Link to="/login">Login</Link>
          </Button>
          <Button variant="ghost">
            <Link to="/register">Register</Link>
          </Button>
          <Button variant="ghost">
            <Link to="/posts">Posts</Link>
          </Button>
          <Button variant="ghost">
            <Link to="/authors">Authors</Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
      <div className="flex flex-col items-center mt-10">
        <p className="text-5xl font-semibold  font-sans tracking-wide max-w-[25ch] text-center ">
          The Developer Blog Platform, Built Fast.
        </p>
        <p className="text-muted-foreground text-xl max-w-[55ch] text-center my-5">
          A lighting fast,backend powered blogging ecosystem for developers and
          creators. Built with FastAPI.
        </p>
        <div className="flex gap-5 my-5">
          <Button variant="default" size="lg">
            Explore Posts <ArrowRight />
          </Button>
          <Button variant="secondary" size="lg">
            Start writting
          </Button>
        </div>
        <div className="grid grid-cols-2 w-[95%] gap-5 h-fit sm:grid-cols-3 md:grid-cols-4 md:w-[95%] lg:w-[70%] p-7 sm:w-[75%] sm:p-10">
          <Card size="sm">
            <CardHeader>
              <CloudLightning />
              <CardTitle>Lightning Fast Perfomance</CardTitle>
              <CardDescription>
                Built on high perfomance frameworks with instant static
                generation and edge delivery.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card size="sm">
            <CardHeader>
              <Settings />
              <CardTitle>API-First Architecture.</CardTitle>
              <CardDescription>
                Expose endpoints, fetch data via GraphQL or REST and intergrate
                with any frontend stack
              </CardDescription>
            </CardHeader>
          </Card>
          <Card size="sm">
            <CardHeader>
              <SquareChevronDown />
              <CardTitle>Markdown Ready.</CardTitle>
              <CardDescription>
                Write posts in standard Markdown with syntax highlighting,code
                blocks, and rich media embeding.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card size="sm">
            <CardHeader>
              <TrendingUp />
              <CardTitle>Developer Analytics.</CardTitle>
              <CardDescription>
                Track rrads, engagements,refferal analytics and view metrics
                directly from your dashboard.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
        <div className="grid grid-cols-2 w-[90%] ">
            <div>
                <p>Featured Posts</p>
            <p>
              Trending insights and engineering articles from software
              developers.
            </p>
            </div>

            <div>
                <img src={image1} alt="FastAPI" className="object-cover rounded-2xl w-50" />
                <div>
                    
                </div>
            </div>
         
        </div>
      </div>
    </div>
  );
}
