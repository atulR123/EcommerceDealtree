// Core Types for Dealtree

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  gender: Gender;
  price: number;
  images: string[];
  description: string;
  details: string[];
  sizes?: string[];
  colors?: string[];
  featured?: boolean;
  new?: boolean;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  products: string[]; // product IDs
}

export interface NavItem {
  name: string;
  href: string;
  megaMenu?: MegaMenuSection[];
}

export interface MegaMenuSection {
  title: string;
  links: { name: string; href: string }[];
  image?: string;
}

export enum ProductCategory {
  BAGS = 'bags',
  CLOTHING = 'clothing',
  SHOES = 'shoes',
  ACCESSORIES = 'accessories',
  JEWELRY = 'jewelry',
  PERFUME = 'perfume',
  HOME = 'home',
}

export enum Gender {
  WOMEN = 'women',
  MEN = 'men',
  UNISEX = 'unisex',
}
