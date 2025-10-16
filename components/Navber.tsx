"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { ModeToggle } from "./Theme-togglebtn";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const navLinks = [
    { href: "#/", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#project", label: "Project" },
    { href: "#contact", label: "Contact" },
  ];

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);

    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
      setIsOpen(false);
    }
  };

  return (
    <nav className="border-b border-neutral-800 backdrop-blur-xl bg-neutral-950/80 px-6 md:px-10 lg:px-20 py-4 sticky top-0 z-50 dark:bg-neutral-950/90">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent group-hover:from-purple-400 group-hover:to-blue-400 transition-all duration-300">
            Raiyan
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex gap-8 items-center">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`text-sm font-medium transition-colors duration-300 relative group uppercase tracking-wide ${
                  activeSection === link.href.substring(1)
                    ? "text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300 ${
                    activeSection === link.href.substring(1)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </a>
            </li>
          ))}
          <li className="flex gap-3 items-center">
            <Button className="bg-white text-black hover:bg-neutral-200 transition-all duration-300 font-medium">
              Get started
            </Button>
            <ModeToggle />
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-3">
          <ModeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white p-2 hover:bg-neutral-800 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100 mt-6" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4 pb-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`block transition-colors duration-300 uppercase tracking-wide text-sm font-medium py-2 px-4 rounded-lg ${
                  activeSection === link.href.substring(1)
                    ? "text-white bg-neutral-800/50"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-800/50"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <Button className="w-full bg-white text-black hover:bg-neutral-200 transition-all duration-300 font-medium">
              Get started
            </Button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
