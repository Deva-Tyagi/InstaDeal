"use client";
import Image from "next/image";
import Banner from "@/components/Home/Banner";
import About from "@/components/Home/About";
import Services from "@/components/Home/Services";
import Vision from "@/components/Home/Vision";
import Partners from "@/components/Home/Partners";
import Footer from "@/components/Home/Footer";
import Contact from "@/components/Home/Contact";
import Projects from "@/components/Home/Projects";

export default function Home() {
  return (
    <main>
      <Banner />
      <About />
      <Projects />
      <Services />
      <Vision />
      <Partners />
      <Contact />
    </main>
  );
}
