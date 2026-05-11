import { useClinic } from "../hooks/useClinic";
import SEOHead from "./SEOHead";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Services from "./Services";
import Features from "./Features";
import About from "./About";
import Process from "./Process";
import Reviews from "./Reviews";
import FAQ from "./FAQ";
import Contact from "./Contact";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";

export default function ClinicPage() {
  const clinic = useClinic();

  return (
    <>
      <SEOHead clinic={clinic} />
      <Navbar clinic={clinic} />
      <main>
        <Hero clinic={clinic} />
        <Services clinic={clinic} />
        <Features clinic={clinic} />
        <About clinic={clinic} />
        <Process clinic={clinic} />
        <Reviews clinic={clinic} />
        <FAQ clinic={clinic} />
        <Contact clinic={clinic} />
      </main>
      <Footer clinic={clinic} />
      <WhatsAppFloat clinic={clinic} />
    </>
  );
}
