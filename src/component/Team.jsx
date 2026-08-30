import {
  FaLinkedinIn,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

// Team Images
import proprietorImage from "../assets/team/proprietor.jpg";
import engineerImage from "../assets/team/engineer.jpg";
import projectManagerImage from "../assets/team/project-manager.jpg";
import projectengineerImage from "../assets/team/projectengineer.jpg";

// Team Members
const team = [
  {
    id: 1,
    name: "MD. Abdul Baset (Milon)",
    designation: "Proprietor",
    image: proprietorImage,
    linkedin: "#",
    email: "bdaimenterprise@gmail.com",
    phone: "+8801716058965",
  },
  {
    id: 2,
    name: "Md. Nazmul Huda Bhuiyan",
    designation: "Chief Engineer",
    image: engineerImage,
    linkedin: "#",
    email: "bdaimenterprise@gmail.com",
    phone: "+8801711258615",
  },
  {
    id: 3,
    name: "Biplab Kumar",
    designation: "Project Manager",
    image: projectManagerImage,
    linkedin: "#",
    email: "bdaimenterprise@gmail.com",
    phone: "+8801716058965",
  },
  {
    id: 4,
    name: "Sayed Zahidul Hoque",
    designation: "Project Engineer",
    image: projectengineerImage,
    linkedin: "https://www.linkedin.com/in/prog-zahidul",
    email: "progzahidul@gmail.com",
    phone: "+8801685866059",
  },
];

const Team = () => {
  // Gmail compose URL
  const getGmailLink = (email) => {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      email
    )}`;
  };

  // WhatsApp URL
  const getWhatsAppLink = (phone) => {
    const cleanPhone = phone.replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}`;
  };

  return (
    <section id="team" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* =========================
            SECTION HEADING
        ========================== */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-[0.2em] text-blue-500">
            Our Team
          </span>

          <h2 className="mt-4 text-4xl font-bold leading-tight text-gray-900 lg:text-5xl">
            Meet Our
            <br />
            Professional Team
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Our experienced professionals bring together technical expertise,
            leadership, and project management skills to deliver reliable
            engineering and construction solutions.
          </p>
        </div>

        {/* =========================
            TEAM MEMBERS
        ========================== */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* =========================
                  IMAGE
              ========================== */}
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* =========================
                    SOCIAL ICONS
                ========================== */}
                <div
                  className="
                    absolute
                    bottom-4
                    left-0
                    right-0
                    z-20
                    flex
                    justify-center
                    gap-3

                    /* Mobile: Always visible */
                    opacity-100

                    /* Desktop: Show on hover */
                    lg:opacity-0
                    lg:transition
                    lg:duration-300
                    lg:group-hover:opacity-100
                  "
                >
                  {/* LinkedIn */}
                  {member.linkedin !== "#" && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-full
                        bg-blue-600
                        text-white
                        shadow-lg
                        transition
                        duration-300
                        hover:scale-110
                        hover:bg-blue-800
                      "
                      aria-label={`LinkedIn - ${member.name}`}
                      title="LinkedIn"
                    >
                      <FaLinkedinIn size={18} />
                    </a>
                  )}

                  {/* Gmail */}
                  <a
                    href={getGmailLink(member.email)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-full
                      bg-red-500
                      text-white
                      shadow-lg
                      transition
                      duration-300
                      hover:scale-110
                      hover:bg-red-700
                    "
                    aria-label={`Email - ${member.name}`}
                    title="Send Email"
                  >
                    <FaEnvelope size={18} />
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={getWhatsAppLink(member.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-full
                      bg-green-500
                      text-white
                      shadow-lg
                      transition
                      duration-300
                      hover:scale-110
                      hover:bg-green-600
                    "
                    aria-label={`WhatsApp - ${member.name}`}
                    title="WhatsApp"
                  >
                    <FaWhatsapp size={20} />
                  </a>
                </div>
              </div>

              {/* =========================
                  MEMBER INFORMATION
              ========================== */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900">
                  {member.name}
                </h3>

                <p className="mt-2 font-medium text-blue-500">
                  {member.designation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;