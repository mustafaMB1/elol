"use client";

import Image from "next/image";
import Slider from "react-slick";
import type { Settings } from "react-slick";
import { productsData } from "@/data/products";

/**
 * Products carousel. Keeps the same slider behavior while showing menu items.
 */
export function Products() {
  const settings: Settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section id="products" className="py-10 mb-10 bg-white">
      <div className="container">
        <div className="mb-10">
          <h1
            data-aos="fade-up"
            className="text-center text-4xl font-bold font-cursive text-dark"
          >
            ما نقدمه
          </h1>
        </div>
        <div data-aos="zoom-in">
          <Slider {...settings}>
            {productsData.map((product) => (
              <div className="my-6" key={product.id}>
                <div className="flex min-h-[340px] flex-col gap-4 shadow-lg shadow-primary/10 py-8 px-6 mx-4 rounded-xl bg-brandSoft relative">
                  <div className="mb-2 flex justify-center">
                    <Image
                      src={product.img}
                      alt={product.name}
                      width={160}
                      height={120}
                      className="h-32 w-40 object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-center justify-between gap-4 text-center">
                    <div className="space-y-3">
                      <h2 className="text-xl font-bold text-dark font-cursive2">
                        {product.name}
                      </h2>
                      <p className="text-xs leading-6 text-dark/60">
                        {product.ingredients}
                      </p>
                    </div>
                    <p className="rounded-full bg-white px-5 py-2 text-lg font-bold text-secondary shadow-sm">
                      {product.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
