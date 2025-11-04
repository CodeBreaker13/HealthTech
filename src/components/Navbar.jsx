import React from 'react';
import { useState } from "react";

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("home");

  const navLinks = [
    { id, label,
    { id, label,
    { id, label,
    { id, label,
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-border/50" style={{ background)' }}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-3xl font-bold text-foreground tracking-tight">
            Pro<span className="text-primary">Teen</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveLink(link.id)}
                className={`relative text-foreground/90 hover
                  after
                  after
                  hover
                  ${activeLink === link.id ? 'text-primary after
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
