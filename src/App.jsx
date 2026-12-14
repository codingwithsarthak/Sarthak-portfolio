import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Achievements from "./components/Achievment";
import CodingProfiles from "./components/CodingProfiles";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CodingProfiles />
        <Education />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;