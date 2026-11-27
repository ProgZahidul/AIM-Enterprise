
import About from "../component/About";
import Contact from "../component/Contact";
import Hero from "../component/Hero";
import OngoingProjects from "../component/OngoingProjects";
import Projects from "../component/Projects";
import Services from "../component/Services";
import Team from "../component/Team";
import WhyChooseUs from "../component/WhyChoose";
import FloatingContact from "../component/FloatingContact";
import Clients from "../component/Clients";

const Home = () => {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />

      {/* <Testimonials /> */}

      {/* <Projects />
      <OngoingProjects /> */}
      <Clients />
      <Team />
      <Contact />

      {/* Chatbot + WhatsApp */}
      <FloatingContact />
    </div>
  );
};

export default Home;

