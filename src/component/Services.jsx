
import {
  FaBuilding,
  FaHardHat,
  FaHammer,
  FaPaintRoller,
  FaDraftingCompass,
  FaTruck,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    id: "01",
    icon: FaBuilding,
    title: "Building Construction",
    description:
      "High-quality residential and commercial construction services, delivering durable structures through modern construction techniques and quality workmanship.",
    keywords: ["Residential", "Commercial", "Civil Works"],
  },
  {
    id: "02",
    icon: FaHardHat,
    title: "Road & Bridge Construction",
    description:
      "Reliable infrastructure development services focused on construction quality, safety, structural durability, and timely project delivery.",
    keywords: ["Road Works", "Bridge Works", "Infrastructure"],
  },
  {
    id: "03",
    icon: FaHammer,
    title: "Renovation & Maintenance",
    description:
      "Professional renovation, remodeling, repair, and maintenance solutions to restore properties, improve functionality, and extend building life.",
    keywords: ["Renovation", "Repair", "Maintenance"],
  },
  {
    id: "04",
    icon: FaPaintRoller,
    title: "Interior Design",
    description:
      "Modern interior solutions combining aesthetics, comfort, and functionality to create practical and visually appealing residential and commercial spaces.",
    keywords: ["Space Planning", "Office Interior", "Finishing"],
  },
  {
    id: "05",
    icon: FaTruck,
    title: "Supply & Procurement",
    description:
      "Reliable procurement and supply of IT equipment, construction materials, medical supplies, office essentials, and other products for businesses and organizations.",
    keywords: ["IT Equipment", "Materials", "General Supply"],
  },
  {
    id: "06",
    icon: FaDraftingCompass,
    title: "Project Planning & Management",
    description:
      "Comprehensive project planning and management, including coordination, resource allocation, execution monitoring, and quality control from concept to completion.",
    keywords: ["Planning", "Coordination", "Management"],
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#f8fafc] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-orange-500" />
            <span className="text-sm font-bold uppercase tracking-[0.22em] text-orange-500">
              What We Do
            </span>
            <span className="h-[2px] w-8 bg-orange-500" />
          </div>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            Our Professional
            <span className="text-orange-500"> Services</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-500 md:text-lg">
            We provide comprehensive construction, infrastructure,
            contracting, and supply solutions with a commitment to
            quality, integrity, innovation, and reliable project delivery.
          </p>

        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.id}
                className="service-card group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-orange-200 hover:shadow-[0_20px_50px_rgba(15,23,42,0.10)] md:p-8"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Top Accent */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-orange-500 transition-all duration-500 group-hover:w-full" />

                {/* Card Header */}
                <div className="flex items-center justify-between">

                  <div className="flex h-[68px] w-[68px] items-center justify-center rounded-2xl bg-orange-50 text-3xl text-orange-500 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white">
                    <Icon />
                  </div>

                  <span className="text-4xl font-black tracking-tight text-slate-100 transition-colors duration-300 group-hover:text-orange-100">
                    {service.id}
                  </span>

                </div>

                {/* Card Content */}
                <h3 className="mt-8 text-xl font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-orange-600 md:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-4 flex-grow text-[15px] leading-7 text-slate-500">
                  {service.description}
                </p>

                {/* Keywords */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-md bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors group-hover:bg-orange-50 group-hover:text-orange-600"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                {/* Bottom Link */}
                <div className="mt-7 border-t border-slate-100 pt-5">
                  <div className="flex items-center justify-between text-sm font-bold text-slate-700 transition-colors group-hover:text-orange-500">
                    <span>Explore Service</span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 transition-all duration-300 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white">
                      <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>

              </article>
            );
          })}

        </div>

        {/* Bottom Statement */}
        <div className="mt-14 rounded-2xl bg-slate-900 px-7 py-9 text-center md:px-12 md:py-12">
          <h3 className="text-2xl font-bold text-white md:text-3xl">
            Building Quality. Delivering Excellence.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            From construction and infrastructure to procurement and
            project management, TheAxis is committed to delivering
            dependable solutions for every project.
          </p>
        </div>

      </div>

      {/* Animation */}
      <style>{`
        .service-card {
          animation: serviceReveal 0.7s ease both;
          transform-style: preserve-3d;
        }

        @keyframes serviceReveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .service-card {
            animation: none;
            transition: none;
          }
        }
      `}</style>

    </section>
  );
};

export default Services;
