'use client'

import Head from 'next/head'
import Script from 'next/script'

export default function ItenViewPoint() {

  return (
    <>
      <Head>
        <title>Iten View Point - Rift Valley Edge | Stand at the Edge</title>
        <meta name="description" content="Stand at the edge of the Great Rift Valley. Experience a breathtaking 1,000m drop into Kerio Valley from Iten View Point - the ultimate perspective on Africa's great divide." />
      </Head>
      <Script src="/assets/js/funnel.js" strategy="afterInteractive" />

      {/* HERO SECTION */}
      <section className="relative min-h-screen bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
            The Edge of Everything
          </h1>
          <h2 className="text-2xl md:text-4xl font-light mb-8 text-blue-100">
            Stand Where the World Drops Away
          </h2>
          <p className="text-lg md:text-xl mb-10 text-blue-50 max-w-2xl mx-auto leading-relaxed">
            At Iten View Point, you stand at the literal edge of the Great Rift Valley. A thousand meters of empty air falls away beneath your feet, revealing the raw power and beauty of Africa's great geological wonder.
          </p>
          <a
            href="https://maps.google.com/?q=Iten+View+Point"
            target="_blank"
            rel="noopener noreferrer"
            data-business="iten-view-point"
            data-tracking="iten_view_point_hero_directions"
            className="inline-block bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold py-4 px-10 rounded-full text-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-sky-500/50 border-2 border-sky-400/30"
          >
            🗺️ Find Directions
          </a>
        </div>

        {/* Floating background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-sky-500/20 rounded-full blur-3xl animate-float-1"></div>
          <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-blue-500/20 rounded-full blur-3xl animate-float-2"></div>
          <div className="absolute top-1/2 right-1/6 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl animate-float-1" style={{ animationDelay: '5s' }}></div>
        </div>
      </section>

      {/* THE EXPERIENCE */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-sky-50 animate-fade-in-up">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            The Experience
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-gray-800">A Thousand Meters of Perspective</h3>
              <p className="text-lg mb-6 text-gray-700 leading-relaxed">
                The ground simply stops. Your eyes follow the sheer cliff face down, down, down into the Kerio Valley far below. The scale is incomprehensible - like standing on the edge of creation itself.
              </p>
              <p className="text-lg mb-6 text-gray-700 leading-relaxed">
                The air is different here. Thinner, cleaner, carrying the whispers of the valley floor a kilometer beneath your feet. The silence is profound, broken only by the occasional cry of a bird of prey riding the thermals.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                This isn't just a view - it's a complete shift in perspective. The world you know shrinks to insignificance against the vastness of the Rift Valley's timeless drama.
              </p>
            </div>

            <div className="bg-gradient-to-br from-sky-100 to-blue-100 rounded-2xl p-8 border border-sky-200">
              <h4 className="text-2xl font-bold mb-6 text-sky-800">What You'll Experience</h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="text-sky-500 mr-3 mt-1">🌅</span>
                  <div>
                    <h5 className="font-semibold text-gray-800">Sunrise & Sunset Magic</h5>
                    <p className="text-gray-600 text-sm">The valley transforms with the light, painting impossible colors across the landscape</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-sky-500 mr-3 mt-1">📸</span>
                  <div>
                    <h5 className="font-semibold text-gray-800">Photography Paradise</h5>
                    <p className="text-gray-600 text-sm">Every angle offers a different story, every light a new masterpiece</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-sky-500 mr-3 mt-1">🧘‍♀️</span>
                  <div>
                    <h5 className="font-semibold text-gray-800">Perfect Stillness</h5>
                    <p className="text-gray-600 text-sm">Away from the world, find the mental space that only true wilderness can provide</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-sky-500 mr-3 mt-1">🏃‍♂️</span>
                  <div>
                    <h5 className="font-semibold text-gray-800">Athlete's Reset</h5>
                    <p className="text-gray-600 text-sm">Recovery walks and mental preparation in one of Africa's most inspiring locations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU SEE FROM HERE */}
      <section className="py-20 px-4 bg-gradient-to-r from-indigo-900 via-blue-900 to-sky-900 text-white animate-fade-in-scale">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            What You See From Here
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center">
              <div className="text-6xl mb-4">🏔️</div>
              <h3 className="text-2xl font-bold mb-4 text-sky-300">Keiyo Escarpment</h3>
              <p className="text-blue-100 leading-relaxed">
                The dramatic cliff face that forms the western wall of the Rift Valley, stretching as far as your eyes can see.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center">
              <div className="text-6xl mb-4">🌄</div>
              <h3 className="text-2xl font-bold mb-4 text-sky-300">Tugen Hills</h3>
              <p className="text-blue-100 leading-relaxed">
                Ancient hills rolling in the distance, guardians of the valley floor with their timeless, weathered forms.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center">
              <div className="text-6xl mb-4">⛰️</div>
              <h3 className="text-2xl font-bold mb-4 text-sky-300">Mount Tiati</h3>
              <p className="text-blue-100 leading-relaxed">
                The sacred mountain of the Pokot people, standing sentinel over the valley with spiritual significance.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center md:col-span-2 lg:col-span-1">
              <div className="text-6xl mb-4">🌊</div>
              <h3 className="text-2xl font-bold mb-4 text-sky-300">Kerio River</h3>
              <p className="text-blue-100 leading-relaxed">
                A silver thread winding through the valley floor, the lifeblood that sustains this vast wilderness.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 text-center md:col-span-2 lg:col-span-2">
              <div className="text-6xl mb-4">💧</div>
              <h3 className="text-2xl font-bold mb-4 text-sky-300">Seasonal Lake Kamnarok</h3>
              <p className="text-blue-100 leading-relaxed">
                When conditions are right, a shimmering lake appears on the valley floor, a mirror reflecting the sky above.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY PEOPLE STOP HERE */}
      <section className="py-20 px-4 bg-gradient-to-b from-emerald-50 to-white animate-fade-in-left">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Why People Stop Here
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-emerald-500 rounded-full p-3 mr-4 mt-1">
                  <span className="text-white text-xl">🚗</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">Easy Roadside Access</h3>
                  <p className="text-gray-600 leading-relaxed">
                    No gates, no fees, no crowds. Just pull over on the Iten-Kabarnet road and step out into one of Africa's greatest natural wonders.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-emerald-500 rounded-full p-3 mr-4 mt-1">
                  <span className="text-white text-xl">🧠</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">Mental Reset</h3>
                  <p className="text-gray-600 leading-relaxed">
                    In our hyper-connected world, this view reminds you of your place in something much larger. A moment of true perspective.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-emerald-500 rounded-full p-3 mr-4 mt-1">
                  <span className="text-white text-xl">📸</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">Content Creation</h3>
                  <p className="text-gray-600 leading-relaxed">
                    The perfect backdrop for photographers, videographers, and storytellers. Every angle tells a different epic tale.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-emerald-500 rounded-full p-3 mr-4 mt-1">
                  <span className="text-white text-xl">🏃‍♂️</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">Recovery & Reflection</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Athletes come here to walk, to think, to prepare mentally for the challenges ahead. The view fuels determination.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-white max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold mb-4">No Crowds, No Gates, Just Perspective</h3>
              <p className="text-xl text-emerald-100">
                Unlike many tourist sites, Iten View Point remains accessible and authentic. No commercialization, no barriers - just you and the valley.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION & ACCESS */}
      <section className="py-20 px-4 bg-gradient-to-r from-slate-800 to-gray-900 text-white animate-fade-in-right">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Location & Access
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-slate-300">Finding Iten View Point</h3>
              <div className="space-y-4 text-slate-200">
                <div className="flex items-center">
                  <span className="text-emerald-400 mr-3">📍</span>
                  <span><strong>Road:</strong> Iten–Kabarnet road (C51)</span>
                </div>
                <div className="flex items-center">
                  <span className="text-emerald-400 mr-3">📏</span>
                  <span><strong>Distance:</strong> ~500m past Iten town center</span>
                </div>
                <div className="flex items-center">
                  <span className="text-emerald-400 mr-3">🚗</span>
                  <span><strong>Access:</strong> Easy roadside pull-off for all vehicles</span>
                </div>
                <div className="flex items-center">
                  <span className="text-emerald-400 mr-3">🚲</span>
                  <span><strong>Cyclists:</strong> Perfect stop during training rides</span>
                </div>
                <div className="flex items-center">
                  <span className="text-emerald-400 mr-3">🏃‍♂️</span>
                  <span><strong>Runners:</strong> Common checkpoint on long runs</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-700/50 backdrop-blur-sm rounded-xl p-8 border border-slate-600">
              <h4 className="text-2xl font-bold mb-6 text-slate-300">Navigation Tips</h4>
              <ul className="space-y-3 text-slate-200">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">•</span>
                  <span>Look for the large viewpoint sign on the right side of the road</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">•</span>
                  <span>Safe parking area with room for multiple vehicles</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">•</span>
                  <span>Short walking path leads to the main viewing platform</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-3">•</span>
                  <span>Bring water and sun protection - it can get intense</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FUNNEL SECTION - WHERE TO GO NEXT */}
      <section className="py-20 px-4 bg-gradient-to-r from-teal-900 via-cyan-900 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Continue Your Iten Adventure
          </h2>
          <p className="text-xl mb-12 text-cyan-100 max-w-3xl mx-auto">
            The view is just the beginning. Discover the restaurants, hotels, and experiences that make Iten unforgettable.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <a
              href="https://iten-restaurants.com"
              target="_blank"
              rel="noopener noreferrer"
              data-business="iten-view-point"
              data-tracking="iten_view_point_restaurants"
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-6 px-4 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50 text-center"
            >
              🍽️<br />
              <span className="text-lg">Nearby Restaurants</span>
            </a>

            <a
              href="https://iten-hotels.com"
              target="_blank"
              rel="noopener noreferrer"
              data-business="iten-view-point"
              data-tracking="iten_view_point_hotels"
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-6 px-4 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-purple-500/50 text-center"
            >
              🏨<br />
              <span className="text-lg">Hotels & Lodges</span>
            </a>

            <a
              href="/kerio-view"
              data-business="iten-view-point"
              data-tracking="iten_view_point_kerio_view"
              className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-bold py-6 px-4 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-green-500/50 text-center"
            >
              🏔️<br />
              <span className="text-lg">Kerio View Escarpment</span>
            </a>

            <a
              href="https://iten-training.com"
              target="_blank"
              rel="noopener noreferrer"
              data-business="iten-view-point"
              data-tracking="iten_view_point_training"
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-6 px-4 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-blue-500/50 text-center"
            >
              🏃‍♂️<br />
              <span className="text-lg">Training Facilities</span>
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-cyan-300">Plan Your Perfect Iten Experience</h3>
            <p className="text-cyan-100 mb-6">
              From the edge of the Rift Valley, the world of Iten opens up. Whether you're seeking fine dining, comfortable lodging, or world-class training facilities, everything you need is just moments away.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-cyan-600/30 px-3 py-1 rounded-full">Free Access</span>
              <span className="bg-cyan-600/30 px-3 py-1 rounded-full">No Entry Fee</span>
              <span className="bg-cyan-600/30 px-3 py-1 rounded-full">Safe Parking</span>
              <span className="bg-cyan-600/30 px-3 py-1 rounded-full">Athlete Friendly</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
