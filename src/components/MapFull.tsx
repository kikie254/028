'use client'

import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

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
        <MapContainer center={[0.17, 35.87]} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Markers listings={filteredListings} />
        </MapContainer>
      </div>
    </div>
  )
}

const Markers = ({ listings }: { listings: Listing[] }) => {
  return (
    <>
      {listings.map(listing => (
        <Marker key={listing.id} position={[listing.lat, listing.lng]}>
          <Popup>
            <div className="p-2 max-w-xs">
              <h3 className="font-bold">{listing.name}</h3>
              <p className="text-sm">{listing.description.substring(0, 100)}...</p>
              <p className="text-sm font-semibold">{listing.priceRange || ''}</p>
              <a href={`https://wa.me/${listing.whatsappNumber.replace('+', '')}`} className="text-green-600 text-sm">WhatsApp</a>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  )
}

export default MapFull
