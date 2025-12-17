'use client'

import { useState, useEffect } from 'react'

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [listings, setListings] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    category: 'RESTAURANT',
    description: '',
    lat: '',
    lng: '',
    priceRange: '',
    whatsappNumber: '',
    amenities: '',
    tags: '',
    gpxUrl: '',
  })

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const secret = urlParams.get('secret')
    if (secret === process.env.NEXT_PUBLIC_ADMIN_SECRET) {
      setIsAuthenticated(true)
      fetchListings()
    }
  }, [])

  const fetchListings = async () => {
    const res = await fetch('/api/listings')
    const data = await res.json()
    setListings(data)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const data = {
      ...formData,
      lat: parseFloat(formData.lat),
      lng: parseFloat(formData.lng),
      amenities: formData.amenities.split(',').map(s => s.trim()),
      tags: formData.tags.split(',').map(s => s.trim()),
    }

    const res = await fetch('/api/listings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    if (res.ok) {
      alert('Listing added!')
      setFormData({
        name: '',
        slug: '',
        category: 'RESTAURANT',
        description: '',
        lat: '',
        lng: '',
        priceRange: '',
        whatsappNumber: '',
        amenities: '',
        tags: '',
        gpxUrl: '',
      })
      fetchListings()
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
        <p>Access denied. Please provide the admin secret in the URL: ?secret=YOUR_SECRET</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Add Listing Form */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-semibold mb-4">Add New Listing</h2>
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Slug"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            required
            className="border p-2 rounded"
          />
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="border p-2 rounded"
          >
            <option value="RESTAURANT">Restaurant</option>
            <option value="HIKE">Hike</option>
            <option value="TRANSPORT">Transport</option>
            <option value="EXPERIENCE">Experience</option>
            <option value="HOTEL">Hotel</option>
            <option value="SPORT">Sport</option>
          </select>
          <input
            type="text"
            placeholder="Latitude"
            value={formData.lat}
            onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
            required
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Longitude"
            value={formData.lng}
            onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
            required
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Price Range"
            value={formData.priceRange}
            onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="WhatsApp Number"
            value={formData.whatsappNumber}
            onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
            required
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Amenities (comma separated)"
            value={formData.amenities}
            onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Tags (comma separated)"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="url"
            placeholder="GPX URL"
            value={formData.gpxUrl}
            onChange={(e) => setFormData({ ...formData, gpxUrl: e.target.value })}
            className="border p-2 rounded"
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
            className="border p-2 rounded md:col-span-2"
            rows={3}
          />
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 md:col-span-2">
            Add Listing
          </button>
        </form>
      </div>

      {/* Listings List */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Current Listings</h2>
        <div className="space-y-4">
          {listings.map((listing: any) => (
            <div key={listing.id} className="border rounded p-4">
              <h3 className="font-semibold">{listing.name}</h3>
              <p className="text-gray-600">{listing.category}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
