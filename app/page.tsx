import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EngineersEdge from "@/components/EngineersEdge";
import ServiceMenu from "@/components/ServiceMenu";
import PrivateWorkshop from "@/components/PrivateWorkshop";
import BookingProcess from "@/components/BookingProcess";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen bg-garage-bg">
      <Navbar />
      <HeroSection />
      <EngineersEdge />
      <ServiceMenu />
      <PrivateWorkshop />
      <BookingProcess />
      <MapSection />
      <Footer />
      <StickyWhatsApp />
    </main>
  );
}
