import { FaCheckCircle } from "react-icons/fa";
import AboutImage from "../assets/AIM-About.svg";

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

        {/* About Image */}
<div className="relative flex justify-center">
  <img
    src={AboutImage}
    alt="AIM ENTERPRISE - About Us"
    width={1200}
    height={800}
    className="w-full max-w-[600px] aspect-[3/2] rounded-2xl object-cover shadow-xl"
  />

  {/* Experience Badge */}
  <div className="absolute bottom-[-20px] right-0 rounded-xl bg-blue-500 px-8 py-6 text-white shadow-2xl">
    <h2 className="text-4xl font-bold">6+</h2>
    <p className="mt-1 text-sm uppercase tracking-wider">
      Years Experience
    </p>
  </div>
</div>

        {/* Content */}
        <div>
          <span className="font-semibold uppercase tracking-[0.2em] text-blue-500">
            About AIM ENTERPRISE
          </span>

          <h2 className="mt-4 text-4xl font-bold leading-tight text-gray-900 lg:text-5xl">
            Engineering Excellence
            <br />
            With Quality & Integrity
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            AIM ENTERPRISE is a specialized engineering company established in
            Bangladesh in 2021, providing professional engineering, construction,
            and supply services to national and international organizations. We
            are committed to delivering quality solutions through technical
            expertise, innovation, reliability, and attention to detail.
          </p>

          {/* Features */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <FaCheckCircle className="text-xl text-blue-500" />
                <span className="font-medium text-gray-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;