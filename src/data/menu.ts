import type { NavMenuItem } from "@/types";

/**
 * Navigation menu items consumed by Navbar. Links use hash fragments (#services, #about) for in-page scroll.
 */
export const navMenuItems: NavMenuItem[] = [
  { id: 1, name: "الرئيسية", link: "/#" },
  { id: 2, name: "قائمتنا", link: "/#services" },
  { id: 3, name: "عن المكان", link: "/#about" },
];
