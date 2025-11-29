import React from 'react'
import {Link} from 'react-router-dom'
const Home = () => {
  return (
    <div>
      <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Your One-Stop Online Store</h1>
        <p className="text-lg mb-6">
          Discover amazing products with unbeatable prices!
        </p>
        <button className="bg-white text-blue-600 px-6 py-3 font-semibold rounded-lg shadow">
          <Link to="/products">Shop Now</Link>
          {/* Shop Now */}
        </button>
      </section>

      {/* Categories */}
      <section className="py-12 px-6">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {["Electronics", "Fashion", "Home Decor", "Mobiles", "Accessories", "Footwear"].map(
            (cat, i) => (
              <div
                key={i}
                className="bg-gray-100 p-6 rounded-xl hover:shadow-lg cursor-pointer text-center font-semibold"
              >
                {cat}
              </div>
            )
          )}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 px-6 bg-gray-50">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-white rounded-xl p-4 shadow hover:shadow-lg transition"
            >
              <img
                src={`https://via.placeholder.com/300x200?text=Product+${item}`}
                alt="product"
                className="rounded-lg mb-4 w-full"
              />
              <h3 className="font-semibold text-lg">Product {item}</h3>
              <p className="text-gray-600 mb-2">Amazing product description</p>
              <p className="font-bold text-blue-600 text-xl">₹999</p>
              <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-blue-600 text-white text-center mt-10">
        <h2 className="text-3xl font-bold mb-4">Get the Best Deals Everyday</h2>
        <p className="mb-6">Stay updated with our latest discounts and offers.</p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold">
          Explore Offers
        </button>
      </section>
    </div>
    </div>
  )
}

export default Home
