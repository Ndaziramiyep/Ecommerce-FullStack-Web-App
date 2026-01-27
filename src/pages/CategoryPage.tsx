import { useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { StickyNav } from '../components/StickyNav';
import { ProductCard } from '../components/ProductCard';
import { Filter, X } from 'lucide-react';
import { products } from '../data/products';
import type { Product } from '../types';

interface CategoryPageProps {
  category: string;
  cartItemsCount?: number;
  onCartClick?: () => void;
  onSearch?: (query: string) => void;
  onLoginClick?: () => void;
  onAddToCart?: (product: Product) => void;
  onHomeClick?: () => void;
  onShopClick?: () => void;
  onCheckoutClick?: () => void;
}

export const CategoryPage = ({
  category,
  cartItemsCount = 0,
  onCartClick = () => {},
  onSearch = () => {},
  onLoginClick = () => {},
  onAddToCart = () => {},
  onHomeClick = () => {},
  onShopClick = () => {},
  onCheckoutClick = () => {}
}: CategoryPageProps) => {
  const [filters, setFilters] = useState({
    colors: [] as string[],
    sizes: [] as string[],
    brands: [] as string[],
    priceRange: [0, 500] as [number, number],
    sortBy: 'name'
  });
  const [showFilters, setShowFilters] = useState(false);

  const categoryProducts = products.filter(p => p.category === category);

  const filteredProducts = useMemo(() => {
    let filtered = categoryProducts.filter(product => {
      const matchesColor = filters.colors.length === 0 || 
        (product.colors && product.colors.some(color => filters.colors.includes(color)));
      const matchesSize = filters.sizes.length === 0 || 
        (product.sizes && product.sizes.some(size => filters.sizes.includes(size)));
      const matchesBrand = filters.brands.length === 0 || 
        (product.brand && filters.brands.includes(product.brand));
      const matchesPrice = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
      
      return matchesColor && matchesSize && matchesBrand && matchesPrice;
    });

    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'rating': return b.rating - a.rating;
        default: return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [categoryProducts, filters]);

  const allColors = [...new Set(categoryProducts.flatMap(p => p.colors || []))];
  const allSizes = [...new Set(categoryProducts.flatMap(p => p.sizes || []))];
  const allBrands = [...new Set(categoryProducts.map(p => p.brand).filter(Boolean))];

  const handleFilterChange = (type: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type as keyof typeof prev].includes(value)
        ? (prev[type as keyof typeof prev] as string[]).filter(item => item !== value)
        : [...(prev[type as keyof typeof prev] as string[]), value]
    }));
  };

  const clearFilters = () => {
    setFilters({
      colors: [],
      sizes: [],
      brands: [],
      priceRange: [0, 500],
      sortBy: 'name'
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        cartItemsCount={cartItemsCount}
        onCartClick={onCartClick}
        onSearch={onSearch}
        onLoginClick={onLoginClick}
        onHomeClick={onHomeClick}
        onShopClick={onShopClick}
        onCheckoutClick={onCheckoutClick}
      />
      
      <StickyNav
        cartItemsCount={cartItemsCount}
        onCartClick={onCartClick}
        onHomeClick={onHomeClick}
        onShopClick={onShopClick}
        onCheckoutClick={onCheckoutClick}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{category}</h1>
            <p className="text-gray-600 mt-2">{filteredProducts.length} products found</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </button>
            
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`w-64 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white p-6 rounded-lg border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  Clear All
                </button>
              </div>

              {/* Colors */}
              {allColors.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Colors</h4>
                  <div className="space-y-2">
                    {allColors.map(color => (
                      <label key={color} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.colors.includes(color)}
                          onChange={() => handleFilterChange('colors', color)}
                          className="mr-2"
                        />
                        <span className="text-sm text-gray-700">{color}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {allSizes.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Sizes</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {allSizes.map(size => (
                      <button
                        key={size}
                        onClick={() => handleFilterChange('sizes', size)}
                        className={`px-3 py-2 text-sm border rounded ${
                          filters.sizes.includes(size)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-600'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Brands */}
              {allBrands.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Brands</h4>
                  <div className="space-y-2">
                    {allBrands.map(brand => (
                      <label key={brand} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.brands.includes(brand)}
                          onChange={() => handleFilterChange('brands', brand)}
                          className="mr-2"
                        />
                        <span className="text-sm text-gray-700">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Range */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      priceRange: [0, parseInt(e.target.value)]
                    }))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>$0</span>
                    <span>${filters.priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};