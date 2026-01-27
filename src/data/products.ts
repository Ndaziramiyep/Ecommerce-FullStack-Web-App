import type { Product, Category } from '../types';

export const products: Product[] = [
  // Men's Fashion
  {
    id: 1,
    name: "Men's Casual Blazer",
    price: 89.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    category: "Men's Fashion",
    rating: 4.5,
    reviews: 128,
    isSale: true,
    colors: ['Navy', 'Black', 'Gray'],
    sizes: ['S', 'M', 'L', 'XL'],
    brand: 'StyleCo'
  },
  {
    id: 2,
    name: "Striped Cotton T-Shirt",
    price: 29.99,
    originalPrice: 39.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    category: "Men's Fashion",
    rating: 4.2,
    reviews: 67,
    isSale: true,
    colors: ['White', 'Blue', 'Red'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    brand: 'BasicWear'
  },
  {
    id: 3,
    name: "Denim Jacket",
    price: 69.99,
    originalPrice: 89.99,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400",
    category: "Men's Fashion",
    rating: 4.4,
    reviews: 156,
    isSale: true,
    colors: ['Blue', 'Black', 'Light Blue'],
    sizes: ['S', 'M', 'L', 'XL'],
    brand: 'DenimCo'
  },
  {
    id: 4,
    name: "Men's Polo Shirt",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400",
    category: "Men's Fashion",
    rating: 4.3,
    reviews: 89,
    isNew: true,
    colors: ['White', 'Navy', 'Green'],
    sizes: ['S', 'M', 'L', 'XL'],
    brand: 'PoloMax'
  },
  {
    id: 5,
    name: "Men's Chinos",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400",
    category: "Men's Fashion",
    rating: 4.1,
    reviews: 112,
    colors: ['Khaki', 'Navy', 'Black'],
    sizes: ['30', '32', '34', '36', '38'],
    brand: 'ChiStyle'
  },
  
  // Women's Fashion
  {
    id: 6,
    name: "Women's Handbag",
    price: 124.99,
    originalPrice: 189.99,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
    category: "Women's Fashion",
    rating: 4.3,
    reviews: 89,
    isSale: true
  },
  {
    id: 7,
    name: "Women's Summer Dress",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400",
    category: "Women's Fashion",
    rating: 4.6,
    reviews: 203,
    isNew: true
  },
  {
    id: 8,
    name: "Women's Blouse",
    price: 49.99,
    originalPrice: 69.99,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400",
    category: "Women's Fashion",
    rating: 4.4,
    reviews: 156,
    isSale: true
  },
  {
    id: 9,
    name: "Women's Cardigan",
    price: 65.99,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400",
    category: "Women's Fashion",
    rating: 4.2,
    reviews: 78
  },
  {
    id: 10,
    name: "Women's Jeans",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400",
    category: "Women's Fashion",
    rating: 4.5,
    reviews: 234
  },
  
  // Shoes
  {
    id: 11,
    name: "White Leather Sneakers",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
    category: "Shoes",
    rating: 4.8,
    reviews: 256,
    isNew: true
  },
  {
    id: 12,
    name: "Women's Running Shoes",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    category: "Shoes",
    rating: 4.1,
    reviews: 92
  },
  {
    id: 13,
    name: "Men's Dress Shoes",
    price: 149.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400",
    category: "Shoes",
    rating: 4.7,
    reviews: 189,
    isSale: true
  },
  {
    id: 14,
    name: "Women's Heels",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400",
    category: "Shoes",
    rating: 4.3,
    reviews: 145
  },
  {
    id: 15,
    name: "Casual Loafers",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1582897085656-c636d006a246?w=400",
    category: "Shoes",
    rating: 4.4,
    reviews: 167,
    isNew: true
  },
  
  // Electronics
  {
    id: 16,
    name: "Wireless Headphones",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    category: "Electronics",
    rating: 4.6,
    reviews: 312,
    isSale: true
  },
  {
    id: 17,
    name: "Smartphone Case",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1601593346740-925612772716?w=400",
    category: "Electronics",
    rating: 4.2,
    reviews: 89
  },
  {
    id: 18,
    name: "Bluetooth Speaker",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
    category: "Electronics",
    rating: 4.5,
    reviews: 203,
    isNew: true
  },
  {
    id: 19,
    name: "Laptop Stand",
    price: 49.99,
    originalPrice: 69.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    category: "Electronics",
    rating: 4.3,
    reviews: 156,
    isSale: true
  },
  {
    id: 20,
    name: "Wireless Mouse",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
    category: "Electronics",
    rating: 4.4,
    reviews: 234
  },
  
  // Accessories
  {
    id: 21,
    name: "Designer Sunglasses",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
    category: "Accessories",
    rating: 4.6,
    reviews: 143
  },
  {
    id: 22,
    name: "Leather Wallet",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
    category: "Accessories",
    rating: 4.7,
    reviews: 203,
    isNew: true
  },
  {
    id: 23,
    name: "Silver Watch",
    price: 249.99,
    originalPrice: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    category: "Accessories",
    rating: 4.8,
    reviews: 189,
    isSale: true
  },
  {
    id: 24,
    name: "Leather Belt",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    category: "Accessories",
    rating: 4.3,
    reviews: 112
  },
  {
    id: 25,
    name: "Baseball Cap",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400",
    category: "Accessories",
    rating: 4.1,
    reviews: 67,
    isNew: true
  },
  
  // Home & Garden
  {
    id: 26,
    name: "Ceramic Vase",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    category: "Home & Garden",
    rating: 4.4,
    reviews: 89
  },
  {
    id: 27,
    name: "Throw Pillow",
    price: 24.99,
    originalPrice: 34.99,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
    category: "Home & Garden",
    rating: 4.2,
    reviews: 156,
    isSale: true
  },
  {
    id: 28,
    name: "Wall Art Print",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400",
    category: "Home & Garden",
    rating: 4.5,
    reviews: 203,
    isNew: true
  },
  {
    id: 29,
    name: "Table Lamp",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    category: "Home & Garden",
    rating: 4.3,
    reviews: 134
  },
  {
    id: 30,
    name: "Plant Pot",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400",
    category: "Home & Garden",
    rating: 4.6,
    reviews: 78
  }
];

export const categories: Category[] = [
  {
    id: 1,
    name: "Men's Fashion",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    productCount: 5
  },
  {
    id: 2,
    name: "Women's Fashion",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400",
    productCount: 5
  },
  {
    id: 3,
    name: "Shoes",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
    productCount: 5
  },
  {
    id: 4,
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    productCount: 5
  },
  {
    id: 5,
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
    productCount: 5
  },
  {
    id: 6,
    name: "Home & Garden",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
    productCount: 5
  }
];