"use client";

import Image from "next/image";
import { servicesData } from "@/data/services";

/**
 * Services – grid of coffee cards (Espresso, Americano, Cappuccino).
 * id="services" is the target for Navbar link /#services. Staggered AOS delay per card from data.
 */
export function Services() {
  return (
    <>
      {/* Anchor for in-page link from Navbar (e.g. /#services) */}
      <span id="services" />
      <div className="py-10 bg-brandMist">
        <div className="container">
          <div className="text-center mb-20">
            <h1 className="text-4xl font-bold font-cursive text-dark">
              مشروبات نرشحها لك
            </h1>
          </div>
          {/* group = parent for group-hover on child; key required for list items in React */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14 md:gap-5 place-items-center">
            {servicesData.map((service) => (
              <div
                key={service.id}
                data-aos="fade-up"
                data-aos-delay={service.aosDelay}
                className="rounded-2xl bg-white hover:bg-primary hover:text-white relative shadow-xl shadow-primary/10 duration-high group max-w-[300px]"
              >
                <div className="h-[122px]">
                  <Image
                    src={service.img}
                    alt={service.name}
                    width={200}
                    height={122}
                    className="max-w-[200px] block mx-auto transform -translate-y-14 group-hover:scale-105 group-hover:rotate-6 duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <h2 className="text-xl font-bold">{service.name}</h2>
                  <p className="text-dark/60 group-hover:text-white duration-high text-sm line-clamp-2">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
