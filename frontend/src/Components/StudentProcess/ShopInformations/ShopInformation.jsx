import React from 'react';
import { FiShoppingCart, FiUser } from 'react-icons/fi';

const ShopInformation = () => {
  const products = [
    {
      id: 1,
      name: 'Elite Pro Grade 1 Willow',
      rating: 4.8,
      description: 'Selected Grade 1 English Willow, handcrafted for maximum ping.',
      price: 499.0,
      image: '/bat.jpg',
      bestseller: true,
    },
    {
      id: 2,
      name: 'Academy Special Match Ball',
      rating: 4.8,
      description: 'Box of 6, Hand-stitched four-piece alum-tanned leather.',
      price: 120.0,
      image: '/ball.jpg',
    },
    {
      id: 3,
      name: 'Pro-Lite Batting Pads',
      rating: 4.8,
      description: 'High-density foam with reinforced cane rods for elite protection.',
      price: 185.0,
      image: '/pads.jpg',
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-900">Kings11SportsAcademy</h1>
        <div className="flex items-center space-x-4">
          <button className="text-gray-600 hover:text-blue-600 transition-colors">
            <FiShoppingCart size={24} />
          </button>
          <button className="text-gray-600 hover:text-blue-600 transition-colors">
            <FiUser size={24} />
          </button>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Kings 11 Sports Academy</h2>
          <p className="text-sm text-gray-500 mb-8">Excellence in Performance</p>
          <nav>
            <ul>
              <li className="mb-4">
                <a href="#" className="flex items-center text-gray-700 hover:text-blue-600 transition-colors">
                  <span className="mr-3">🎓</span>
                  Student Activities
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="flex items-center text-gray-700 hover:text-blue-600 transition-colors">
                  <span className="mr-3">🏆</span>
                  Match Information
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="flex items-center text-gray-700 hover:text-blue-600 transition-colors">
                  <span className="mr-3">🖼️</span>
                  Media Upload
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="flex items-center text-blue-600 font-bold bg-blue-100 p-2 rounded-lg">
                  <span className="mr-3">🛒</span>
                  Shop Info
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center text-gray-700 hover:text-blue-600 transition-colors">
                  <span className="mr-3">⚙️</span>
                  Settings
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <main className="flex-1 p-8">
          <div className="bg-blue-900 text-white p-12 rounded-lg mb-8 relative overflow-hidden transform hover:scale-105 transition-transform duration-500">
            <div className="max-w-md">
              <p className="font-semibold text-yellow-400 mb-2">NEW ARRIVAL</p>
              <h2 className="text-5xl font-bold mb-4">Precision Grade 1 Willow</h2>
              <p className="mb-6">
                Engineered for the elite. Perfectly balanced for explosive power and effortless stroke play.
              </p>
              <button className="bg-yellow-400 text-blue-900 font-bold py-3 px-6 rounded-lg hover:bg-yellow-300 transition-colors transform hover:translate-y-1">
                Shop Collection
              </button>
            </div>
            <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-blue-800 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm flex justify-between items-center transform hover:shadow-xl transition-shadow">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Pro Academy</h3>
                <p className="text-gray-600">Membership access benefits</p>
              </div>
              <span className="text-3xl text-yellow-500">🏆</span>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm flex justify-between items-center transform hover:shadow-xl transition-shadow">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Summer Sale</h3>
                <p className="text-gray-600">Up to 30% off training gear</p>
              </div>
              <span className="text-3xl text-red-500">🔥</span>
            </div>
          </div>

          <div className="flex justify-between items-center mb-6">
            <div className="flex space-x-4">
              <button className="bg-white px-4 py-2 rounded-full shadow-sm text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors">Price Range</button>
              <button className="bg-white px-4 py-2 rounded-full shadow-sm text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors">Willow Type</button>
              <button className="bg-white px-4 py-2 rounded-full shadow-sm text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors">Weight</button>
            </div>
            <div>
              <select className="border border-gray-300 rounded-full px-4 py-2 text-sm">
                <option>Sort by: Popularity</option>
                <option>Sort by: Price - Low to High</option>
                <option>Sort by: Price - High to Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group">
                {product.bestseller && (
                  <div className="absolute top-2 left-2 bg-yellow-400 text-blue-900 text-xs font-bold px-2 py-1 rounded">
                    BESTSELLER
                  </div>
                )}
                <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{product.name} ★ {product.rating}</h3>
                  <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <p className="text-2xl font-bold text-blue-900">${product.price.toFixed(2)}</p>
                    <button className="bg-blue-800 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform hover:bg-blue-700">
                      <FiShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ShopInformation;
