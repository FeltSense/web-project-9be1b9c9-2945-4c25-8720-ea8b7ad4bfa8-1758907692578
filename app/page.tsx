'use client'

import { useState } from 'react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">💪</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">fitpro</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-600 hover:text-gray-900 font-medium">Home</a>
              <a href="#services" className="text-gray-600 hover:text-gray-900 font-medium">Programs</a>
              <a href="#about" className="text-gray-600 hover:text-gray-900 font-medium">About</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 font-medium">Contact</a>
            </nav>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-600 via-red-600 to-pink-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Transform Your Body at fitpro
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-4xl mx-auto leading-relaxed">
            Professional fitness training, state-of-the-art equipment, and personalized workout plans to achieve your health goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView()}
            >
              Start Free Trial
            </button>
            <button 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-200"
              onClick={() => document.getElementById('services')?.scrollIntoView()}
            >
              View Classes
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Fitness Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive fitness solutions for every fitness level and goal
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
              <div key={0} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-100">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-white text-xl">🏋️</span>
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Personal Training</h3>
                <p className="text-gray-600 leading-relaxed">One-on-one coaching with certified trainers to maximize your results and reach your goals.</p>
              </div>
            
              <div key={1} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-100">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-white text-xl">🤸</span>
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Group Classes</h3>
                <p className="text-gray-600 leading-relaxed">Dynamic group fitness classes including yoga, pilates, HIIT, and strength training.</p>
              </div>
            
              <div key={2} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-200 border border-gray-100">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-white text-xl">📱</span>
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Nutrition Coaching</h3>
                <p className="text-gray-600 leading-relaxed">Personalized meal plans and nutrition guidance to complement your fitness routine.</p>
              </div>
            
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Start Your Fitness Journey
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Join our community and transform your health with expert guidance
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📧</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Email Us</h3>
              <a href="mailto:info@fitpro.com" className="text-orange-600 hover:underline">
                info@fitpro.com
              </a>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📞</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Call Us</h3>
              <a href="tel:+15551234567" className="text-orange-600 hover:underline">
                +1 (555) 123-4567
              </a>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📍</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-600">
                123 Business St<br />
                Suite 100<br />
                City, State 12345
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}