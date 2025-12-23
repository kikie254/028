'use client'

import Head from 'next/head'
import Script from 'next/script'

export default function BridgeHATC() {
  return (
    <>
      <Head>
        <title>HATC - High Altitude Training Centre | Iten, Kenya</title>
        <meta name="description" content="Train like champions at the High Altitude Training Centre in Iten, Kenya. World-class facilities, luxury accommodation, and exceptional dining for elite athletes." />
      </Head>
      <Script src="/assets/js/funnel.js" strategy="afterInteractive" />

      {/* HERO SECTION */}
      <section className="relative min-h-screen bg-gradient-to-br from-cyan-600 via-purple-700 to-pink-800 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            High Altitude Training Centre
          </h1>
          <h2 className="text-2xl md:text-4xl font-light mb-8 text-cyan-100">
            Where Champions Are Forged
          </h2>
          <p className="text-lg md:text-xl mb-10 text-cyan-50 max-w-3xl mx-auto leading-relaxed">
            At 2,400m above sea level, HATC provides the perfect environment for elite athletic performance. Experience world-class facilities, luxury accommodation, and dining that fuels champions in Kenya's running capital.
          </p>
          <a
            href="https://hatc-iten.com/?utm_source=iten-experience&utm_medium=homepage_funnel&utm_campaign=HATC_funnel"
            target="_blank"
            rel="noopener noreferrer"
            data-tracking="bridge_to_hatc_hero_click"
            className="inline-block bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-bold py-4 px-10 rounded-full text-xl shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50 border-2 border-cyan-400/30"
          >
            🏃‍♂️ Train Like a Champion
          </a>
        </div>

        {/* Floating background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl animate-float-1"></div>
          <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-purple-500/20 rounded-full blur-3xl animate-float-2"></div>
          <div className="absolute top-1/2 right-1/6 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl animate-float-1" style={{ animationDelay: '5s' }}></div>
        </div>
      </section>

      {/* WORLD-CLASS FACILITIES */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-cyan-50 animate-fade-in-up">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">
            World-Class Facilities
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-white/50">
              <div className="text-6xl mb-6">🏃‍♂️</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Olympic-Standard Track</h3>
              <p className="text-gray-600 leading-relaxed">Professional running track designed for high-altitude training and competition preparation.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-white/50">
              <div className="text-6xl mb-6">🏋️‍♀️</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Strength & Conditioning</h3>
              <p className="text-gray-600 leading-relaxed">Fully equipped gym with modern equipment for comprehensive athletic development.</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-white/50">
              <div className="text-6xl mb-6">🏊‍♂️</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Recovery Facilities</h3>
              <p className="text-gray-600 leading-relaxed">Sauna, massage rooms, and physiotherapy services for optimal recovery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ACCOMMODATION & DINING */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900 via-pink-900 to-red-900 text-white animate-fade-in-scale">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Luxury Living & Dining
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-cyan-300">Athlete-Focused Accommodation</h3>
              <p className="text-lg mb-8 text-purple-100 leading-relaxed">
                Comfortable, modern rooms designed specifically for athletes. Quiet environments, nutritional kitchens, and all the amenities you need to focus on training.
              </p>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                  <span className="text-lg">Standard Room</span>
                  <span className="text-xl font-bold text-yellow-300">KES 2,500/night</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/10 rounded-lg backdrop-blur-sm">
                  <span className="text-lg">Deluxe Suite</span>
                  <span className="text-xl font-bold text-yellow-300">KES 5,000/night</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <h4 className="text-2xl font-bold mb-6 text-pink-300">Performance Nutrition</h4>
              <div className="space-y-4 text-purple-100">
                <div className="flex items-center">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Meals prepared by nutritionists</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Customizable dietary plans</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Hydration stations throughout</span>
                </div>
                <div className="flex items-center">
                  <span className="text-green-400 mr-3">✓</span>
                  <span>Recovery snacks and supplements</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY HATC */}
      <section className="py-20 px-4 bg-gradient-to-b from-emerald-50 to-white animate-fade-in-left">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Why Athletes Choose HATC
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-emerald-500 rounded-full p-3 mr-4 mt-1">
                  <span className="text-white text-xl">🏔️</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">High Altitude Advantage</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Train at 2,400m where the thin air builds endurance and enhances performance naturally.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-emerald-500 rounded-full p-3 mr-4 mt-1">
                  <span className="text-white text-xl">🎯</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">Elite Coaching</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Learn from world-renowned coaches who have trained Olympic champions and world record holders.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-emerald-500 rounded-full p-3 mr-4 mt-1">
                  <span className="text-white text-xl">🌍</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">Global Community</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Join athletes from around the world who come to Iten to train and compete.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-emerald-500 rounded-full p-3 mr-4 mt-1">
                  <span className="text-white text-xl">🏆</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">Proven Results</h3>
                  <p className="text-gray-600 leading-relaxed">
                    HATC has produced countless champions across running, cycling, and other endurance sports.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-white max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold mb-4">Your Journey to Greatness Starts Here</h3>
              <p className="text-xl text-emerald-100">
                From amateur to elite, HATC provides the environment, expertise, and support you need to achieve your athletic dreams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING PROGRAMS */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white animate-fade-in-right">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Specialized Training Programs
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="text-5xl mb-4">🏃‍♂️</div>
              <h3 className="text-2xl font-bold mb-4 text-blue-300">Distance Running</h3>
              <p className="text-indigo-100 leading-relaxed">
                Specialized programs for 5K, 10K, half marathon, and marathon training with altitude adaptation.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="text-5xl mb-4">🏃‍♀️</div>
              <h3 className="text-2xl font-bold mb-4 text-blue-300">Elite Performance</h3>
              <p className="text-indigo-100 leading-relaxed">
                Advanced training for competitive athletes seeking podium results and personal records.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="text-5xl mb-4">🚴‍♂️</div>
              <h3 className="text-2xl font-bold mb-4 text-blue-300">Cycling Camps</h3>
              <p className="text-indigo-100 leading-relaxed">
                Mountain biking and road cycling training on Iten's challenging terrain.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <div className="text-5xl mb-4">💪</div>
              <h3 className="text-2xl font-bold mb-4 text-blue-300">Strength Training</h3>
              <p className="text-indigo-100 leading-relaxed">
                Integrated strength and conditioning programs to complement endurance training.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 md:col-span-2">
              <div className="text-5xl mb-4">👨‍👩‍👧‍👦</div>
              <h3 className="text-2xl font-bold mb-4 text-blue-300">Youth Development</h3>
              <p className="text-indigo-100 leading-relaxed">
                Age-appropriate training programs for young athletes developing their potential in Iten's nurturing environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-20 px-4 bg-gradient-to-r from-cyan-900 via-purple-900 to-pink-900 text-white animate-fade-in-up">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to Train Like a Champion?
          </h2>
          <p className="text-xl mb-12 text-cyan-100 max-w-2xl mx-auto">
            Join the ranks of elite athletes who have transformed their performance at HATC. Your journey to greatness awaits.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <a
              href="https://hatc-iten.com/?utm_source=iten-experience&utm_medium=homepage_funnel&utm_campaign=HATC_funnel"
              target="_blank"
              rel="noopener noreferrer"
              data-tracking="bridge_to_hatc_book_click"
              className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-bold py-6 px-8 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50 text-center"
            >
              📅 Book Your Training Camp
            </a>

            <a
              href="tel:+254700000000"
              data-tracking="bridge_to_hatc_call_click"
              className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-6 px-8 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-green-500/50 text-center"
            >
              📞 Speak to a Coach
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-4 text-cyan-300">Start Your Transformation Today</h3>
            <p className="text-cyan-100 mb-6">
              Whether you're an aspiring athlete or a seasoned competitor, HATC has the programs and expertise to elevate your performance to new heights.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-cyan-600/30 px-3 py-1 rounded-full">Elite Coaching</span>
              <span className="bg-cyan-600/30 px-3 py-1 rounded-full">High Altitude Training</span>
              <span className="bg-cyan-600/30 px-3 py-1 rounded-full">Proven Results</span>
              <span className="bg-cyan-600/30 px-3 py-1 rounded-full">World-Class Facilities</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
