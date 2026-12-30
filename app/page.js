import AuroraBlobs from "../components/AuroraBlobs.jsx";
import CloudBrain from "../components/CloudBrain.jsx";
import CtaBand from "../components/CtaBand.jsx";
import CursorGlow from "../components/CursorGlow.jsx";
import Deploy from "../components/Deploy.jsx";
import Downloads from "../components/Downloads.jsx";
import Duo from "../components/Duo.jsx";
import Faq from "../components/Faq.jsx";
import Features from "../components/Features.jsx";
import Footer from "../components/Footer.jsx";
import Hero from "../components/Hero.jsx";
import Nav from "../components/Nav.jsx";
import ScrollProgress from "../components/ScrollProgress.jsx";
import Ticker from "../components/Ticker.jsx";
import Watch from "../components/Watch.jsx";

export default function Page() {
  return (
    <main id="top" className="relative min-h-screen">
      <ScrollProgress />
      <CursorGlow />
      <Nav />
      <Hero />
      <Ticker />
      <Duo />
      <CloudBrain />
      <Features />
      <Downloads />
      <Deploy />
      <Faq />
      <Watch />
      <CtaBand />
      <Footer />
    </main>
  );
}
