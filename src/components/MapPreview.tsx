'use client'

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const MapPreview = () => {
  // Iten coordinates approximately
  const center: [number, number] = [0.17, 35.87]

  const markers = [
    { position: [0.17, 35.87] as [number, number], name: 'Iten Town Center' },
    { position: [0.18, 35.88] as [number, number], name: 'Restaurant 1' },
    { position: [0.16, 35.86] as [number, number], name: 'Hike Trail' },
    { position: [0.19, 35.89] as [number, number], name: 'Hotel' },
    { position: [0.15, 35.85] as [number, number], name: 'Sport Center' },
  ]

  return (
    <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {markers.map((marker, index) => (
        <Marker key={index} position={marker.position}>
          <Popup>{marker.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}

export default MapPreview
