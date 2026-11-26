import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TextReveal from "@/components/TextReveal";
import CompanySplit from "@/components/CompanySplit";
import Services from "@/components/Services";
import WorkMarquee from "@/components/WorkMarquee";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TextReveal />
        <CompanySplit />
        <Services />
        <WorkMarquee />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
