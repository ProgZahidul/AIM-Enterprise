import { FaCheckCircle } from "react-icons/fa";

const features = [
  "Experienced & Professional Team",
  "High Quality Materials",
  "On-Time Project Delivery",
  "100% Customer Satisfaction",
];

const About = () => {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        {/* Images */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=900&auto=format&fit=crop"
            alt="Construction Site"
            className="h-[520px] w-full rounded-2xl object-cover shadow-xl"
          />

          <div className="absolute -bottom-8 -right-5 rounded-xl bg-blue-500 px-8 py-6 text-white shadow-2xl">
            <h2 className="text-4xl font-bold">25+</h2>
            <p className="mt-1 text-sm uppercase tracking-wider">
              Years Experience
            </p>
          </div>
        </div>

        {/* Content */}
        <div>
          <span className="font-semibold uppercase tracking-[0.2em] text-blue-500">
            About Us
          </span>

          <h2 className="mt-4 text-4xl font-bold leading-tight text-gray-900 lg:text-5xl">
            We Build Strong Foundations
            <br />
            For Your Future
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            We specialize in residential, commercial, and industrial
            construction projects. Our experienced engineers and builders are
            committed to delivering exceptional quality, innovative solutions,
            and reliable service on every project.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <FaCheckCircle className="text-xl text-blue-500" />
                <span className="font-medium text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <button className="mt-10 rounded-lg bg-blue-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;