import Hero from "@/components/Hero";
import About from "./about/page";
import Project from "./project/page";
import Contact from "./contact/page";
import Skills from "./skills/page";

const page = () => {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Skills />
        <Project />
        <Contact />
      </main>
    </>
  );
};

export default page;
