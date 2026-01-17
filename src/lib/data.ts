import { NavItem } from '@/types';
import { getFeaturedProducts } from './fullDatabase';

export const navigationItems: NavItem[] = [
  { name: 'MEN', href: '/men' },
  { name: 'WOMEN', href: '/women' },
  { name: 'ACCESSORIES', href: '/accessories' },
  { name: 'BESTSELLERS', href: '/bestsellers' },
  { name: 'NEW ARRIVALS', href: '/new-arrivals' },
];

export const categories = [
  {
    id: '1',
    name: 'T-Shirts',
    image: 'https://images.bewakoof.com/t320/men-s-black-typo-graphic-printed-round-neck-t-shirt-628539-1720114499-1.jpg',
    link: '/tshirts',
  },
  {
    id: '2',
    name: 'Hoodies',
    image: 'https://images.bewakoof.com/t320/men-s-black-solid-hooded-sweatshirt-632439-1720114501-1.jpg',
    link: '/hoodies',
  },
  {
    id: '3',
    name: 'Joggers',
    image: 'https://images.bewakoof.com/t320/men-s-navy-blue-solid-joggers-632439-1720114502-1.jpg',
    link: '/joggers',
  },
  {
    id: '4',
    name: 'Boxers',
    image: 'https://images.bewakoof.com/t320/men-s-black-solid-boxers-632439-1720114503-1.jpg',
    link: '/boxers',
  },
  {
    id: '5',
    name: 'Shirts',
    image: 'https://images.bewakoof.com/t320/men-s-blue-solid-shirt-632439-1720114504-1.jpg',
    link: '/shirts',
  },
  {
    id: '6',
    name: 'Shorts',
    image: 'https://images.bewakoof.com/t320/men-s-black-solid-shorts-632439-1720114505-1.jpg',
    link: '/shorts',
  },
];

// Use products from full database
export const getFeaturedProductsData = getFeaturedProducts;
