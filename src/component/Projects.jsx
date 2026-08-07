import { FaArrowRight, FaMapMarkerAlt } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Modern Family House",
    category: "Residential",
    location: "New York, USA",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: 2,
    title: "Corporate Office Building",
    category: "Commercial",
    location: "California, USA",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    id: 3,
    title: "Luxury Apartment",
    category: "Apartment",
    location: "Chicago, USA",
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800&q=80",
  },
  {
    id: 4,
    title: "Industrial Factory",
    category: "Industrial",
    location: "Texas, USA",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80",
  },
  {
    id: 5,
    title: "Shopping Mall",
    category: "Commercial",
    location: "Florida, USA",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&q=80",
  },
  {
    id: 6,
    title: "Luxury Villa",
    category: "Residential",
    location: "Los Angeles, USA",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-[0.2em] text-blue-500">
            Our Projects
          </span>

          <h2 className="mt-4 text-4xl font-bold text-gray-900 lg:text-5xl">
            Featured Construction Projects
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            Explore some of our completed residential, commercial,
            and industrial projects that showcase our quality,
            innovation, and commitment.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-md"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute left-5 top-5 rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white">
                  {project.category}
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition duration-500 group-hover:opacity-100">
                  <button className="rounded-full bg-blue-500 p-4 text-white transition hover:scale-110">
                    <FaArrowRight />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  {project.title}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-gray-500">
                  <FaMapMarkerAlt className="text-blue-500" />
                  {project.location}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="mt-14 text-center">
          <button className="rounded-lg bg-blue-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;