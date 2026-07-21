import type { ServiceItem } from "@/types";

/**
 * Coffee types for the Services grid. aosDelay (ms string) controls staggered AOS fade-up per card.
 */
export const servicesData: ServiceItem[] = [
  {
    id: 1,
    img: "/coffee2.png",
    name: "إسبريسو",
    description:
      "جرعة مركزة بطعم غني وقوام ناعم، مناسبة لبداية يوم سريعة وواضحة.",
    aosDelay: "100",
  },
  {
    id: 2,
    img: "/coffee2.png",
    name: "أمريكانو",
    description:
      "قهوة خفيفة ومتوازنة لمحبي النكهة الهادئة التي ترافق العمل والقراءة.",
    aosDelay: "300",
  },
  {
    id: 3,
    img: "/coffee2.png",
    name: "كابتشينو",
    description:
      "مزيج دافئ من الإسبريسو والحليب المخملي مع رغوة ناعمة ولمسة أنيقة.",
    aosDelay: "500",
  },
];
