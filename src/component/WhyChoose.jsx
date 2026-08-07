import {
  FaAward,
  FaHardHat,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaAward />,
    title: "Quality Materials",
    description:
      "We use only premium-quality materials to ensure durability and long-lasting performance.",
  },
  {
    id: 2,
    icon: <FaHardHat />,
    title: "Expert Engineers",
    description:
      "Our experienced professionals deliver every project with precision and attention to detail.",
  },
  {
    id: 3,
    icon: <FaShieldAlt />,
    title: "Safety First",
    description:
      "Strict safety standards are followed throughout every stage of construction.",
  },
  {
    id: 4,
    icon: <FaClock />,
    title: "On-Time Delivery",
    description:
      "We complete projects on schedule without compromising quality or craftsmanship.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
        {/* Left Content */}
        <div>
          <span className="font-semibold uppercase tracking-[0.2em] text-blue-500">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-4xl font-bold leading-tight text-gray-900 lg:text-5xl">
            Building Excellence
            <br />
            With Every Project
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            From planning to completion, we deliver reliable construction
            services with innovation, quality, and unmatched customer support.
            Our team is committed to turning your vision into reality.
          </p>

          <button className="mt-10 rounded-lg bg-blue-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600">
            Discover More
          </button>
        </div>

        {/* Right Cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500 hover:shadow-xl"
            >
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-orange-100 text-3xl text-blue-500">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;