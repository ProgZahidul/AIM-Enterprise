
import pwd from "../assets/clients/pwd.png";
import rhd from "../assets/clients/rhd.png";
import forest from "../assets/clients/forest.png";
import ict from "../assets/clients/ict.png";
import lged from "../assets/clients/lged.png";
import mes from "../assets/clients/mes.svg";
import inmas from "../assets/clients/inmas.svg";

const clients = [
  { id: 1, name: "Public Works Department", shortName: "PWD", logo: pwd },
  { id: 2, name: "Military Engineer Services", shortName: "MES", logo: mes },
  { id: 3, name: "Institute of Nuclear Medicine and Allied Sciences", shortName: "INMAS", logo: inmas },
  { id: 4, name: "ICT Division", shortName: "ICT", logo: ict },
  { id: 5, name: "Local Government Engineering Department", shortName: "LGED", logo: lged },
  { id: 6, name: "Roads and Highways Department", shortName: "RHD", logo: rhd },
  { id: 7, name: "Bangladesh Forest Department", shortName: "Forest Department", logo: forest },
];

const Clients = () => {
  return (
    <section
      id="clients"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-10 text-center sm:mb-14">
          <h2 className="text-2xl font-bold uppercase tracking-wider text-[#09285d] sm:text-3xl md:text-4xl lg:text-5xl">
            Some Major Clients
          </h2>
        </div>

        {/* Sliding Logos */}
        <div className="clients-slider relative w-full overflow-hidden">

          {/* Left and Right Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-16" />

          <div className="clients-track flex w-max">

            {/* First Group */}
            <div className="flex shrink-0 items-center gap-5 pr-5 sm:gap-8 sm:pr-8 lg:gap-10 lg:pr-10">
              {clients.map((client) => (
                <div
                  key={client.id}
                  title={client.name}
                  className="flex h-28 w-36 shrink-0 items-center justify-center rounded-xl bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:h-36 sm:w-48 sm:p-5 lg:h-40 lg:w-52"
                >
                  <img
                    src={client.logo}
                    alt={`${client.name} Logo`}
                    className="h-16 w-full object-contain sm:h-20 lg:h-24"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            {/* Duplicate Group for Seamless Loop */}
            <div
              className="flex shrink-0 items-center gap-5 pr-5 sm:gap-8 sm:pr-8 lg:gap-10 lg:pr-10"
              aria-hidden="true"
            >
              {clients.map((client) => (
                <div
                  key={`duplicate-${client.id}`}
                  className="flex h-28 w-36 shrink-0 items-center justify-center rounded-xl bg-white p-4 sm:h-36 sm:w-48 sm:p-5 lg:h-40 lg:w-52"
                >
                  <img
                    src={client.logo}
                    alt=""
                    className="h-16 w-full object-contain sm:h-20 lg:h-24"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

      {/* Slider Animation */}
      <style>{`
        @keyframes clients-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .clients-track {
          animation: clients-scroll 35s linear infinite;
          will-change: transform;
        }

        .clients-slider:hover .clients-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .clients-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Clients;
