'use client'

import dynamic from 'next/dynamic'

// Dynamically import the Map component to disable SSR
const Map = dynamic(() => import('./Map'), { ssr: false })

const MapPreview = () => {
  const markers = [
    { position: [0.6716, 35.5086] as [number, number], popup: 'Iten, Kenya' },
  ]

  return (
    <Map
      center={[0.6716, 35.5086]}
      zoom={13}
      markers={markers}
    />
  )
}

export default MapPreview
