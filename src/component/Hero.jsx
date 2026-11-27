import { FaArrowRight } from "react-icons/fa";
import heroImage from "../assets/AIM-Hero.svg";

const Hero = () => {
  return (
    <section className="relative min-h-[calc(100vh-80px)]">
      {/* Background Image */}
      {/* <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1920&auto=format&fit=crop')",
        }}
      /> */}



      <div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage: `url(${heroImage})`,
  }}
></div>


      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-5 lg:px-8">
        <div className="max-w-3xl text-white">
          <span className="mb-5 inline-block rounded-full border border-orange-400 px-4 py-2 text-sm font-semibold tracking-widest uppercase text-orange-400">
  <span className="block">
    First-Class Government Contractor & Supplier Company
  </span>

  <span className="mt-2 block text-center">
    Index No. D-392 (Army)
  </span>
</span>
          
          

          <h1 className="text-5xl font-extrabold leading-tight md:text-6xl lg:text-7xl">
  Quality. Trust.
  <br />
  <span className="text-orange-500">
    Excellence.
  </span>
</h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">
           We provide reliable construction, contracting, and supply services for government, commercial, and industrial projects, delivering quality, efficiency, and excellence in every assignment.

          </p>

          

          {/* Stats */}
          <div className="mt-16 grid max-w-xl grid-cols-3 gap-8">
            <div>
              <h2 className="text-3xl font-bold">6+</h2>
              <p className="mt-2 text-gray-300">
                Years Experience
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">40+</h2>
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