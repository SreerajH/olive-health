import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceNavigator from "@/components/ServiceNavigator";
import HomeCollection from "@/components/HomeCollection";
import WhyOlive from "@/components/WhyOlive";
import Accessibility from "@/components/Accessibility";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="top" className="pb-20 md:pb-0">
        <Hero />
        <ServiceNavigator />
        <HomeCollection />
        <WhyOlive />
        <Accessibility />
        <Visit />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
