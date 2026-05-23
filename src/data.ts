import { Product, Order } from './context/AppContext';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Men Casual Shirt",
    price: 29.99,
    originalPrice: 49.99,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format",
    category: "Shirts",
    inStock: true,
    size: "M",
    color: "Blue"
  },
  {
    id: 2,
    name: "Men Polo T-Shirt",
    price: 19.99,
    originalPrice: 24.99,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&auto=format",
    category: "Polo Shirts",
    inStock: true,
    size: "L",
    color: "Black"
  },
  {
    id: 3,
    name: "Men Printed T-Shirt",
    price: 14.99,
    originalPrice: 19.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format",
    category: "T-Shirts",
    inStock: true
  },
  {
    id: 4,
    name: "Men Hoodie",
    price: 34.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&auto=format",
    category: "Winter",
    inStock: true
  },
  {
    id: 5,
    name: "Analog Watch",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1524592091214-8c97af1c0db4?w=500&auto=format",
    category: "Accessories",
    inStock: true
  },
  {
    id: 6,
    name: "Nike Air Max",
    price: 89.99,
    originalPrice: 120.0,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format",
    category: "Shoes",
    inStock: true,
    size: "10",
    color: "White"
  },
  {
    id: 7,
    name: "Leather Backpack",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&auto=format",
    category: "Bags",
    inStock: true,
    color: "Brown"
  },
  {
    id: 8,
    name: "Rayban Sunglasses",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1511499767390-a7335958beba?w=500&auto=format",
    category: "Accessories",
    inStock: true
  }
];

export const ORDERS: Order[] = [
  {
    id: "#12345",
    date: "May 10, 2024",
    status: "Pending",
    items: 2,
    total: 149.98,
    products: [PRODUCTS[0], PRODUCTS[5]]
  },
  {
    id: "#12344",
    date: "May 05, 2024",
    status: "Shipped",
    items: 3,
    total: 239.97,
    products: [PRODUCTS[1], PRODUCTS[2], PRODUCTS[3]]
  },
  {
    id: "#12343",
    date: "Apr 28, 2024",
    status: "Delivered",
    items: 1,
    total: 49.99,
    products: [PRODUCTS[6]]
  },
  {
    id: "#12342",
    date: "Apr 20, 2024",
    status: "Cancelled",
    items: 2,
    total: 39.98,
    products: [PRODUCTS[2], PRODUCTS[4]]
  }
];
