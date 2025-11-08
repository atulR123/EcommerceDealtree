import { NavItem } from '@/types';

export const NAV_ITEMS: NavItem[] = [
  {
    name: 'GIFTS',
    href: '/gifts',
    megaMenu: [
      {
        title: 'Gift Ideas',
        links: [
          { name: 'Gifts for Her', href: '/gifts/her' },
          { name: 'Gifts for Him', href: '/gifts/him' },
          { name: 'Gift Sets', href: '/gifts/sets' },
        ],
      },
    ],
  },
  {
    name: 'WOMEN',
    href: '/women',
    megaMenu: [
      {
        title: 'Clothing',
        links: [
          { name: 'New Arrivals', href: '/women/new' },
          { name: 'Dresses', href: '/women/dresses' },
          { name: 'Ready to Wear', href: '/women/ready-to-wear' },
        ],
      },
      {
        title: 'Accessories',
        links: [
          { name: 'Bags', href: '/women/bags' },
          { name: 'Shoes', href: '/women/shoes' },
          { name: 'Small Leather Goods', href: '/women/accessories' },
        ],
      },
    ],
  },
  {
    name: 'MEN',
    href: '/men',
    megaMenu: [
      {
        title: 'Clothing',
        links: [
          { name: 'New Arrivals', href: '/men/new' },
          { name: 'Ready to Wear', href: '/men/ready-to-wear' },
          { name: 'Outerwear', href: '/men/outerwear' },
        ],
      },
      {
        title: 'Accessories',
        links: [
          { name: 'Bags', href: '/men/bags' },
          { name: 'Shoes', href: '/men/shoes' },
          { name: 'Leather Goods', href: '/men/accessories' },
        ],
      },
    ],
  },
  {
    name: 'BAGS',
    href: '/bags',
  },
  {
    name: 'LINEA ROSSA',
    href: '/linea-rossa',
  },
  {
    name: 'FINE JEWELRY',
    href: '/jewelry',
  },
  {
    name: 'HOME',
    href: '/home',
  },
  {
    name: 'PERFUMES & BEAUTY',
    href: '/beauty',
  },
  {
    name: 'DEALTREE WORLD',
    href: '/world',
  },
];

export const FOOTER_LINKS = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Stores', href: '/stores' },
    { name: 'Contact', href: '/contact' },
    { name: 'Careers', href: '/careers' },
  ],
  service: [
    { name: 'Shipping & Returns', href: '/shipping' },
    { name: 'Size Guide', href: '/size-guide' },
    { name: 'Gift Cards', href: '/gift-cards' },
    { name: 'FAQs', href: '/faq' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
  ],
};
