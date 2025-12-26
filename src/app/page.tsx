import Navbar from "@/components/Navbar";
import FAQ from "@/sections/Quontex/Faq";
import Hero from "@/sections/Quontex/Hero";
import Services from "@/sections/Quontex/Services";
import Tagline from "@/sections/Quontex/Tagline";


export default function Home() {
  return (
    <>
    <Navbar/>
    {/* hero section */}
    <Hero/>
    {/* Tagline */}
    <Tagline/>
    {/* services */}
    <Services/>
    {/* faq */}
    <FAQ/>
    </>
  );
}
