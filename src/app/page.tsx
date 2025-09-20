import { Cta_section, Features_section, Footer, Hero_section, Navbar, Stats_section, Testimonials_section } from "@/components/landing";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Navbar/>
      <Hero_section/>
      <Stats_section />
      <Features_section />
      <Testimonials_section />
      <Cta_section />
      <Footer />
    </div>
  );
}
