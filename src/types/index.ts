/** Shared types for the Coffee Cafe app (React fundamentals learning) */

export interface NavMenuItem {
  id: number;
  name: string;
  link: string;
}

export interface ServiceItem {
  id: number;
  img: string;
  name: string;
  description: string;
  aosDelay: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  text: string;
  img: string;
}

export interface FooterLinkItem {
  title: string;
  link: string;
}
