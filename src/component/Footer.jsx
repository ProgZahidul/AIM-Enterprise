const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-gray-800 pb-8 md:flex-row">
          {/* Company */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white">
              AIM <span className="text-orange-500">ENTERPRISE</span>
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6">
              First-Class Government Contractor & Supplier Company.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#home" className="transition hover:text-orange-500">
              Home
            </a>
            <a href="#about" className="transition hover:text-orange-500">
              About
            </a>
            <a href="#services" className="transition hover:text-orange-500">
              Services
            </a>
            <a href="#contact" className="transition hover:text-orange-500">
              Contact
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-sm md:flex-row">
          <p>
            © {new Date().getFullYear()} AIM Enterprise. All rights reserved.
          </p>

          <p>
            Designed & Developed by{" "}
            <a
              href="https://www.linkedin.com/in/prog-zahidul"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-orange-500 transition hover:text-orange-400 hover:underline"
            >
              ProgZahidul
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;