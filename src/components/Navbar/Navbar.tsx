"use client";

import Image from "next/image";
import { FaCoffee } from "react-icons/fa";
import { navMenuItems } from "@/data/menu";
import { ASSETS } from "@/lib/constants";

export function Navbar() {
  return (
    <div className="bg-gradient-to-r from-brandDark via-secondary to-primary shadow-md text-white">
      <div className="container py-2">
        <div className="flex justify-between items-center">
          <div data-aos="fade-down" data-aos-once="true">
            <a
              href="#"
              className="font-bold text-2xl sm:text-3xl flex justify-center items-center gap-2 tracking-wider font-cursive"
            >
              <Image
                src={ASSETS.logo}
                alt="شعار أيلول كوفي"
                width={110}
                height={110}
                className="w-14"
              />
              أيلول كوفي
            </a>
          </div>
          <div
            data-aos="fade-down"
            data-aos-once="true"
            data-aos-delay="300"
            className="flex justify-between items-center gap-4"
          >
            <ul className="hidden sm:flex items-center gap-4">
              {navMenuItems.map((menu) => (
                <li key={menu.id}>
                  <a
                    href={menu.link}
                    className="inline-block text-xl py-4 px-4 text-white/70 hover:text-white duration-200"
                  >
                    {menu.name}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="bg-white/15 hover:bg-white/25 border border-white/30 hover:scale-105 duration-200 text-white px-4 py-2 rounded-full flex items-center gap-3"
            >
              اطلب الآن
              <FaCoffee className="text-xl text-white drop-shadow-sm cursor-pointer" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
