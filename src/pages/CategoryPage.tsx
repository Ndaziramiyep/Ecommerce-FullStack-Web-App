import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ChevronDown, Grid, List } from 'lucide-react';
import { Header } from '../components/Header';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { useCart } from '../hooks/useCart';

export const CategoryPage = () => {
  const { category } = useParams();
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const { addToCart, getTotalItems } = useCart();

  const categoryProducts = products.filter(p => 
    p.category.toLowerCase().includes(category?.toLowerCase() || '')
  );

  return (
    <div className="min-h-screen bg-white">
      <Header
        cartItemsCount={getTotalItems}
        onCartClick={() => {}}
        onSearch={() => {}}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
          <span>Home</span>
          <span>/</span>
          <span>Shop</span>
          <span>/</span>
          <span className="text-gray-900 capitalize">{category}</span>
        </div>

        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 capitalize">{category}</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            {/* Product Categories */}
            <div className="mb-6">
              <h3 className="flex items-center justify-between font-semibold text-gray-900 mb-4">
                PRODUCT CATEGORIES
                <ChevronDown className="h-4 w-4" />
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>Accessories</span>
                  <span className="text-gray-500">(47)</span>
                </li>
                <li className="flex justify-between">
                  <span>Bags & Backpacks</span>
                  <span className="text-gray-500">(4)</span>
                </li>
                <li className="flex justify-between">
                  <span>Beauty & Care</span>
                  <span className="text-gray-500">(3)</span>
                </li>
                <li className="flex justify-between">
                  <span>Jewellery</span>
                  <span className="text-gray-500">(4)</span>
                </li>
                <li className="flex justify-between">
                  <span>Shoes</span>
                  <span className="text-gray-500">(2)</span>
                </li>
                <li className="flex justify-between">
                  <span>Watches</span>
                  <span className="text-gray-500">(4)</span>
                </li>
                <li className="flex justify-between">
                  <span>Women</span>
                  <span className="text-gray-500">(17)</span>
                </li>
              </ul>
            </div>

            {/* Filter by Price */}
            <div className="mb-6">
              <h3 className="flex items-center justify-between font-semibold text-gray-900 mb-4">
                FILTER BY PRICE
                <ChevronDown className="h-4 w-4" />
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>$0.00-$50.00</span>
                  <span className="text-gray-500">(3)</span>
                </li>
                <li className="flex justify-between">
                  <span>$50.00-$100.00</span>
                  <span className="text-gray-500">(4)</span>
                </li>
                <li className="flex justify-between">
                  <span>$100.00-$150.00</span>
                  <span className="text-gray-500">(2)</span>
                </li>
              </ul>
            </div>

            {/* Filter by Color */}
            <div className="mb-6">
              <h3 className="flex items-center justify-between font-semibold text-gray-900 mb-4">
                FILTER BY COLOR
                <ChevronDown className="h-4 w-4" />
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-black rounded mr-2"></div>
                    <span>Black</span>
                  </div>
                  <span className="text-gray-500">(2)</span>
                </li>
                <li className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-blue-600 rounded mr-2"></div>
                    <span>Dark Blue</span>
                  </div>
                  <span className="text-gray-500">(3)</span>
                </li>
                <li className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-red-600 rounded mr-2"></div>
                    <span>Red</span>
                  </div>
                  <span className="text-gray-500">(2)</span>
                </li>
                <li className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-white border rounded mr-2"></div>
                    <span>White</span>
                  </div>
                  <span className="text-gray-500">(1)</span>
                </li>
              </ul>
            </div>

            {/* Filter by Size */}
            <div className="mb-6">
              <h3 className="flex items-center justify-between font-semibold text-gray-900 mb-4">
                FILTER BY SIZE
                <ChevronDown className="h-4 w-4" />
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>XS</span>
                  <span className="text-gray-500">(1)</span>
                </li>
                <li className="flex justify-between">
                  <span>S</span>
                  <span className="text-gray-500">(1)</span>
                </li>
                <li className="flex justify-between">
                  <span>M</span>
                  <span className="text-gray-500">(1)</span>
                </li>
                <li className="flex justify-between">
                  <span>L</span>
                  <span className="text-gray-500">(2)</span>
                </li>
                <li className="flex justify-between">
                  <span>XL</span>
                  <span className="text-gray-500">(2)</span>
                </li>
              </ul>
            </div>

            {/* Average Rating */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">AVERAGE RATING</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center">
                  <div className="flex text-yellow-400 mr-2">
                    {'★★★★★'.split('').map((star, i) => (
                      <span key={i}>{star}</span>
                    ))}
                  </div>
                  <span className="text-gray-500">(4)</span>
                </li>
                <li className="flex items-center">
                  <div className="flex text-yellow-400 mr-2">
                    {'★★★★☆'.split('').map((star, i) => (
                      <span key={i}>{star}</span>
                    ))}
                  </div>
                  <span className="text-gray-500">(2)</span>
                </li>
                <li className="flex items-center">
                  <div className="flex text-yellow-400 mr-2">
                    {'★★★☆☆'.split('').map((star, i) => (
                      <span key={i}>{star}</span>
                    ))}
                  </div>
                  <span className="text-gray-500">(1)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b">
              <div className="text-sm text-gray-600">
                Showing 1-9 results
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'text-blue-600' : 'text-gray-400'}`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'text-blue-600' : 'text-gray-400'}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
                
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-1 text-sm"
                >
                  <option value="default">Default sorting</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Average Rating</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};