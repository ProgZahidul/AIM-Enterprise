
import {
  FaAward,
  FaHardHat,
  FaShieldAlt,
  FaClock,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaAward />,
    title: "Quality Materials",
    description:
      "We use premium-quality materials and trusted products to ensure durability, reliability, and long-lasting performance.",
  },
  {
    id: 2,
    icon: <FaHardHat />,
    title: "Expert Professionals",
    description:
      "Our skilled and experienced professionals deliver every project with precision, expertise, and attention to detail.",
  },
  {
    id: 3,
    icon: <FaShieldAlt />,
    title: "Safety First",
    description:
      "We maintain strict safety standards and follow professional practices throughout every stage of project execution.",
  },
  {
    id: 4,
    icon: <FaClock />,
    title: "On-Time Delivery",
    description:
      "We value your time and ensure projects are completed within the agreed schedule without compromising quality.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-28">

      {/* Background Decorations */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-indigo-100/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">

        {/* Left Content */}
        <div className="animate-[fadeInUp_0.8s_ease-out_both]">

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
            Why Choose Us
          </span>

          <h2 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            Building Trust,
            <span className="block bg-gradient-to-r from-blue-700 to-indigo-500 bg-clip-text text-transparent">
              Delivering Excellence.
            </span>
          </h2>

          <p className="mt-7 text-base leading-8 text-slate-600 md:text-lg">
            At AIM ENTERPRISE, we believe every successful project begins
            with trust, quality, and commitment. From planning to
            completion, we provide reliable engineering, construction,
            contracting, and supply solutions tailored to our clients'
            needs.
          </p>

          {/* Highlights */}
          <div className="mt-8 space-y-4">
            {[
              "Commitment to quality and excellence",
              "Professional project management",
              "Reliable service and customer satisfaction",
              "Safety-focused project execution",
            ].map((point, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-slate-700"
              >
                <FaCheckCircle className="shrink-0 text-blue-600" />
                <span className="font-medium">{point}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-4 font-bold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/30"
          >
            Discover More
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
          </a>

        </div>

        {/* Right Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2">

          {features.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/10 md:p-8"
              style={{
                animation: `fadeInUp 0.7s ease-out ${index * 0.15}s both`,
              }}
            >

              {/* Hover Background */}
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-50 transition-transform duration-500 group-hover:scale-[2]" />

              <div className="relative">

                {/* Icon */}
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-3xl text-white shadow-lg shadow-blue-600/20 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-blue-700">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-6 h-1 w-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-500 group-hover:w-20" />

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes fadeInUp {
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
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
};

export default WhyChooseUs;
