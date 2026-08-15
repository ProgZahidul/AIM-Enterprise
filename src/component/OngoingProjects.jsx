import { useState } from "react";
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaClock,
  FaTimes,
} from "react-icons/fa";

const ongoingProjects = [
  {
    id: 101,
    title: "Modern Commercial Complex",
    category: "Commercial",
    location: "Dhaka, Bangladesh",
    year: "2026",
    area: "45,000 sq.ft",
    client: "ABC Group",
    duration: "24 Months",
    budget: "$8.5 Million",
    status: "Ongoing",
    progress: 65,
    expectedCompletion: "2027",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description:
      "A modern commercial complex currently under construction, designed with premium office spaces, retail facilities, modern infrastructure, and advanced building systems.",
    features: [
      "Modern architectural design",
      "Multiple Office Floors",
      "Retail Spaces",
      "Underground Parking",
      "High-Speed Elevators",
      "Smart Building System",
    ],
  },

  {
    id: 102,
    title: "Luxury Residential Tower",
    category: "Residential",
    location: "Gulshan, Dhaka",
    year: "2026",
    area: "65,000 sq.ft",
    client: "Private Developer",
    duration: "30 Months",
    budget: "$12 Million",
    status: "Ongoing",
    progress: 45,
    expectedCompletion: "2028",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    description:
      "A premium residential development featuring modern apartments, luxury amenities, landscaped spaces, and advanced security systems.",
    features: [
      "40 Luxury Apartments",
      "Rooftop Garden",
      "Swimming Pool",
      "Fitness Center",
      "24/7 Security",
      "Underground Parking",
    ],
  },

  {
    id: 103,
    title: "Industrial Warehouse",
    category: "Industrial",
    location: "Gazipur, Bangladesh",
    year: "2026",
    area: "80,000 sq.ft",
    client: "Manufacturing Group",
    duration: "20 Months",
    budget: "$9.2 Million",
    status: "Ongoing",
    progress: 30,
    expectedCompletion: "2028",
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80",
    description:
      "A large-scale industrial warehouse designed for modern logistics, storage, production support, and efficient material handling.",
    features: [
      "Large Storage Area",
      "Loading Dock",
      "Industrial Electrical System",
      "Fire Safety System",
      "Modern Security System",
      "Employee Facilities",
    ],
  },
];

const OngoingProjects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      {/* ============================= */}
      {/* ONGOING PROJECTS */}
      {/* ============================= */}

      <div className="mt-20">
        {/* Section Heading */}
        <div className="mb-10 flex items-center gap-4">
          <div className="h-10 w-1.5 rounded-full bg-blue-600" />

          <div>
            <div className="flex items-center gap-3">
              <FaClock className="text-xl text-blue-600" />

              <h3 className="text-3xl font-bold text-gray-900">
                Ongoing Projects
              </h3>
            </div>

            <p className="mt-2 text-gray-600">
              Projects currently under construction
            </p>
          </div>
        </div>

        {/* ============================= */}
        {/* PROJECTS GRID */}
        {/* ============================= */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {ongoingProjects.map((project) => (
            <div
              key={project.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Category */}
                <div className="absolute left-5 top-5 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white">
                  {project.category}
                </div>

                {/* Status */}
                <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
                  <FaClock />
                  {project.status}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition duration-500 group-hover:opacity-100">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-2 rounded-full bg-orange-500 px-6 py-4 text-white transition hover:scale-110 hover:bg-blue-600"
                  >
                    View Details
                    <FaArrowRight />
                  </button>
                </div>
              </div>

              {/* ============================= */}
              {/* CARD CONTENT */}
              {/* ============================= */}

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  {project.title}
                </h3>

                {/* Location */}
                <div className="mt-3 flex items-center gap-2 text-gray-500">
                  <FaMapMarkerAlt className="text-blue-500" />
                  {project.location}
                </div>

                {/* Progress */}
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-600">
                      Construction Progress
                    </span>

                    <span className="text-sm font-bold text-blue-600">
                      {project.progress}%
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-700"
                      style={{
                        width: `${project.progress}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Bottom */}
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">
                    Started: {project.year}
                  </span>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="font-semibold text-blue-500 hover:text-blue-700"
                  >
                    Details →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================================================= */}
      {/* PROJECT DETAILS POPUP */}
      {/* ================================================= */}

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          {/* Modal */}
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ============================= */}
            {/* CLOSE BUTTON */}
            {/* ============================= */}

            <button
              onClick={() => setSelectedProject(null)}
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-700 shadow-lg transition hover:bg-gray-100 hover:text-red-500"
              aria-label="Close"
            >
              <FaTimes />
            </button>

            {/* ============================= */}
            {/* PROJECT IMAGE */}
            {/* ============================= */}

            <div className="relative">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-64 w-full object-cover sm:h-80 md:h-96"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Image Title */}
              <div className="absolute bottom-6 left-6 right-6 text-white md:left-10 md:bottom-10">
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold">
                    {selectedProject.category}
                  </span>

                  <span className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold">
                    <FaClock />
                    {selectedProject.status}
                  </span>
                </div>

                <h2 className="text-3xl font-bold md:text-4xl">
                  {selectedProject.title}
                </h2>

                <div className="mt-2 flex items-center gap-2 text-gray-200">
                  <FaMapMarkerAlt />
                  {selectedProject.location}
                </div>
              </div>
            </div>

            {/* ============================= */}
            {/* MODAL CONTENT */}
            {/* ============================= */}

            <div className="p-6 md:p-10">
              {/* Description */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Project Overview
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {selectedProject.description}
                </p>
              </div>

              {/* ============================= */}
              {/* PROGRESS */}
              {/* ============================= */}

              <div className="mt-8 rounded-xl bg-blue-50 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Construction Progress
                    </p>

                    <p className="mt-1 text-3xl font-bold text-blue-600">
                      {selectedProject.progress}%
                    </p>
                  </div>

                  <FaClock className="text-4xl text-blue-600" />
                </div>

                <div className="mt-5 h-4 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-700"
                    style={{
                      width: `${selectedProject.progress}%`,
                    }}
                  />
                </div>

                <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-gray-600">
                  <span>
                    Started:{" "}
                    <strong>{selectedProject.year}</strong>
                  </span>

                  <span>
                    Expected Completion:{" "}
                    <strong>
                      {selectedProject.expectedCompletion}
                    </strong>
                  </span>
                </div>
              </div>

              {/* ============================= */}
              {/* PROJECT INFORMATION */}
              {/* ============================= */}

              <div className="mt-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  Project Information
                </h3>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {/* Year */}
                  <div className="rounded-xl bg-gray-50 p-5">
                    <p className="text-sm text-gray-500">
                      Project Year
                    </p>

                    <p className="mt-1 font-bold text-gray-900">
                      {selectedProject.year}
                    </p>
                  </div>

                  {/* Area */}
                  <div className="rounded-xl bg-gray-50 p-5">
                    <p className="text-sm text-gray-500">
                      Project Area
                    </p>

                    <p className="mt-1 font-bold text-gray-900">
                      {selectedProject.area}
                    </p>
                  </div>

                  {/* Duration */}
                  <div className="rounded-xl bg-gray-50 p-5">
                    <p className="text-sm text-gray-500">
                      Duration
                    </p>

                    <p className="mt-1 font-bold text-gray-900">
                      {selectedProject.duration}
                    </p>
                  </div>

                  {/* Client */}
                  <div className="rounded-xl bg-gray-50 p-5">
                    <p className="text-sm text-gray-500">
                      Client
                    </p>

                    <p className="mt-1 font-bold text-gray-900">
                      {selectedProject.client}
                    </p>
                  </div>

                  {/* Budget */}
                  <div className="rounded-xl bg-gray-50 p-5">
                    <p className="text-sm text-gray-500">
                      Budget
                    </p>

                    <p className="mt-1 font-bold text-gray-900">
                      {selectedProject.budget}
                    </p>
                  </div>

                  {/* Status */}
                  <div className="rounded-xl bg-gray-50 p-5">
                    <p className="text-sm text-gray-500">
                      Status
                    </p>

                    <p className="mt-1 font-bold text-blue-600">
                      {selectedProject.status}
                    </p>
                  </div>
                </div>
              </div>

              {/* ============================= */}
              {/* PROJECT FEATURES */}
              {/* ============================= */}

              <div className="mt-10">
                <h3 className="text-2xl font-bold text-gray-900">
                  Project Features
                </h3>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {selectedProject.features.map(
                    (feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
                      >
                        <div className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-orange-500" />

                        <span className="text-gray-700">
                          {feature}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* ============================= */}
              {/* CLOSE BUTTON */}
              {/* ============================= */}

              <div className="mt-10 text-right">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OngoingProjects;