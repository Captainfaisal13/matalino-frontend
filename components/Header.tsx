"use client";
import BurgerIcon from "@/public/assets/SVGComponents/BurgerIcon";
import WhatsappIcon from "@/public/assets/SVGComponents/WhatsappIcon";
import XIcon from "@/public/assets/SVGComponents/XIcon";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "WhatsApp", href: "https://wa.me/919769873457", external: true },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white bg-opacity-90 border-b-[2px] border-b-[#1a1a1a24] transition-all duration-300">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12 md:h-16 relative">
          {/* Left Nav */}
          <nav className="hidden md:flex space-x-6">
            {navItems.slice(0, 3).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 transition-colors duration-200 hover:text-black px-2 py-1 rounded"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Center Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2 flex-shrink-0">
            <Link
              href="/"
              className="block w-10 h-10 md:w-12 md:h-12 relative group"
            >
              <Image
                src="/assets/images/matalino.png"
                alt="Matalino"
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Right Nav: WhatsApp, Contact */}
          <nav className="hidden md:flex space-x-6">
            <Link
              href={navItems[4].href}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-1 text-green-600 fill-green-600 transition-colors duration-200 hover:text-green-800 px-2 py-1 border border-green-600 rounded hover:bg-green-50"
            >
              <WhatsappIcon />
              WhatsApp
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 transition-colors duration-200 hover:text-black px-2 py-1 rounded"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center focus:outline-none hover:bg-gray-100 rounded transition"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              // Close Icon
              <XIcon />
            ) : (
              // Hamburger Icon
              <BurgerIcon />
            )}
          </button>
          {/* <Link
            href={navItems[4].href}
            target="_blank"
            rel="noopener"
            className="md:hidden text-green-600"
          >
            <WhatsappIcon width="28px" height="28px" />
          </Link> */}
        </div>
      </div>

      {/* Mobile Nav Slide-out */}
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-lg border-r transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden z-[9999]`}
      >
        <div className="flex items-center justify-between px-6 py-2 border-b-[2px] border-b-[#1a1a1a24]">
          <Link href="/" className="block w-10 h-10 relative">
            <Image
              src="/assets/images/matalino.png"
              alt="Matalino"
              fill
              className="object-contain"
            />
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close"
            className="text-gray-500 hover:text-gray-900 transition"
          >
            <XIcon width="16px" height="16px" />
          </button>
        </div>
        <nav className="flex flex-col gap-2 mt-2 px-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener" : undefined}
              className={`block py-2 px-2 rounded text-lg transition-colors ${
                item.name === "WhatsApp"
                  ? "text-green-600 hover:text-green-800"
                  : "text-gray-700 hover:text-black"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-[2px] z-[9998]"
          onClick={() => setIsOpen(false)}
        />
      )}
    </header>
  );
}
