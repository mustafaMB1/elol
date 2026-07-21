"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { Services } from "@/components/Services/Services";
import { Banner } from "@/components/Banner/Banner";
import { Products } from "@/components/Products/Products";
import { Footer } from "@/components/Footer/Footer";

export default function HomePage() {
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 700,
      easing: "ease-in",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-white dark:bg-brandDark dark:text-white duration-200 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Banner />
      <Products />
      <Footer />
    </div>
  );
}
