import { useState } from 'react';
import { ChevronRight, Info, Minus, Plus } from 'lucide-react';
import { Header } from '../components/Header';
import { StickyNav } from '../components/StickyNav';
import type { CartItem } from '../types';

interface CheckoutPageProps {
  cartItemsCount?: number;
  onCartClick?: () => void;
  onSearch?: (query: string) => void;
  onLoginClick?: () => void;
  cartItems?: CartItem[];
  onUpdateQuantity?: (productId: number, quantity: number) => void;
  totalPrice?: number;
  onHomeClick?: () => void;
  onShopClick?: () => void;
  onCheckoutClick?: () => void;
}

export const CheckoutPage = ({ 
  cartItemsCount = 0, 
  onCartClick = () => {}, 
  onSearch = () => {}, 
  onLoginClick = () => {},
  cartItems = [],
  onUpdateQuantity = () => {},
  totalPrice = 0,
  onHomeClick = () => {},
  onShopClick = () => {},
  onCheckoutClick = () => {}
}: CheckoutPageProps) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    country: 'United States (US)',
    streetAddress: '',
    houseNumber: '',
    apartment: '',
    city: '',
    state: 'California',
    zipCode: '',
    phone: '',
    email: ''
  });

  const [quantity, setQuantity] = useState(1);
  const [shipToDifferent, setShipToDifferent] = useState(false);
  const [orderNotes, setOrderNotes] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const shipping = 5.00;
  const subtotal = totalPrice;
  const total = subtotal + shipping;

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
      
      <div className="bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-600">Shopping Cart</span>
              <ChevronRight className="h-4 w-4 text-gray-400" />
              <span className="text-blue-600 font-medium">Checkout</span>
              <ChevronRight className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">Order Complete</span>
            </div>
          </div>
        </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Login Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-6 flex items-center">
          <Info className="h-5 w-5 text-blue-600 mr-2" />
          <span className="text-blue-800">Returning customer? <a href="#" className="text-blue-600 underline">Click here to login</a></span>
        </div>

        {/* Coupon Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-8 flex items-center">
          <Info className="h-5 w-5 text-blue-600 mr-2" />
          <span className="text-blue-800">Have a coupon? <a href="#" className="text-blue-600 underline">Click here to enter your code</a></span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Billing Details */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold mb-6">Billing details</h2>
            
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company name (optional)
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Country / Region *
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>United States (US)</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Street address *
                </label>
                <input
                  type="text"
                  name="streetAddress"
                  placeholder="House number and street name"
                  value={formData.streetAddress}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
                  required
                />
                <input
                  type="text"
                  name="apartment"
                  placeholder="Apartment, suite, unit, etc. (optional)"
                  value={formData.apartment}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Town / City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  State *
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>California</option>
                  <option>New York</option>
                  <option>Texas</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ZIP Code *
                </label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="pt-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={shipToDifferent}
                    onChange={(e) => setShipToDifferent(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-sm font-medium text-gray-700">Ship to a different address?</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Order notes (optional)
                </label>
                <textarea
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Notes about your order, e.g. special notes for delivery."
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 h-20"
                />
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-lg font-semibold mb-4">Your order</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm font-medium border-b pb-2">
                  <span>PRODUCT</span>
                  <span>SUBTOTAL</span>
                </div>

                {cartItems.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">Your cart is empty</p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="text-sm text-gray-800">{item.name}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="w-6 h-6 flex items-center justify-center border rounded"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center border rounded"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <span className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))
                )}

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span className="text-blue-600">Flat rate: ${shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total</span>
                    <span className="text-blue-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded p-3 mt-4">
                  <p className="text-sm text-orange-800">
                    Sorry, it seems that there are no available payment methods. Please contact us if you require assistance or wish to make alternate arrangements.
                  </p>
                </div>

                <div className="text-xs text-gray-600 mt-4">
                  Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.
                </div>

                <button className="w-full bg-orange-500 text-white py-3 rounded font-medium hover:bg-orange-600 transition-colors mt-4">
                  PLACE ORDER
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};