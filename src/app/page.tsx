import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import ExperienceFlow from "@/components/ExperienceFlow";
import InfoTimings from "@/components/InfoTimings";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import MobileStickyBar from "@/components/MobileStickyBar";
import Schema from "@/components/Schema";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20">
      <Schema />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <BookingForm />
      <WhyUs />
      <Testimonials />
      <ExperienceFlow />
      <InfoTimings />
      <FAQ />
      <Footer />
      <MobileStickyBar />
    </main>
  );
}
