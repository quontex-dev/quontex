"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "About", href: "/" },
    { name: "Carrers", href: "/carrers" },
    { name: "Blogs", href: "/blogs" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/Quontex-logo.jpg"
            alt="Quontex Logo"
            width={80}
            height={80}
            className="h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex space-x-8 text-black font-medium text-lg">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-blue-600 transition"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Blog Button (Desktop only) */}
          <Link
            href="/blogs"
            className="hidden md:inline-flex px-6 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold transition"
          >
            Blogs
          </Link>

          {/* Hamburger (Mobile only) */}
          <button
            className="md:hidden text-black"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <nav className="flex flex-col space-y-4 px-6 py-6 text-lg font-medium">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-blue-600 transition"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/blogs"
              onClick={() => setMenuOpen(false)}
              className="inline-flex justify-center px-6 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold transition"
            >
              Blogs
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
