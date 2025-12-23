'use client'

import dynamic from 'next/dynamic'
import Head from 'next/head'
import Script from 'next/script'

const MapPreview = dynamic(() => import('@/components/MapPreview'), { ssr: false })

export default function Home() {
  return (
    <>
      <Head>
        <title>Iten Experiences - Discover Kenya's Running Capital</title>
        <meta name="description" content="Experience Iten, Kenya's running capital. Discover world-class training, breathtaking Rift Valley views, premium dining, and authentic Kalenjin culture." />
      </Head>
      <Script src="/assets/js/funnel.js" strategy="afterInteractive" />

      {/* HERO SECTION */}
      <section className="relative min-h-screen bg-gradient-to-br from-orange-600 via-red-700 to-pink-800 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
            Welcome to Iten
          </h1>
          <h2 className="text-2xl md:text-4xl font-light mb-8 text-orange-100">
            Kenya's Running Capital
          </h2>
          <p className="text-lg md:text-xl mb-10 text-orange-50 max-w-3xl mx-auto leading-relaxed">
            Where champions are born and the Rift Valley meets world-class hospitality. Discover premium restaurants, breathtaking viewpoints, elite training facilities, and authentic experiences that define Iten.
          </p>
          <a
            href="#categories"
            className="inline-block bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 px-10 rounded-full text-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50 border-2 border-orange-400/30"
          >
            🌟 Start Your Adventure
          </a>
        </div>

        {/* Floating background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl animate-float-1"></div>
          <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-red-500/20 rounded-full blur-3xl animate-float-2"></div>
          <div className="absolute top-1/2 right-1/6 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl animate-float-1" style={{ animationDelay: '5s' }}></div>
        </div>
      </section>

      {/* DISCOVER ITEN EXPERIENCES */}
      <section id="categories" className="py-20 px-4 bg-gradient-to-b from-white to-orange-50 animate-fade-in-up">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Discover Iten Experiences
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Premium Restaurants', icon: '🍽️', slug: 'RESTAURANT', desc: 'World-class dining with Rift Valley views', color: 'from-orange-500 to-red-600' },
              { name: 'Epic Hikes', icon: '🏔️', slug: 'HIKE', desc: 'Conquer the escarpment trails', color: 'from-green-500 to-emerald-600' },
              { name: 'Elite Transport', icon: '🚗', slug: 'TRANSPORT', desc: 'Safe, reliable rides anywhere', color: 'from-blue-500 to-indigo-600' },
              { name: 'Unique Experiences', icon: '🎭', slug: 'EXPERIENCE', desc: 'Authentic Kalenjin culture & activities', color: 'from-purple-500 to-pink-600' },
              { name: 'Luxury Hotels', icon: '🏨', slug: 'HOTEL', desc: 'Recovery retreats for champions', color: 'from-teal-500 to-cyan-600' },
              { name: 'Sports Facilities', icon: '⚽', slug: 'SPORTS', desc: 'Train like the world\'s best', color: 'from-yellow-500 to-orange-600' },
            ].map((category, index) => (
              <a
                key={category.name}
                href={`/map?category=${category.slug}`}
                className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center block transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-white/50 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`inline-block p-4 rounded-full bg-gradient-to-r ${category.color} text-white text-5xl mb-6 shadow-lg`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{category.name}</h3>
                <p className="text-gray-600 leading-relaxed">{category.desc}</p>
                <div className="mt-4 text-orange-600 font-semibold">Explore →</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Map Preview */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Explore on Map</h2>
          <div className="h-96 rounded-lg overflow-hidden shadow-lg">
            <MapPreview />
          </div>
        </div>
      </section>

      {/* Today's Top 5 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Today's Top 5</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div key={1} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-200"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">HATC</h3>
                <p className="text-gray-600 mb-4">High Altitude Training Centre - World-class training facilities in Iten, Kenya.</p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-semibold">KSh 2500-5000
                    </span>
                  <a href="/bridge-hatc" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 inline-block">
                    View Details
                  </a>
                </div>
              </div>
            </div>
            <div key={2} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-orange-200 to-red-200"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Kerio View</h3>
                <p className="text-gray-600 mb-4">Experience breathtaking Rift Valley escarpment views at this premium restaurant, bar, and athlete retreat.</p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-semibold">KES 12,000+</span>
                  <a href="/kerio-view" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 inline-block">
                    View Details
                  </a>
                </div>
              </div>
            </div>
            <div key={3} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-emerald-200 to-teal-200"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Iten View Point</h3>
                <p className="text-gray-600 mb-4">Stand at the edge of the Great Rift Valley. Experience a 1,000m drop into Kerio Valley with breathtaking panoramic views.</p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-semibold">Free</span>
                  <a href="/iten-view-point" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 inline-block">
                    View Details
                  </a>
                </div>
              </div>
            </div>
            {[4, 5].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-48 bg-gray-200"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Experience {i}</h3>
                  <p className="text-gray-600 mb-4">Description of the experience...</p>
                  <div className="flex justify-between items-center">
                    <span className="text-green-600 font-semibold">KSh 2500-50</span>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ITEN CALLS TO YOU */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-900 via-red-900 to-pink-900 text-white animate-fade-in-scale">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Why Iten Calls to You
          </h2>
          <p className="text-xl mb-12 text-orange-100 max-w-3xl mx-auto">
            More than a destination, Iten is a state of mind. Where every sunrise brings possibility, every trail tells a story, and every meal celebrates the extraordinary.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-4xl mb-4">🏃‍♂️</div>
              <h3 className="text-xl font-bold mb-2">Champion's Home</h3>
              <p className="text-orange-100">Where Olympic dreams are forged in the thin mountain air</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-4xl mb-4">🏔️</div>
              <h3 className="text-xl font-bold mb-2">Rift Valley Magic</h3>
              <p className="text-orange-100">Breathtaking views that redefine your sense of wonder</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-4xl mb-4">🍽️</div>
              <h3 className="text-xl font-bold mb-2">Culinary Excellence</h3>
              <p className="text-orange-100">Farm-to-table dining with views that inspire</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-bold mb-2">Kalenjin Warmth</h3>
              <p className="text-orange-100">Authentic hospitality that feels like family</p>
            </div>
          </div>

          <div className="mt-16">
            <a
              href="/map"
              className="inline-block bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 px-10 rounded-full text-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50 border-2 border-orange-400/30"
            >
              🗺️ Explore All Experiences
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
