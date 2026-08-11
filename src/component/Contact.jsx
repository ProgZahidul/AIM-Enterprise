import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaBuilding,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="bg-gray-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="font-semibold uppercase tracking-[0.2em] text-blue-500">
            Contact Us
          </span>

          {/* <h2 className="mt-4 text-4xl font-bold text-gray-900 lg:text-5xl">
            Get In Touch With
            <br />
            AIM ENTERPRISE
          </h2> */}

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            Contact us for professional engineering, construction,
            contracting, and supply services. We are committed to providing
            reliable solutions for our valued clients.
          </p>
        </div>

        {/* Contact Information */}
        <div className="grid gap-8 md:grid-cols-2">

          {/* Corporate Address */}
          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <div className="mb-5 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500 text-xl text-white">
                <FaBuilding />
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
                Corporate Office
              </h3>
            </div>

            <div className="flex gap-4">
              <FaMapMarkerAlt className="mt-1 flex-shrink-0 text-xl text-blue-500" />

              <p className="leading-7 text-gray-600">
                Shamsul Alamin Tower, Apon Heights
                <br />
                House # 27/1/B, Apartment # C-10
                <br />
                Road # 3, Shyamoli
                <br />
                Dhaka-1207, Bangladesh
              </p>
            </div>
          </div>

          {/* Registered Address */}
          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <div className="mb-5 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500 text-xl text-white">
                <FaBuilding />
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
                Registered Office
              </h3>
            </div>

            <div className="flex gap-4">
              <FaMapMarkerAlt className="mt-1 flex-shrink-0 text-xl text-blue-500" />

              <p className="leading-7 text-gray-600">
                165, Hajratnagor
                <br />
                Kamranggirchor, Dhaka
                <br />
                Bangladesh
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-blue-500 text-xl text-white">
                <FaPhoneAlt />
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  Phone
                </h3>

                <p className="mt-2 leading-7 text-gray-600">
                  +8801716-058965
                  <br />
                  +8801711-258615
                </p>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-blue-500 text-xl text-white">
                <FaEnvelope />
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  Email
                </h3>

                <a
                  href="mailto:bdaimenterprise@gmail.com"
                  className="mt-2 inline-block text-gray-600 transition hover:text-blue-500"
                >
                  bdaimenterprise@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

