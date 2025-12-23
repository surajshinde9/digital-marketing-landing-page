import Services from "../components/Services";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import WhyUs from "../components/WhyUs";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Contact  from "@/components/Contact";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <div>
      <Navbar />
     <Hero/>
     <Services/>
     <WhyUs/>
     <Pricing/>
     <Testimonials/>
     <Contact/>
     <Footer/>
    </div>
  );
}
