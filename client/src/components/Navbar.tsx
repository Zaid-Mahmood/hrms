"use client";

import { useState } from "react";
import { Button } from "@mui/material";
import Image from "next/image";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const navLinks = ["Product", "Features", "Pricing", "Customers", "Blog"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="!w-full border-b border-[#e5e7eb] bg-white relative">

      <nav className="mx-auto lg:max-w-[1280px] flex w-full items-center justify-between px-6 sm:px-6 md:px-16 py-[30px]">

        <a href="#" className="flex items-center">
          <Image
            src="/assets/header-img/workonnect-ai.png"
            alt="Workconnect.ai logo"
            width={160}
            height={40}
            className="w-[120px] sm:w-[150px] md:w-[180px]"
            priority
          />
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex flex-1 justify-center">
          <ul className="flex items-center gap-7 text-base text-[#6b7280]">
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-[#111827] transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <Button
            variant="outlined"
            sx={{
              color: "var(--text-black)",
              borderRadius: "9999px",
              border: "2px solid var(--border-secondary)",
              textTransform: "none",
              fontSize: "16px",
              px: 2.5,
              py: 0.8,
              minWidth: "85px",
              "&:hover": {
                border: "2px solid #656565",
                backgroundColor: "white",
              }
            }}
          >
            Login
          </Button>

          <Button
            variant="contained"
            disableElevation
            sx={{
              backgroundColor: "var(--text-black)",
              color: "var(--background-primary)",
              borderRadius: "9999px",
              fontWeight: "500",
              textTransform: "none",
              fontSize: "16px",
              minWidth: "122px",
              "&:hover": {
                background: "linear-gradient(to bottom, #2C2C2C 50%, #000000 50%)",
              },
            }}
          >
            Book a Demo
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <CloseIcon sx={{ fontSize: 28 }} />
          ) : (
            <MenuIcon sx={{ fontSize: 28 }} />
          )}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden w-full bg-white border-t border-[#e5e7eb] transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <ul className="flex flex-col px-4 py-3 text-[14px] text-[#6b7280] text-center">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="block py-3 border-b border-[#f3f4f6] hover:text-[#111827]"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Buttons */}
        <div className="px-4 pb-4 flex flex-col gap-2 sm:hidden">
          <Button
            fullWidth
            variant="outlined"
            sx={{
              borderColor: "#d1d5db",
              color: "#111827",
              backgroundColor: "var(--background-primary)",
              borderRadius: "9999px",
              textTransform: "none",
            }}
          >
            Login
          </Button>

          <Button
            fullWidth
            variant="contained"
            disableElevation
            sx={{
              backgroundColor: "var(--text-black)",
              color: "var(--background-primary)",
              borderRadius: "9999px",
              textTransform: "none",
              "&:hover": {
                background: "linear-gradient(to bottom, #2C2C2C 50%, #000000 50%)",
              },
            }}
          >
            Book a Demo
          </Button>
        </div>
      </div>
    </header>
  );
}