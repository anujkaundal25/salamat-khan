import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedProjects from "@/components/FeaturedProjects";
import ProjectBook from "@/components/ProjectBook";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import CreativeProcess from "@/components/CreativeProcess";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FaceBuddy from "@/components/FaceBuddy";
import PinIntro from "@/components/PinIntro";
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        {/* <FeaturedProjects /> */}
        <ProjectBook />
        <Skills />
        <Services />
        <CreativeProcess />
        <Contact />
      </main>
      <Footer />
      <FaceBuddy />
      <PinIntro />
    </>
  );
}
