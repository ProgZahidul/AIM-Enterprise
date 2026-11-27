
import {
  FaLinkedinIn,
  FaEnvelope,
  FaWhatsapp,
  FaArrowUpRightFromSquare,
  FaUsers,
} from "react-icons/fa6";

import proprietorImage from "../assets/team/proprietor.jpg";
import engineerImage from "../assets/team/engineer.jpg";
import projectManagerImage from "../assets/team/project-manager.jpg";
import projectengineerImage from "../assets/team/projectengineer.jpg";

const team = [
  {
    id: 1,
    name: "MD. Abdul Baset (Milon)",
    designation: "Proprietor",
    image: proprietorImage,
    linkedin: "#",
    email: "bdaimenterprise@gmail.com",
    phone: "+8801716058965",
    number: "01",
  },
  {
    id: 2,
    name: "Md. Nazmul Huda Bhuiyan",
    designation: "Chief Engineer",
    image: engineerImage,
    linkedin: "#",
    email: "bdaimenterprise@gmail.com",
    phone: "+8801711258615",
    number: "02",
  },
  {
    id: 3,
    name: "Biplab Kumar",
    designation: "Project Manager",
    image: projectManagerImage,
    linkedin: "#",
    email: "bdaimenterprise@gmail.com",
    phone: "+8801716058965",
    number: "03",
  },
  {
    id: 4,
    name: "Sayed Zahidul Hoque",
    designation: "Project Engineer",
    image: projectengineerImage,
    linkedin: "https://www.linkedin.com/in/prog-zahidul",
    email: "progzahidul@gmail.com",
    phone: "+8801685866059",
    number: "04",
  },
];

const Team = () => {
  const getGmailLink = (email) =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  const getWhatsAppLink = (phone) =>
    `https://wa.me/${phone.replace(/\D/g, "")}`;

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-[#f8fafc] py-20 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center team-heading">

          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-orange-500" />

            <span className="text-sm font-bold uppercase tracking-[0.22em] text-orange-500">
              Meet Our Team
            </span>

            <span className="h-[2px] w-8 bg-orange-500" />
          </div>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            The People Behind
            <span className="text-orange-500"> Our Success</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-500 md:text-lg">
            Our team brings together leadership, technical expertise,
            and project management experience to deliver dependable
            construction and infrastructure solutions.
          </p>

          {/* Team Count */}
          <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <FaUsers className="text-orange-500" />
            <span className="text-sm font-semibold text-slate-700">
              Our Professional Team
            </span>
            {/* <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-600">
              {team.length} Members
            </span> */}
          </div>

        </div>

        {/* Team Grid */}
        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {team.map((member, index) => (
            <article
              key={member.id}
              className="team-card group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-500 hover:-translate-y-3 hover:border-orange-200 hover:shadow-[0_25px_60px_rgba(15,23,42,0.14)]"
              style={{
                animationDelay: `${index * 130}ms`,
              }}
            >

              {/* Image Container */}
              <div className="relative overflow-hidden bg-slate-100">

                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="team-image h-[340px] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Image Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Member Number */}
                <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-slate-950/40 text-sm font-bold text-white backdrop-blur-md">
                  {member.number}
                </div>

                {/* Social Media */}
                <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-3">

                  {/* LinkedIn */}
                  {member.linkedin !== "#" && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn - ${member.name}`}
                      className="team-social flex h-11 w-11 translate-y-5 items-center justify-center rounded-full bg-white text-[#0A66C2] opacity-0 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#0A66C2] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      <FaLinkedinIn size={17} />
                    </a>
                  )}

                  {/* Email */}
                  <a
                    href={getGmailLink(member.email)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Email - ${member.name}`}
                    className="team-social flex h-11 w-11 translate-y-5 items-center justify-center rounded-full bg-white text-red-500 opacity-0 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-red-500 hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <FaEnvelope size={17} />
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={getWhatsAppLink(member.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp - ${member.name}`}
                    className="team-social flex h-11 w-11 translate-y-5 items-center justify-center rounded-full bg-white text-green-500 opacity-0 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-green-500 hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <FaWhatsapp size={19} />
                  </a>

                </div>
              </div>

              {/* Member Information */}
              <div className="relative p-6 text-center">

                {/* Accent */}
                <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-20" />

                <h3 className="text-lg font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-orange-500">
                  {member.name}
                </h3>

                <p className="mt-3 inline-block rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-600">
                  {member.designation}
                </p>

                {/* Contact Link */}
                <a
                  href={`mailto:${member.email}`}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition-colors hover:text-orange-500"
                >
                  Contact Member
                  <FaArrowUpRightFromSquare size={10} />
                </a>

              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-orange-500 transition-all duration-500 group-hover:w-full" />

            </article>
          ))}

        </div>

        {/* Bottom Banner */}
        <div className="mt-16 overflow-hidden rounded-2xl bg-slate-900 px-7 py-10 text-center md:px-12">

          <div className="mx-auto max-w-3xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              One Team. One Vision.
            </span>

            <h3 className="mt-4 text-2xl font-bold text-white md:text-3xl">
              Together, We Build the Future.
            </h3>

            <p className="mt-4 leading-7 text-slate-300">
              Combining professional expertise, teamwork, and commitment
              to deliver quality construction and infrastructure solutions.
            </p>
          </div>

        </div>

      </div>

      {/* Animation Styles */}
      <style>{`
        .team-card {
          animation: teamReveal 0.8s cubic-bezier(.2,.7,.2,1) both;
          transform-style: preserve-3d;
        }

        .team-heading {
          animation: headingReveal 0.8s ease both;
        }

        @keyframes teamReveal {
          from {
            opacity: 0;
            transform: translateY(45px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes headingReveal {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (hover: none) {
          .team-social {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .team-card,
          .team-heading {
            animation: none !important;
          }

          .team-card,
          .team-image,
          .team-social {
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
};

export default Team;
