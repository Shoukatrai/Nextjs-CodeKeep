"use client";
import { useState } from "react";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <Link href="/">
              <span className="font-bold text-xl cursor-pointer">CodeKeep</span>
            </Link>
          </div>

          <div className="hidden md:flex">
            <Link href="/snippets/new">
              <Button variant="outline" className="text-white bg-gray-800 ">
                New
              </Button>
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="focus:outline-none">
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-800 px-2 py-2">
          <Link href="/snippets/new">
            <Button variant="outline" className="w-full">
              New
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
