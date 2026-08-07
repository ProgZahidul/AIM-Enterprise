import {
  FaBuilding,
  FaHardHat,
  FaHammer,
  FaPaintRoller,
  FaTools,
  FaDraftingCompass,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    icon: <FaBuilding />,
    title: "Building Construction",
    description:
      "High-quality residential and commercial construction services with modern techniques.",
  },
  {
    id: 2,
    icon: <FaHardHat />,
    title: "Architecture Design",
    description:
      "Creative architectural planning with functional and innovative design solutions.",
  },
  {
    id: 3,
    icon: <FaHammer />,
    title: "Renovation",
    description:
      "Transform existing spaces with expert renovation and remodeling services.",
  },
  {
    id: 4,
    icon: <FaPaintRoller />,
    title: "Interior Design",
    description:
      "Elegant interior solutions that blend comfort, beauty, and functionality.",
  },
  {
    id: 5,
    icon: <FaTools />,
    title: "Maintenance",
    description:
      "Reliable maintenance services to keep your property safe and efficient.",
  },
  {
    id: 6,
    icon: <FaDraftingCompass />,
    title: "Project Planning",
    description:
      "Complete project planning and management from concept to completion.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="bg-gray-50 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-[0.2em] text-blue-500">
            Our Services
          </span>

          <h2 className="mt-4 text-4xl font-bold text-gray-900 lg:text-5xl">
            Construction Services
            <br />
            Tailored For Every Project
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            We deliver complete construction solutions with quality,
            innovation, and customer satisfaction at every stage.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="group rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:bg-blue-500 hover:shadow-xl"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-orange-100 text-3xl text-blue-500 transition group-hover:bg-white group-hover:text-blue-500">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 transition group-hover:text-white">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600 transition group-hover:text-orange-100">
                {service.description}
              </p>

              <button className="mt-8 font-semibold text-blue-500 transition group-hover:text-white">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;