"use client";
import React from "react";
import ReuseableIcons from "./ui/ReuseableIcons";
import { useTheme } from "next-themes";
import github from "../public/github.png";
import instagram from "../public/instagram.svg";
import linkedin from "../public/linkedin.svg";
import CustomText from "./ui/CustomText";
import TopNavigation from "./ui/TopNavigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
const Header = () => {
  const { setTheme } = useTheme();

  return (
    <header className="flex justify-between w-full border-b bo p-4  sticky top-0  z-50 dark:border-0">
      <div>
        <div className="hidden md:flex border rounded-full px-4 py-1 shadow-lg glass-effect justify-center items-center gap-2 ">
          <span className="bg-green-700 rounded-full p-1 h-1 w-1 animate-pulse"></span>
          <p className="font-semibold">Looking for a talent?</p>
        </div>
        <div className="block md:hidden">
          <TopNavigation />
        </div>
      </div>
      <div className="flex gap-4 items-center justify-center">
        <ReuseableIcons
          alt="github"
          height={25}
          width={25}
          src={github.src}
          link="https://github.com/mahatsumit5"
        />
        <ReuseableIcons
          alt="instagram"
          height={25}
          width={25}
          src={instagram}
          link="https://www.linkedin.com/in/sumit-mahat-9421381a3/"
        />
        <ReuseableIcons
          alt="linkedin"
          height={25}
          width={25}
          src={linkedin}
          link="https://www.linkedin.com/in/sumit-mahat-9421381a3/"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;
