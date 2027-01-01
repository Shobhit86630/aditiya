import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InShort from "@/components/InShort";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col gap-3 p-3 md:gap-6 md:p-6">
        <Hero />
        <InShort />
        <Projects />
        <Process />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
