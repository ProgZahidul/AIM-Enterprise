import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";

const Contact = () => {
  return (
    <section id="contact" className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="font-semibold uppercase tracking-[4px] text-blue-500">
            Contact Us
          </p>

          <h2 className="mt-4 text-4xl font-bold text-gray-900 lg:text-5xl">
            Let's Build Something Great Together
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-600">
            Have a construction project in mind? We'd love to hear from you.
            Send us a message and our team will get back to you shortly.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Side */}
          <div>
            <h3 className="mb-8 text-3xl font-bold">
              Get In Touch
            </h3>

            <div className="space-y-6">
              <div className="flex items-center gap-5 rounded-xl bg-white p-6 shadow">
                <FaPhoneAlt className="text-2xl text-blue-500" />

                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-gray-600">
                    +880 1234-567890
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-xl bg-white p-6 shadow">
                <MdOutlineMailOutline className="text-2xl text-blue-500" />

                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-600">
                    info@construct.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 rounded-xl bg-white p-6 shadow">
                <IoLocationOutline className="text-2xl text-blue-500" />

                <div>
                  <p className="font-semibold">Office</p>
                  <p className="text-gray-600">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="rounded-2xl bg-white p-8 shadow">
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-lg border p-4 outline-none focus:border-orange-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-lg border p-4 outline-none focus:border-orange-500"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full rounded-lg border p-4 outline-none focus:border-orange-500"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full rounded-lg border p-4 outline-none focus:border-orange-500"
              ></textarea>

              <button className="w-full rounded-lg bg-blue-500 py-4 font-semibold text-white transition hover:bg-orange-600">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Google Map */}
        {/* <div className="mt-20 overflow-hidden rounded-2xl shadow-lg">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=Dhaka,Bangladesh&output=embed"
            className="h-[450px] w-full"
            loading="lazy"
          ></iframe>
        </div> */}
      </div>
    </section>
  );
};

export default Contact;