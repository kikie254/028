import dynamic from 'next/dynamic'

const MapPreview = dynamic(() => import('@/components/MapPreview'), { ssr: false })

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Discover Iten Experiences
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Find the best restaurants, hikes, transport, experiences, hotels, and sports in Iten
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Explore Now
          </button>
        </div>
      </section>

      {/* Category Blocks */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Explore Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { name: 'Restaurants', icon: '🍽️', slug: 'RESTAURANT' },
              { name: 'Hikes', icon: '🏔️', slug: 'HIKE' },
              { name: 'Transport', icon: '🚗', slug: 'TRANSPORT' },
              { name: 'Experiences', icon: '🎭', slug: 'EXPERIENCE' },
              { name: 'Hotels', icon: '🏨', slug: 'HOTEL' },
              { name: 'Sports', icon: '⚽', slug: 'SPORT' },
            ].map((category, index) => (
              <a key={category.name} href={`/map?category=${category.slug}`} className="bg-white rounded-lg shadow-md p-6 text-center cursor-pointer block card-hover fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold">{category.name}</h3>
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
                  <span className="text-green-600 font-semibold">$25-50</span>
                  <a href="/bridge-hatc" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 inline-block">
                    View Details
                  </a>
                </div>
              </div>
            </div>
            {[2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-48 bg-gray-200"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Experience {i}</h3>
                  <p className="text-gray-600 mb-4">Description of the experience...</p>
                  <div className="flex justify-between items-center">
                    <span className="text-green-600 font-semibold">$25-50</span>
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
    </div>
  )
}
