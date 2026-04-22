import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import Header from "../components/Header.jsx";
import About from "../components/About"
import Pricing from "../components/Pricing"
import {useRef} from "react"

const LandingPage = () => {

  const aboutRef = useRef(null);
  const featuresRef = useRef(null);
  const pricingRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };


  return (
    <div className="bg-[#020617] text-white">
      <Header scrollToSection={scrollToSection} refs={{ aboutRef, featuresRef, pricingRef }}/>
      <Hero />
      <About ref={aboutRef}/>
      <Features ref={featuresRef} />
      <HowItWorks />
      <Pricing ref={pricingRef}/>
      <CTA />
      <Footer />
    </div>
  );
};

export default LandingPage;