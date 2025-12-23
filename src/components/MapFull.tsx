'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import the Map component to disable SSR
const Map = dynamic(() => import('./Map'), { ssr: false })

interface Listing {
  id: number
  name: string
  category: string
  lat: number
  lng: number
  description: string
  priceRange?: string
  whatsappNumber: string
  amenities: string[]
  tags: string[]
  verified: boolean
  photos: { url: string }[]
}

const categories = ['RESTAURANT', 'HIKE', 'TRANSPORT', 'EXPERIENCE', 'HOTEL', 'SPORT']

const MapFull = () => {
  const [listings, setListings] = useState<Listing[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>(categories)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/listings')
      .then(res => res.json())
      .then(data => {
        setListings(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching listings:', err)
        setLoading(false)
      })
  }, [])

  const filteredListings = listings.filter(listing => selectedCategories.includes(listing.category))

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const markers = filteredListings.map(listing => ({
    position: [listing.lat, listing.lng] as [number, number],
    popup: `${listing.name}\n${listing.description.substring(0, 100)}...\n${listing.priceRange || ''}\nWhatsApp: ${listing.whatsappNumber}`
  }))

  if (loading) return <div>Loading map...</div>

  return (
    <div className="h-screen flex flex-col">
      {/* Category Toggles */}
      <div className="bg-white p-4 shadow-md">
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => toggleCategory(category)}
              className={`px-4 py-2 rounded ${
                selectedCategories.includes(category)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              {category.toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="flex-1">
        <Map
          center={[0.6716, 35.5086]}
          zoom={13}
          markers={markers}
        />
      </div>
    </div>
  )
}

export default MapFull
