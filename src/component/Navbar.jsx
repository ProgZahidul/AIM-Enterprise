import { useState } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import AIMLogo from "../assets/AIMLogo.svg";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "#about" },
  { name: "Services", path: "#services" },
  { name: "Projects", path: "#projects" },
  { name: "Contact", path: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">


<div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full">
  <img
    src={AIMLogo}
    alt="AIM Logo"
    className="h-full w-full object-cover"
  />
</div>

          <div>
            <h2 className="text-xl font-bold text-gray-900">
             <span className="text-orange-500">AIM </span>ENTERPRISE
            </h2>
            <p className="-mt-1 text-xs tracking-widest text-gray-500">
              Your Co-Operation Our Success
            </p>
          </div>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="relative font-medium text-gray-700 transition hover:text-blue-500 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-orange-500 after:transition-all hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <button className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600">
            Get Quote
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-3xl text-gray-700 lg:hidden"
        >
          {isOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden bg-white transition-all duration-300 lg:hidden ${
          isOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="space-y-4 px-6 py-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium text-gray-700 transition hover:text-blue-500"
            >
              {link.name}
            </a>
          ))}

          <button className="mt-4 w-full rounded-lg bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600">
            Get Quote
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;