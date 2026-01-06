
import { NavLink, FloatingTag, MenuItem } from './types';

export const NAV_LINKS_LEFT: NavLink[] = [
  { label: 'Home', href: '#' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Why Us', href: '#why-us' },
];

export const NAV_LINKS_RIGHT: NavLink[] = [
  { label: 'How to Order', href: '#how-to-order' },
  { label: 'Contact', href: '#contact' },
];

export const COLORS = {
  bg: '#F3EBD4',
  primary: '#472417',
  accent: '#EBB442',
  white: '#FFFFFF',
};

export const FLOATING_TAGS: FloatingTag[] = [
  { text: 'GOURMET TREATS', color: '#EBB442', className: 'top-[15%] right-[25%] rotate-[-10deg]' },
  { text: 'NEW MENU', color: '#EBB442', className: 'top-[30%] right-[15%] rotate-[15deg]' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Cakes
  {
    id: '1',
    name: 'Midnight Lava Cake',
    description: '70% dark chocolate heart that flows with warmth and intense cocoa notes.',
    price: 'RM 11.00',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800',
    category: 'Cakes'
  },
  {
    id: '2',
    name: 'Signature Cheesecake',
    description: 'Ultra-creamy New York style base with a choice of honeycomb or salted caramel.',
    price: 'RM 13.50',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=800',
    category: 'Cakes'
  },
  {
    id: '3',
    name: 'Velvet Tiramisu',
    description: 'Layers of espresso-soaked ladyfingers and whipped mascarpone cream.',
    price: 'RM 12.50',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800',
    category: 'Cakes'
  },
  // Pastries
  {
    id: '4',
    name: 'Wild Berry Tart',
    description: 'Crisp buttery pastry filled with vanilla bean custard and fresh harvest berries.',
    price: 'RM 14.00',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800',
    category: 'Pastries'
  },
  {
    id: '5',
    name: 'Gold Leaf Crème Brûlée',
    description: 'Classic Madagascar vanilla custard topped with a hand-torched sugar crust.',
    price: 'RM 15.00',
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&q=80&w=800',
    category: 'Pastries'
  },
  // Macarons
  {
    id: '6',
    name: 'Artisan Macarons',
    description: 'A delicate selection of six seasonal flavors inspired by Parisian springs.',
    price: 'RM 24.00',
    image: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&q=80&w=800',
    category: 'Macarons'
  },
  {
    id: '7',
    name: 'Pistachio Dream',
    description: 'Hand-picked Sicilian pistachios blended into a silky ganache.',
    price: 'RM 4.50',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800',
    category: 'Macarons'
  },
  // Beverages
  {
    id: '8',
    name: 'Lavender Latte',
    description: 'Espresso with steamed milk and organic lavender syrup infused with honey.',
    price: 'RM 6.50',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800',
    category: 'Beverages'
  },
  {
    id: '9',
    name: 'Belgian Hot Cocoa',
    description: 'Rich melted chocolate with homemade marshmallow and a hint of cinnamon.',
    price: 'RM 7.00',
    image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&q=80&w=800',
    category: 'Beverages'
  }
];
