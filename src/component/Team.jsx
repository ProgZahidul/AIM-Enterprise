import {
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

// Team Images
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
    email: "mailto:bdaimenterprise@gmail.com",
    phone: "tel:+8801716058965",
  },
  {
    id: 2,
    name: "Md. Nazmul Huda Bhuiyan",
    designation: "Chief Engineer",
    image: engineerImage,
    linkedin: "#",
    email: "mailto:bdaimenterprise@gmail.com",
    phone: "tel:+8801711258615",
  },
  {
    id: 3,
    name: "Biplab Kumar",
    designation: "Project Manager",
    image: projectManagerImage,
    linkedin: "#",
    email: "mailto:bdaimenterprise@gmail.com",
    phone: "tel:+8801716058965",
  },
  {
    id: 4,
    name: "Sayed Zahidul Hoque",
    designation: "Project Engineer",
    image: projectengineerImage,
    linkedin: "#",
    email: "mailto:bdaimenterprise@gmail.com",
    phone: "tel:+8801711258615",
  },
];

const Team = () => {
  return (
    <section id="team" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Heading */}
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

        {/* Team Members */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Social Icons */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 transition duration-300 group-hover:opacity-100">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white transition hover:bg-blue-700"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <FaLinkedinIn />
                  </a>

                  <a
                    href={member.email}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white transition hover:bg-orange-500"
                    aria-label={`Email ${member.name}`}
                  >
                    <FaEnvelope />
                  </a>

                  <a
                    href={member.phone}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white transition hover:bg-orange-500"
                    aria-label={`Call ${member.name}`}
                  >
                    <FaPhoneAlt />
                  </a>
                </div>
              </div>

              {/* Information */}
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

