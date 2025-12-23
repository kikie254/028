'use client'

import Head from 'next/head'
import Script from 'next/script'
import { useState, useEffect } from 'react'

export default function KerioView() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = [
    { image: '/assets/images/kerio1.jpg', title: 'Breathtaking Valley Views', description: 'Panoramic Rift Valley escarpment with stunning sunsets' },
    { image: '/assets/images/kerio2.jpg', title: 'Luxury Accommodations', description: 'Intimate rooms with floor-to-ceiling valley views' },
    { image: '/assets/images/kerio3.jpg', title: 'Fine Dining Experience', description: 'Exceptional cuisine overlooking the escarpment' },
    { image: '/assets/images/kerio4.jpg', title: 'Athlete Recovery Hub', description: 'Professional facilities for champions in training' },
    { image: '/assets/images/kerio5.jpg', title: 'Serene Landscapes', description: 'Tranquil surroundings perfect for relaxation' },
    { image: '/assets/images/kerio6.jpg', title: 'Natural Beauty', description: 'Immerse yourself in the untouched wilderness' },
    { image: '/assets/images/kerio7.jpg', title: 'Magical Sunsets', description: 'Witness the valley transform in golden hues' }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <Head>
        <title>Kerio View - Rift Valley Escarpment Experience | Iten</title>
        <meta name="description" content="Experience breathtaking Rift Valley views at Kerio View. Restaurant, bar, hotel, and athlete hub with panoramic sunsets, fireplace ambiance, and world-class facilities." />
      </Head>
      <Script src="/assets/js/funnel.js" strategy="afterInteractive" />

      {/* HERO SECTION */}
      <section className="relative min-h-screen bg-gradient-to-br from-orange-600 via-red-700 to-purple-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/assets/images/kerio1.jpg)' }}></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
            Kerio View
          </h1>
          <h2 className="text-2xl md:text-4xl font-light mb-8 text-orange-100">
            Where Rift Valley Meets Extraordinary Hospitality
          </h2>
          <p className="text-lg md:text-xl mb-10 text-orange-50 max-w-2xl mx-auto leading-relaxed">
            Perched on the breathtaking Kerio Valley escarpment, experience panoramic views that will take your breath away. More than just a view - it's a sanctuary for the soul.
          </p>
          <a
            href="https://kerio-view.com/book"
            target="_blank"
            rel="noopener noreferrer"
            data-tracking="kerio_view_hero_click"
            className="inline-block bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 px-10 rounded-full text-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50 border-2 border-orange-400/30 animate-pulse-glow"
          >
            Experience Kerio View
          </a>
        </div>

        {/* Floating background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl animate-float-1"></div>
          <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-red-500/20 rounded-full blur-2xl animate-float-2"></div>
        </div>
      </section>

      {/* WHY KERIO VIEW SECTION */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-orange-50 animate-fade-in-up">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Why Kerio View?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-orange-100">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Fine Dining</h3>
              <p className="text-gray-600 leading-relaxed">
                Culinary excellence with panoramic views. Fresh, local ingredients prepared by skilled chefs in an atmosphere that inspires.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-orange-100">
              <div className="text-6xl mb-4">🍷</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Premium Bar</h3>
              <p className="text-gray-600 leading-relaxed">
                Signature cocktails and fine wines served against the backdrop of the Rift Valley. The perfect place to unwind.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-orange-100">
              <div className="text-6xl mb-4">🏨</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Boutique Hotel</h3>
              <p className="text-gray-600 leading-relaxed">
                Intimate accommodations with floor-to-ceiling windows framing the valley. Comfort meets spectacular scenery.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-orange-100">
              <div className="text-6xl mb-4">🏃‍♂️</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Athlete Hub</h3>
              <p className="text-gray-600 leading-relaxed">
                Recovery, nutrition, and inspiration for athletes. Where champions come to recharge and dream big.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              <span className="font-semibold text-orange-600">The escarpment views are legendary.</span> Watch the sun paint the valley in gold during sunset, gather around our fireplace on cooler evenings, and let the atmosphere transport you to a place of pure serenity.
            </p>
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY SLIDESHOW */}
      <section className="py-20 px-4 bg-gradient-to-r from-gray-900 via-orange-900 to-red-900 text-white animate-fade-in-scale">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
            Experience the Views
          </h2>

          {/* Photo Slideshow Container */}
          <div className="relative w-full max-w-4xl mx-auto h-96 overflow-hidden rounded-2xl shadow-2xl bg-black">
            {/* Current Slide Image */}
            <div className="relative w-full h-full">
              <img
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
              {/* Slide Content */}
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h3 className="text-3xl md:text-4xl font-bold mb-2 text-orange-300">
                  {slides[currentSlide].title}
                </h3>
                <p className="text-lg text-orange-100 max-w-lg">
                  {slides[currentSlide].description}
                </p>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 border border-orange-500/30"
              aria-label="Previous slide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 border border-orange-500/30"
              aria-label="Next slide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-orange-500 scale-125'
                      : 'bg-white/50 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Interactive Photo Grid */}
          <div className="grid md:grid-cols-4 gap-6 mt-12">
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-orange-500 to-red-600 h-32 rounded-lg flex items-center justify-center text-4xl transform group-hover:scale-110 transition-all duration-300 animate-bounce-in">
                🏞️
              </div>
              <p className="text-center mt-2 text-orange-200 group-hover:text-white transition-colors">Views</p>
            </div>
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 h-32 rounded-lg flex items-center justify-center text-4xl transform group-hover:scale-110 transition-all duration-300 animate-bounce-in" style={{ animationDelay: '0.2s' }}>
                🏨
              </div>
              <p className="text-center mt-2 text-purple-200 group-hover:text-white transition-colors">Rooms</p>
            </div>
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-green-500 to-blue-600 h-32 rounded-lg flex items-center justify-center text-4xl transform group-hover:scale-110 transition-all duration-300 animate-bounce-in" style={{ animationDelay: '0.4s' }}>
                🍽️
              </div>
              <p className="text-center mt-2 text-green-200 group-hover:text-white transition-colors">Dining</p>
            </div>
            <div className="group cursor-pointer">
              <div className="bg-gradient-to-br from-yellow-500 to-orange-600 h-32 rounded-lg flex items-center justify-center text-4xl transform group-hover:scale-110 transition-all duration-300 animate-bounce-in" style={{ animationDelay: '0.6s' }}>
                🏃‍♂️
              </div>
              <p className="text-center mt-2 text-yellow-200 group-hover:text-white transition-colors">Fitness</p>
            </div>
          </div>
        </div>
      </section>

      {/* ACCOMMODATION SECTION */}
      <section className="py-20 px-4 bg-gradient-to-r from-red-900 via-orange-900 to-yellow-900 text-white animate-fade-in-left">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Serene Accommodation
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-orange-300">Escape & Recover</h3>
              <p className="text-lg mb-8 text-orange-100 leading-relaxed">
                Our cottages and rooms are designed for those seeking respite from the demands of high-performance training and busy lives. Each space offers tranquility, comfort, and views that heal the soul.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center p-4 bg-black/20 rounded-lg">
                  <span className="text-lg">Standard Cottage</span>
                  <span className="text-xl font-bold text-yellow-300">KES 12,000 / €85</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-black/20 rounded-lg">
                  <span className="text-lg">Deluxe Room</span>
                  <span className="text-xl font-bold text-yellow-300">KES 18,000 / €125</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-black/20 rounded-lg">
                  <span className="text-lg">Premium Suite</span>
                  <span className="text-xl font-bold text-yellow-300">KES 25,000 / €175</span>
                </div>
              </div>

              <p className="text-sm text-orange-200 italic">
                *Prices are indicative and may vary. Contact us for current rates and availability.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-orange-300/20">
              <h4 className="text-2xl font-bold mb-6 text-yellow-300">Recovery Amenities</h4>
              <ul className="space-y-3 text-orange-100">
                <li className="flex items-center">
                  <span className="text-green-400 mr-3">✓</span>
                  Quiet environment for optimal rest
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 mr-3">✓</span>
                  Nutritional meal planning
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 mr-3">✓</span>
                  Access to physiotherapy services
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 mr-3">✓</span>
                  Meditation and wellness spaces
                </li>
                <li className="flex items-center">
                  <span className="text-green-400 mr-3">✓</span>
                  Personalized recovery programs
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ATHLETES & FITNESS SECTION */}
      <section className="py-20 px-4 bg-gradient-to-b from-blue-50 to-white animate-fade-in-scale">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Athletes & Fitness Hub
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-6xl mb-4">🏋️‍♀️</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Modern Gym</h3>
              <p className="text-gray-600 leading-relaxed">
                State-of-the-art equipment for strength training, cardio, and recovery. Professional guidance available.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="text-6xl mb-4">💆‍♂️</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Physio & Massage</h3>
              <p className="text-gray-600 leading-relaxed">
                Professional physiotherapy and massage therapy to aid recovery and prevent injuries.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 hover:scale-105 md:col-span-2 lg:col-span-1">
              <div className="text-6xl mb-4">🏃‍♂️</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Kamariny Proximity</h3>
              <p className="text-gray-600 leading-relaxed">
                Just minutes from Kamariny Stadium - perfect for athletes combining training with recovery.
              </p>
            </div>
          </div>

          <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h3 className="text-3xl font-bold mb-6">Why Athletes Choose Kerio View</h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <h4 className="text-xl font-semibold mb-3 text-blue-200">Elevation Training</h4>
                <p className="text-blue-100">High-altitude environment enhances performance and recovery.</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-3 text-blue-200">Recovery Focus</h4>
                <p className="text-blue-100">Dedicated spaces for mental and physical recuperation.</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-3 text-blue-200">Inspiration</h4>
                <p className="text-blue-100">Breathtaking views that motivate and rejuvenate the spirit.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCES & ACTIVITIES */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-900 via-blue-900 to-purple-900 text-white animate-fade-in-up">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Unforgettable Experiences
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="text-5xl mb-4">🍽️</div>
              <h3 className="text-2xl font-bold mb-4 text-green-300">Dining with Views</h3>
              <p className="text-blue-100 leading-relaxed">
                Every meal becomes an experience. Watch the valley transform with the changing light while savoring exceptional cuisine.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="text-5xl mb-4">🪂</div>
              <h3 className="text-2xl font-bold mb-4 text-green-300">Paragliding</h3>
              <p className="text-blue-100 leading-relaxed">
                Soar above the escarpment with certified instructors. The ultimate adrenaline rush with valley views.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="text-5xl mb-4">🥾</div>
              <h3 className="text-2xl font-bold mb-4 text-green-300">Hiking Trails</h3>
              <p className="text-blue-100 leading-relaxed">
                Explore the escarpment on guided hikes. Discover hidden viewpoints and local flora and fauna.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="text-5xl mb-4">🐦</div>
              <h3 className="text-2xl font-bold mb-4 text-green-300">Bird Watching</h3>
              <p className="text-blue-100 leading-relaxed">
                Prime location for ornithologists. Spot eagles, sunbirds, and migratory species against dramatic backdrops.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 md:col-span-2">
              <div className="text-5xl mb-4">👨‍👩‍👧‍👦</div>
              <h3 className="text-2xl font-bold mb-4 text-green-300">Family Adventures</h3>
              <p className="text-blue-100 leading-relaxed">
                Perfect for families seeking meaningful experiences. Children welcome with age-appropriate activities, storytime by the fireplace, and family dining options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION ADVANTAGE */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50 animate-fade-in-left">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Prime Location Advantage
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-gray-800">Strategic Position</h3>
              <ul className="space-y-4 text-lg text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span><strong>Near Iten Town:</strong> Easy access to local amenities, markets, and services</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span><strong>Training Routes:</strong> Direct access to world-famous running paths and cycling routes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span><strong>Airport Proximity:</strong> Convenient transfers from Eldoret International Airport (1.5 hours)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span><strong>Stadium Access:</strong> Minutes from Kamariny Stadium for competitions and training</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-green-600 rounded-xl p-8 text-white">
              <h4 className="text-2xl font-bold mb-6">Nearby Attractions</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Kamariny Stadium</span>
                  <span className="font-semibold">5 min drive</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Iten Market</span>
                  <span className="font-semibold">10 min drive</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Cherangany Hills</span>
                  <span className="font-semibold">20 min drive</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Eldoret Town</span>
                  <span className="font-semibold">1 hour drive</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL FUNNEL CTA SECTION */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 text-white animate-fade-in-up">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to Experience Kerio View?
          </h2>
          <p className="text-xl mb-12 text-blue-100 max-w-2xl mx-auto">
            Don't let this opportunity pass you by. Book your unforgettable experience at Kerio View today.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a
              href="https://kerio-view.com/book"
              target="_blank"
              rel="noopener noreferrer"
              data-tracking="kerio_view_book_click"
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50"
            >
              📅 Book Now
            </a>

            <a
              href="tel:+254700000000"
              data-tracking="kerio_view_call_click"
              className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-green-500/50"
            >
              📞 Call +254 700 000 000
            </a>

            <a
              href="https://kerio-view.com/gallery"
              target="_blank"
              rel="noopener noreferrer"
              data-tracking="kerio_view_gallery_click"
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-purple-500/50"
            >
              📸 View Photos
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
            <p className="text-lg text-blue-100 mb-4">
              <strong>Questions?</strong> Our team is here to help you plan the perfect experience.
            </p>
            <p className="text-blue-200">
              Email: info@kerio-view.com | WhatsApp: +254 700 000 000
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
