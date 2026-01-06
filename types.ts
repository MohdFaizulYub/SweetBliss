
export interface NavLink {
  label: string;
  href: string;
}

export interface FloatingTag {
  text: string;
  color: string;
  className: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'Cakes' | 'Pastries' | 'Macarons' | 'Beverages';
}

export interface CartItem extends MenuItem {
  quantity: number;
}