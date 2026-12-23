import prisma from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TestPreparationPreview from "@/components/TestPreparationPreview";
import Footer from "@/components/Footer";
import DestinationPreview from "@/components/DestinationsPreview";
import SuccessStoriesPreview from "@/components/SuccessStoriesPreview";

import dynamic from "next/dynamic";
import GlobalReachSection from "@/components/GlobalReachSection";
import BlogsPreview from "@/components/BlogsPreview";
import UniversitiesPreview from "@/components/UniversitiesPreview";
import Philosophy from "@/components/Philosophy";
import Testimonials from "@/components/Testimonials";
import AccreditationHighlights from "@/components/AccreditationHighlights";



export default async function HomePage() {
  const settings = await prisma.siteSettings.findFirst();

  return (
    <>
      {/* <Navbar settings={settings} /> */}
      <Hero />
      <AccreditationHighlights />
   
      <GlobalReachSection />
      
      <TestPreparationPreview />
      <div id="destinations" className="scroll-mt-24">
        <DestinationPreview />
      </div>
      {/* <SuccessStoriesPreview /> */}
      <UniversitiesPreview/>
      <Testimonials/>
      <BlogsPreview/>
      
      
    </>
  );
}
