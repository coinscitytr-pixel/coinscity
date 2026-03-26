import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Ticker from "../components/Ticker";
import ExchangeCalculator from "../components/ExchangeCalculator";
import Services from "../components/Services";
import HowItWorks from "../components/HowItWorks";
import Countries from "../components/Countries";
import Location from "../components/Location";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Index() {
  return (
    <div style={{ background: "#0A0A0A", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <Ticker />
      <ExchangeCalculator />
      <Services />
      <HowItWorks />
      <Countries />
      <Location />
      <CTA />
      <Footer />
    </div>
  );
}
