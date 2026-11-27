
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaBuilding,
  FaArrowRight,
} from "react-icons/fa";

const Contact = () => {
  const contactItems = [
    {
      title: "Corporate Office",
      icon: <FaBuilding />,
      description: (
        <>
          Shamsul Alamin Tower, Apon Heights
          <br />
          House # 27/1/B, Apartment # C-10
          <br />
          Road # 3, Shyamoli
          <br />
          Dhaka-1207, Bangladesh
        </>
      ),
      type: "address",
    },
    {
      title: "Registered Office",
      icon: <FaBuilding />,
      description: (
        <>
          165, Hajratnagor
          <br />
          Kamranggirchor, Dhaka
          <br />
          Bangladesh
        </>
      ),
      type: "address",
    },
    {
      title: "Phone Number",
      icon: <FaPhoneAlt />,
      description: (
        <>
          <a href="tel:+8801716058965" className="hover:text-blue-600 transition">
            +8801716-058965
          </a>
          <br />
          <a href="tel:+8801711258615" className="hover:text-blue-600 transition">
            +8801711-258615
          </a>
        </>
      ),
      type: "phone",
    },
    {
      title: "Email Address",
      icon: <FaEnvelope />,
      description: (
        <a
          href="mailto:bdaimenterprise@gmail.com"
          className="break-all hover:text-blue-600 transition"
        >
          bdaimenterprise@gmail.com
        </a>
      ),
      type: "email",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-50 py-20 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
            Contact Us
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            Let's Start a
            <span className="block bg-gradient-to-r from-blue-700 to-indigo-500 bg-clip-text text-transparent">
              Conversation
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            Have a project in mind? Get in touch with AIM ENTERPRISE
            for professional engineering, construction, contracting,
            and supply solutions. We are always ready to serve you.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-7 sm:grid-cols-2">

          {contactItems.map((item, index) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/10 md:p-9"
              style={{
                animation: `contactFadeUp 0.7s ease-out ${index * 0.15}s both`,
              }}
            >
              {/* Hover Decoration */}
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-50 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative flex items-start gap-5">

                {/* Icon */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-xl text-white shadow-lg shadow-blue-600/25 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                  {item.icon}
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-700 md:text-2xl">
                    {item.title}
                  </h3>

                  <div className="mt-4 text-sm leading-8 text-slate-600 md:text-base">
                    {item.description}
                  </div>
                </div>

                <FaArrowRight className="absolute right-0 top-1 text-sm text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-600" />
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-900 px-7 py-10 text-center shadow-xl md:px-12 md:py-12">
          <h3 className="text-2xl font-bold text-white md:text-3xl">
            Have a Project to Discuss?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-blue-100 md:text-base">
            Let's work together to turn your ideas into successful projects.
            Contact our team today.
          </p>

          <a
            href="mailto:bdaimenterprise@gmail.com"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-8 py-3.5 font-bold text-blue-900 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl"
          >
            Get In Touch
            <FaArrowRight />
          </a>
        </div>

      </div>

      {/* Animation */}
      <style>{`
        @keyframes contactFadeUp {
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
          .group {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
