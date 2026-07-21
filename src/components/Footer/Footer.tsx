"use client";

import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { footerLinks } from "@/data/footer";
import { ASSETS } from "@/lib/constants";

const bgImageStyle: React.CSSProperties = {
  backgroundImage: `url(${ASSETS.footerBg})`,
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  minHeight: "400px",
  width: "100%",
};

export function Footer() {
  return (
    <div style={bgImageStyle} className="text-white">
      <div className="bg-brandDark/85 min-h-[400px]">
        <div className="container grid md:grid-cols-3 pb-20 pt-5">
          <div className="py-8 px-4">
            <a
              href="#"
              className="font-semibold tracking-widest text-2xl sm:text-3xl font-cursive"
            >
              أيلول كوفي
            </a>
            <p className="pt-4">
              قهوة محضّرة بعناية، أجواء مريحة، ولحظات صغيرة تستحق أن تبدأ
              بفنجان جيد.
            </p>
            <a
              href="https://www.youtube.com/@arnobcorleone8570"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-white/15 hover:bg-white/25 border border-white/25 py-2 px-4 mt-5 text-sm rounded-full duration-200"
            >
              تابعنا على يوتيوب
            </a>
          </div>
          <div className="col-span-2 grid grid-cols-2 sm:grid-cols-3 md:pr-10">
            <div className="py-8 px-4">
              <h2 className="text-xl font-semibold sm:text-right mb-3">
                روابط مهمة
              </h2>
              <ul className="space-y-3">
                {footerLinks.map((item, index) => (
                  <li key={`important-${index}`}>
                    <a
                      href={item.link}
                      className="inline-block hover:scale-105 duration-200"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="py-8 px-4">
              <h2 className="text-xl font-semibold sm:text-right mb-3">
                تصفح سريع
              </h2>
              <ul className="space-y-3">
                {footerLinks.map((item, index) => (
                  <li key={`quick-${index}`}>
                    <a
                      href={item.link}
                      className="inline-block hover:scale-105 duration-200"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="py-8 px-4 col-span-2 sm:col-auto">
              <h2 className="text-xl font-semibold sm:text-right mb-3">
                تواصل معنا
              </h2>
              <div>
                <p className="mb-3">email@example.com</p>
                <p>+49 123456789</p>
                <div className="flex items-center gap-3 mt-6">
                  <a href="#" aria-label="Instagram">
                    <FaInstagram className="text-3xl hover:text-primary duration-300" />
                  </a>
                  <a href="#" aria-label="Facebook">
                    <FaFacebook className="text-3xl hover:text-primary duration-200" />
                  </a>
                  <a href="#" aria-label="LinkedIn">
                    <FaLinkedin className="text-3xl hover:text-primary duration-200" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
