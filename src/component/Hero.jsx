import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative min-h-[calc(100vh-80px)]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1920&auto=format&fit=crop')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-5 lg:px-8">
        <div className="max-w-3xl text-white">
          <span className="mb-5 inline-block rounded-full border border-blue4-400 px-4 py-2 text-sm font-semibold tracking-widest uppercase text-blue-400">
            Trusted Construction Company
          </span>

          <h1 className="text-5xl font-extrabold leading-tight md:text-6xl lg:text-7xl">
            Building Your
            <br />
            <span className="text-blue-500">
              Dream Future
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">
            We design, build, and deliver high-quality residential,
            commercial, and industrial projects with precision,
            innovation, and excellence.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button className="flex items-center justify-center gap-3 rounded-lg bg-blue-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600">
              Get Started
              <FaArrowRight />
            </button>

            <button className="rounded-lg border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-black">
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid max-w-xl grid-cols-3 gap-8">
            <div>
              <h2 className="text-3xl font-bold">25+</h2>
              <p className="mt-2 text-gray-300">
                Years Experience
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">850+</h2>
              <p className="mt-2 text-gray-300">
                Projects Done
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">100%</h2>
              <p className="mt-2 text-gray-300">
                Client Satisfaction
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;