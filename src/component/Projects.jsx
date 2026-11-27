// import { useState } from "react";
// import { FaArrowRight, FaMapMarkerAlt, FaTimes } from "react-icons/fa";

// const projects = [
//   {
//     id: 1,
//     title: "Modern Family House",
//     category: "Residential",
//     location: "New York, USA",
//     year: "2025",
//     area: "3,200 sq.ft",
//     client: "Private Client",
//     duration: "10 Months",
//     budget: "$450,000",
//     status: "Completed",
//     image:
//       "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
//     description:
//       "A modern family residence designed with a focus on comfort, natural lighting, energy efficiency, and contemporary architectural style.",
//     features: [
//       "Modern architectural design",
//       "3 Bedrooms",
//       "3 Bathrooms",
//       "Smart home system",
//       "Energy-efficient lighting",
//       "Private garden",
//     ],
//   },
//   {
//     id: 2,
//     title: "Corporate Office Building",
//     category: "Commercial",
//     location: "California, USA",
//     year: "2024",
//     area: "18,500 sq.ft",
//     client: "Global Business Group",
//     duration: "18 Months",
//     budget: "$2.8 Million",
//     status: "Completed",
//     image:
//       "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
//     description:
//       "A modern corporate office building featuring flexible workspaces, sustainable materials, advanced security, and employee-focused facilities.",
//     features: [
//       "5 Office Floors",
//       "Conference Rooms",
//       "Underground Parking",
//       "Smart Building System",
//       "High-Speed Elevators",
//       "Energy Management System",
//     ],
//   },
//   {
//     id: 3,
//     title: "Luxury Apartment",
//     category: "Apartment",
//     location: "Chicago, USA",
//     year: "2025",
//     area: "25,000 sq.ft",
//     client: "Urban Living Ltd.",
//     duration: "20 Months",
//     budget: "$4.2 Million",
//     status: "Completed",
//     image:
//       "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800&q=80",
//     description:
//       "A luxury apartment development combining premium interiors, modern amenities, spacious living areas, and a sophisticated urban lifestyle.",
//     features: [
//       "30 Luxury Apartments",
//       "Rooftop Garden",
//       "Swimming Pool",
//       "Fitness Center",
//       "24/7 Security",
//       "Underground Parking",
//     ],
//   },
//   {
//     id: 4,
//     title: "Industrial Factory",
//     category: "Industrial",
//     location: "Texas, USA",
//     year: "2024",
//     area: "50,000 sq.ft",
//     client: "Texas Manufacturing Corp.",
//     duration: "24 Months",
//     budget: "$6.5 Million",
//     status: "Completed",
//     image:
//       "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80",
//     description:
//       "A large-scale industrial facility engineered for efficient production, logistics, employee safety, and long-term operational performance.",
//     features: [
//       "Large Production Area",
//       "Warehouse Facility",
//       "Loading Dock",
//       "Industrial Electrical System",
//       "Fire Safety System",
//       "Employee Facilities",
//     ],
//   },
//   {
//     id: 5,
//     title: "Shopping Mall",
//     category: "Commercial",
//     location: "Florida, USA",
//     year: "2023",
//     area: "120,000 sq.ft",
//     client: "Florida Retail Group",
//     duration: "30 Months",
//     budget: "$15 Million",
//     status: "Completed",
//     image:
//       "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&q=80",
//     description:
//       "A modern shopping destination designed to provide retail, dining, entertainment, and community spaces under one roof.",
//     features: [
//       "100+ Retail Stores",
//       "Food Court",
//       "Entertainment Zone",
//       "Multi-Level Parking",
//       "Escalators & Elevators",
//       "Advanced Security System",
//     ],
//   },
//   {
//     id: 6,
//     title: "Luxury Villa",
//     category: "Residential",
//     location: "Los Angeles, USA",
//     year: "2025",
//     area: "5,500 sq.ft",
//     client: "Private Client",
//     duration: "14 Months",
//     budget: "$1.8 Million",
//     status: "Completed",
//     image:
//       "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
//     description:
//       "An exclusive luxury villa featuring elegant architecture, premium materials, spacious interiors, outdoor entertainment areas, and modern technology.",
//     features: [
//       "5 Bedrooms",
//       "5 Bathrooms",
//       "Infinity Pool",
//       "Home Theater",
//       "Smart Home Automation",
//       "Landscape Garden",
//     ],
//   },
// ];

// const Projects = () => {
//   const [selectedProject, setSelectedProject] = useState(null);

//   return (
//     <>
//       <section id="projects" className="bg-white py-20 lg:py-28">
//         <div className="mx-auto max-w-7xl px-5 lg:px-8">

//           {/* Heading */}
//           <div className="mx-auto max-w-3xl text-center">
//             <span className="font-semibold uppercase tracking-[0.2em] text-blue-500">
//               Our Projects
//             </span>

//             <h2 className="mt-4 text-4xl font-bold text-gray-900 lg:text-5xl">
//               Featured Construction Projects
//             </h2>

//             <p className="mt-6 text-lg text-gray-600">
//               Explore some of our completed residential, commercial,
//               and industrial projects that showcase our quality,
//               innovation, and commitment.
//             </p>
//           </div>

//           {/* Projects Grid */}
//           <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
//             {projects.map((project) => (
//               <div
//                 key={project.id}
//                 className="group overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
//               >
//                 {/* Image */}
//                 <div className="relative overflow-hidden">
//                   <img
//                     src={project.image}
//                     alt={project.title}
//                     className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
//                   />

//                   {/* Category */}
//                   <div className="absolute left-5 top-5 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white">
//                     {project.category}
//                   </div>

//                   {/* Overlay */}
//                   <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition duration-500 group-hover:opacity-100">
//                     <button
//                       onClick={() => setSelectedProject(project)}
//                       className="flex items-center gap-2 rounded-full bg-orange-500 px-6 py-4 text-white transition hover:scale-110 hover:bg-blue-600"
//                     >
//                       View Details
//                       <FaArrowRight />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <div className="p-6">
//                   <h3 className="text-2xl font-bold text-gray-900">
//                     {project.title}
//                   </h3>

//                   <div className="mt-3 flex items-center gap-2 text-gray-500">
//                     <FaMapMarkerAlt className="text-blue-500" />
//                     {project.location}
//                   </div>

//                   <div className="mt-5 flex items-center justify-between">
//                     <span className="text-sm font-medium text-gray-500">
//                       {project.year}
//                     </span>

//                     <button
//                       onClick={() => setSelectedProject(project)}
//                       className="font-semibold text-blue-500 hover:text-blue-700"
//                     >
//                       Details →
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* View All */}
//           {/* <div className="mt-14 text-center">
//             <button className="rounded-lg bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600">
//               View All Projects
//             </button>
//           </div> */}
//         </div>
//       </section>

//       {/* Project Details Modal */}
//       {selectedProject && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5"
//           onClick={() => setSelectedProject(null)}
//         >
//           <div
//             className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Close Button */}
//             <button
//               onClick={() => setSelectedProject(null)}
//               className="absolute right-5 top-5 z-10 rounded-full bg-white p-3 text-gray-700 shadow-lg hover:bg-gray-100"
//             >
//               <FaTimes />
//             </button>

//             {/* Image */}
//             <img
//               src={selectedProject.image}
//               alt={selectedProject.title}
//               className="h-72 w-full object-cover md:h-96"
//             />

//             {/* Details */}
//             <div className="p-6 md:p-10">
//               <div className="mb-4">
//                 <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
//                   {selectedProject.category}
//                 </span>
//               </div>

//               <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
//                 {selectedProject.title}
//               </h2>

//               <div className="mt-3 flex items-center gap-2 text-gray-500">
//                 <FaMapMarkerAlt className="text-blue-500" />
//                 {selectedProject.location}
//               </div>

//               {/* Description */}
//               <p className="mt-6 leading-7 text-gray-600">
//                 {selectedProject.description}
//               </p>

//               {/* Project Information */}
//               <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//                 <div className="rounded-lg bg-gray-50 p-5">
//                   <p className="text-sm text-gray-500">Project Year</p>
//                   <p className="mt-1 font-bold text-gray-900">
//                     {selectedProject.year}
//                   </p>
//                 </div>

//                 <div className="rounded-lg bg-gray-50 p-5">
//                   <p className="text-sm text-gray-500">Project Area</p>
//                   <p className="mt-1 font-bold text-gray-900">
//                     {selectedProject.area}
//                   </p>
//                 </div>

//                 <div className="rounded-lg bg-gray-50 p-5">
//                   <p className="text-sm text-gray-500">Duration</p>
//                   <p className="mt-1 font-bold text-gray-900">
//                     {selectedProject.duration}
//                   </p>
//                 </div>

//                 <div className="rounded-lg bg-gray-50 p-5">
//                   <p className="text-sm text-gray-500">Client</p>
//                   <p className="mt-1 font-bold text-gray-900">
//                     {selectedProject.client}
//                   </p>
//                 </div>

//                 <div className="rounded-lg bg-gray-50 p-5">
//                   <p className="text-sm text-gray-500">Budget</p>
//                   <p className="mt-1 font-bold text-gray-900">
//                     {selectedProject.budget}
//                   </p>
//                 </div>

//                 <div className="rounded-lg bg-gray-50 p-5">
//                   <p className="text-sm text-gray-500">Status</p>
//                   <p className="mt-1 font-bold text-green-600">
//                     {selectedProject.status}
//                   </p>
//                 </div>
//               </div>

//               {/* Features */}
//               <div className="mt-10">
//                 <h3 className="text-2xl font-bold text-gray-900">
//                   Project Features
//                 </h3>

//                 <div className="mt-5 grid gap-3 sm:grid-cols-2">
//                   {selectedProject.features.map((feature, index) => (
//                     <div
//                       key={index}
//                       className="flex items-center gap-3 rounded-lg border border-gray-200 p-4"
//                     >
//                       <div className="h-2 w-2 rounded-full bg-orange-500" />
//                       <span className="text-gray-700">{feature}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Projects;


import { useState, useEffect } from "react";
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaTimes,
  FaBuilding,
  FaHardHat,
  FaHammer,
  FaPaintRoller,
  FaBoxes,
  FaDraftingCompass,
  FaCalendarAlt,
  FaRulerCombined,
  FaClock,
  FaCheckCircle,
  FaFilter,
} from "react-icons/fa";

// TheAxis Project Portfolio
const projects = [
  {
    id: 1,
    title: "Residential & Commercial Building Construction",
    category: "Building Construction",
    location: "Bangladesh",
    year: "2026",
    client: "Private & Institutional Clients",
    duration: "Project Based",
    status: "Completed",
    description:
      "Construction solutions for residential and commercial buildings, covering structural works, civil construction, finishing, and related development activities.",
    features: [
      "Residential Building Construction",
      "Commercial Building Construction",
      "Structural Construction",
      "Civil Works",
      "Building Finishing",
      "Quality Control",
    ],
  },
  {
    id: 2,
    title: "Road & Bridge Infrastructure Development",
    category: "Road & Bridge Construction",
    location: "Bangladesh",
    year: "2026",
    client: "Government & Institutional Clients",
    duration: "Project Based",
    status: "Ongoing",
    description:
      "Infrastructure development solutions involving road construction, bridge-related works, civil infrastructure, and supporting construction activities.",
    features: [
      "Road Construction",
      "Bridge Construction",
      "Infrastructure Development",
      "Earthwork & Excavation",
      "Concrete Works",
      "Infrastructure Maintenance",
    ],
  },
  {
    id: 3,
    title: "Building Renovation & Maintenance",
    category: "Renovation & Maintenance",
    location: "Bangladesh",
    year: "2026",
    client: "Corporate & Private Clients",
    duration: "Project Based",
    status: "Completed",
    description:
      "Renovation, remodeling, repair, and maintenance solutions designed to restore buildings, improve functionality, and extend property life.",
    features: [
      "Building Renovation",
      "Interior Remodeling",
      "Civil Repair Works",
      "Painting & Finishing",
      "Electrical Maintenance",
      "General Maintenance",
    ],
  },
  {
    id: 4,
    title: "Interior Design & Space Development",
    category: "Interior Design",
    location: "Bangladesh",
    year: "2026",
    client: "Corporate & Private Clients",
    duration: "Project Based",
    status: "Completed",
    description:
      "Interior design and development solutions focused on functional spaces, modern aesthetics, efficient layouts, and quality finishing.",
    features: [
      "Interior Space Planning",
      "Office Interior Design",
      "Residential Interior Design",
      "False Ceiling",
      "Flooring & Wall Finishing",
      "Lighting Solutions",
    ],
  },
  {
    id: 5,
    title: "Multi-Purpose Supply & Procurement",
    category: "Supply & Procurement",
    location: "Bangladesh",
    year: "2026",
    client: "Government & Corporate Organizations",
    duration: "Order Based",
    status: "Ongoing",
    description:
      "Procurement and supply solutions for organizations, institutions, and businesses, covering IT equipment, construction materials, medical supplies, office essentials, and other required products.",
    features: [
      "IT Equipment & Accessories",
      "Construction Materials",
      "Medical Equipment & Supplies",
      "Office Equipment",
      "Electrical & Electronic Products",
      "General Product Procurement",
    ],
  },
  {
    id: 6,
    title: "Project Planning & Management",
    category: "Project Planning",
    location: "Bangladesh",
    year: "2026",
    client: "Corporate & Institutional Clients",
    duration: "Project Based",
    status: "Ongoing",
    description:
      "Project planning and management services focused on coordination, resource management, execution monitoring, quality assurance, and timely delivery.",
    features: [
      "Project Planning",
      "Project Coordination",
      "Resource Management",
      "Progress Monitoring",
      "Quality Management",
      "Project Documentation",
    ],
  },
];

const categories = [
  "All",
  "Building Construction",
  "Road & Bridge Construction",
  "Renovation & Maintenance",
  "Interior Design",
  "Supply & Procurement",
  "Project Planning",
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";

    const handleEscape = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedProject]);

  const getIcon = (category) => {
    const icons = {
      "Building Construction": <FaBuilding />,
      "Road & Bridge Construction": <FaHardHat />,
      "Renovation & Maintenance": <FaHammer />,
      "Interior Design": <FaPaintRoller />,
      "Supply & Procurement": <FaBoxes />,
      "Project Planning": <FaDraftingCompass />,
    };

    return icons[category] || <FaBuilding />;
  };

  return (
    <>
      <section
        id="projects"
        className="bg-gray-50 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Our Portfolio
            </span>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
              Our Projects & Expertise
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-600 md:text-lg">
              Explore TheAxis's areas of expertise in construction,
              infrastructure development, renovation, interior design,
              procurement, and project management.
            </p>
          </div>

          {/* Statistics */}
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {[
              {
                label: "Service Categories",
                value: categories.length - 1,
              },
              {
                label: "Areas of Expertise",
                value: projects.length,
              },
              {
                label: "Business Coverage",
                value: "Nationwide",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-gray-200 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="text-2xl font-bold text-gray-900 md:text-3xl">
                  {stat.value}
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
            <FaFilter className="text-gray-400" />

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-orange-500 text-white shadow-md"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-orange-500 hover:text-orange-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Project Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl"
                style={{
                  animation: "projectEnter 0.5s ease both",
                  animationDelay: `${index * 80}ms`,
                }}
              >
                {/* Icon & Number */}
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-2xl text-orange-500 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white">
                    {getIcon(project.category)}
                  </div>

                  <span className="text-sm font-bold text-gray-300">
                    #{String(project.id).padStart(2, "0")}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-7 text-xl font-bold leading-snug text-gray-900 transition-colors group-hover:text-orange-500">
                  {project.title}
                </h3>

                {/* Category */}
                <span className="mt-3 text-xs font-bold uppercase tracking-wider text-orange-500">
                  {project.category}
                </span>

                {/* Location */}
                <div className="mt-5 flex items-center gap-2 text-sm text-gray-500">
                  <FaMapMarkerAlt className="text-orange-500" />
                  {project.location}
                </div>

                {/* Description */}
                <p className="mt-5 flex-grow text-sm leading-7 text-gray-600">
                  {project.description}
                </p>

                {/* Information */}
                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                  <span className="text-sm font-medium text-gray-500">
                    {project.year}
                  </span>

                  <span
                    className={`text-xs font-semibold ${
                      project.status === "Completed"
                        ? "text-green-600"
                        : "text-blue-600"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Details */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="mt-5 flex w-full items-center justify-between rounded-lg border border-gray-200 px-5 py-4 font-semibold text-gray-800 transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white"
                >
                  View Details
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
                </button>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: "modalEnter 0.35s ease both" }}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5 md:px-9">
              <span className="text-sm font-bold uppercase tracking-wider text-orange-500">
                Service Overview
              </span>

              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close details"
                className="rounded-full bg-gray-100 p-3 text-gray-600 transition hover:bg-red-500 hover:text-white"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-6 md:p-9">

              {/* Category Icon */}
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-orange-50 text-3xl text-orange-500">
                {getIcon(selectedProject.category)}
              </div>

              <span className="mt-6 inline-block text-sm font-bold uppercase tracking-wider text-orange-500">
                {selectedProject.category}
              </span>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                {selectedProject.title}
              </h2>

              <div className="mt-4 flex items-center gap-2 text-gray-500">
                <FaMapMarkerAlt className="text-orange-500" />
                {selectedProject.location}
              </div>

              {/* Description */}
              <p className="mt-7 leading-8 text-gray-600">
                {selectedProject.description}
              </p>

              {/* Information */}
              <h3 className="mb-5 mt-10 text-xl font-bold text-gray-900">
                Service Information
              </h3>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    label: "Year",
                    value: selectedProject.year,
                    icon: <FaCalendarAlt />,
                  },
                  {
                    label: "Client Type",
                    value: selectedProject.client,
                    icon: <FaBuilding />,
                  },
                  {
                    label: "Duration",
                    value: selectedProject.duration,
                    icon: <FaClock />,
                  },
                  {
                    label: "Service Area",
                    value: selectedProject.location,
                    icon: <FaMapMarkerAlt />,
                  },
                  {
                    label: "Category",
                    value: selectedProject.category,
                    icon: <FaRulerCombined />,
                  },
                  {
                    label: "Status",
                    value: selectedProject.status,
                    icon: <FaCheckCircle />,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-gray-200 p-5 transition hover:border-orange-300 hover:shadow-md"
                  >
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="text-orange-500">
                        {item.icon}
                      </span>
                      {item.label}
                    </div>

                    <p className="mt-3 font-bold text-gray-900">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Features */}
              <h3 className="mb-5 mt-10 text-xl font-bold text-gray-900">
                Scope of Services
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {selectedProject.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-lg bg-gray-50 p-4"
                  >
                    <FaCheckCircle className="shrink-0 text-orange-500" />
                    <span className="text-sm text-gray-700">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @keyframes projectEnter {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes modalEnter {
          from {
            opacity: 0;
            transform: translateY(25px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .group {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Projects;
