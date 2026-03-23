import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import WhatYouGet from "@/components/WhatYouGet";
import HowItWorks from "@/components/HowItWorks";
import Differentiation from "@/components/Differentiation";
import WhoItsFor from "@/components/WhoItsFor";
import Scarcity from "@/components/Scarcity";
import ApplicationForm from "@/components/ApplicationForm";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import StickyMobileCTA from "@/components/StickyMobileCTA";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Problem />
      <WhatYouGet />
      <HowItWorks />
      <Differentiation />
      <WhoItsFor />
      <Scarcity />
      <ApplicationForm />
      <FAQ />
      <FinalCTA />
      <StickyMobileCTA />
    </main>
  );
}
