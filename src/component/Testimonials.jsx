import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "John Anderson",
    role: "Home Owner",
    image: "https://i.pravatar.cc/150?img=12",
    review:
      "The team delivered our dream home on time with outstanding quality. Their professionalism and attention to detail exceeded our expectations.",
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Business Owner",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "Excellent communication from start to finish. The entire construction process was smooth, transparent, and stress-free.",
  },
  {
    id: 3,
    name: "Michael Brown",
    role: "Property Developer",
    image: "https://i.pravatar.cc/150?img=53",
    review:
      "Their expertise, reliability, and commitment to quality make them one of the best construction companies we've worked with.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-[0.2em] text-blue-500">
            Testimonials
          </span>

          <h2 className="mt-4 text-4xl font-bold text-gray-900 lg:text-5xl">
            What Our Clients Say
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            We are proud to have earned the trust of our clients through
            quality workmanship, transparency, and reliable service.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <FaQuoteLeft className="text-4xl text-blue-500" />

              <p className="mt-6 leading-8 text-gray-600">
                "{item.review}"
              </p>

              <div className="mt-6 flex">
                {[...Array(5)].map((_, index) => (
                  <FaStar
                    key={index}
                    className="mr-1 text-yellow-400"
                  />
                ))}
              </div>

              <div className="mt-8 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-full object-cover"
                />

                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;