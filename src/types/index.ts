export type Category =
  | "todos"
  | "proteina"
  | "creatina"
  | "preworkout"
  | "vitaminas"
  | "perdida";

export interface Product {
  id: number;
  name: string;
  slug: string;
  category: Category;
  categoryLabel: string;
  price: number;
  description: string;
  details: string;
  image: string;
  badge?: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}
