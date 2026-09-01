import React from 'react';
import Image from 'next/image';

export default function HomeComponent() {
  return (
    <div className="bg-[#FAF8F5] min-h-screen text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <span className="text-xs tracking-widest font-bold uppercase text-[#C45A00]">
            M'HOB KHMER
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2 mb-4">
            The Taste of <span className="text-[#C45A00]">Cambodia</span>
          </h1>
          <p className="text-gray-600 text-sm leading-relaxed mb-8 max-w-md">
            We celebrate the rich flavours, traditions, and hospitality of Cambodian
            cuisine. Every dish tells a story of our culture, our people, and our love
            for Khmer food.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#menu"
              className="bg-[#C45A00] text-white text-xs font-semibold px-6 py-3 rounded-full hover:bg-[#a34a00] transition"
            >
              Explore Our Menu
            </a>
            <a
              href="#story"
              className="border border-gray-300 text-gray-700 text-xs font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition"
            >
              Our Story
            </a>
          </div>
        </div>

        {/* Right Image Container */}
        <div className="relative flex justify-center">
          <div className="relative w-full max-w-md h-72 md:h-80 bg-gray-200 rounded-2xl overflow-hidden shadow-sm">
            {/* Replace with your image path */}
            <Image
              src="/khmer-food.jpg"
              alt="Traditional Khmer food"
              fill
              className="object-cover"
            />
          </div>

          {/* Floating Badge */}
          <div className="absolute -bottom-4 left-6 bg-white shadow-md rounded-xl p-3 border border-gray-100 text-center">
            <p className="text-sm font-bold text-[#C45A00]">100%</p>
            <p className="text-[10px] text-gray-500">Khmer Tradition</p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="bg-white py-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="text-xs tracking-widest font-bold uppercase text-[#C45A00]">
            OUR STORY
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-4">
            Sharing the Soul of Khmer Cuisine
          </h2>
          <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
            M'Hob Khmer was created with a simple passion: to share the authentic flavours of Cambodia
            with everyone. From traditional recipes to carefully selected ingredients, we want every meal to
            feel like a journey through Khmer culture.
          </p>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <span className="text-xs tracking-widest font-bold uppercase text-[#C45A00]">
          WHAT WE BELIEVE
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-10">
          Our Values
        </h2>

        {/* Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-left flex flex-col items-start">
            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600 mb-4 text-sm">
              🌾
            </div>
            <h3 className="font-bold text-sm text-gray-900 mb-2">Fresh Ingredients</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              We believe great food starts with fresh and carefully selected ingredients.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-left flex flex-col items-start">
            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600 mb-4 text-sm">
              🍲
            </div>
            <h3 className="font-bold text-sm text-gray-900 mb-2">Traditional Recipes</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              We respect traditional Khmer recipes while presenting them in a welcoming modern way.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-left flex flex-col items-start">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center text-red-500 mb-4 text-sm">
              ❤️
            </div>
            <h3 className="font-bold text-sm text-gray-900 mb-2">Made With Passion</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Every dish is prepared with care, passion, and respect for Cambodian food culture.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}