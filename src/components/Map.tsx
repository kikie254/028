'use client'

import { useEffect, useRef } from 'react'
import maplibreGl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'

interface MapProps {
  center?: [number, number]
  zoom?: number
  markers?: Array<{
    position: [number, number]
    popup?: string
  }>
}

const MapComponent = ({
  center = [0.6716, 35.5086],
  zoom = 13,
  markers = [{ position: [0.6716, 35.5086], popup: 'Iten, Kenya' }]
}: MapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<maplibreGl.Map | null>(null)

  useEffect(() => {
    if (map.current) return // initialize map only once

    map.current = new maplibreGl.Map({
      container: mapContainer.current!,
      style: {
        version: 8,
        sources: {
          'osm-raster': {
            type: 'raster',
            tiles: [
              'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            ],
            tileSize: 256,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          }
        },
        layers: [
          {
            id: 'osm-layer',
            type: 'raster',
            source: 'osm-raster',
            minzoom: 0,
            maxzoom: 19
          }
        ]
      },
      center: [center[1], center[0]],
      zoom: zoom
    })

    map.current.addControl(new maplibreGl.NavigationControl(), 'top-right')

    markers.forEach((marker) => {
      const markerElement = document.createElement('div')
      markerElement.className = 'bg-red-500 w-4 h-4 rounded-full border-2 border-white shadow-lg'

      const mapMarker = new maplibreGl.Marker(markerElement)
        .setLngLat([marker.position[1], marker.position[0]])
        .addTo(map.current!)

      if (marker.popup) {
        const popup = new maplibreGl.Popup({ offset: 25 })
          .setText(marker.popup)
        mapMarker.setPopup(popup)
      }
    })

    return () => {
      if (map.current) {
        map.current.remove()
      }
    }
  }, [center, zoom, markers])

  return <div ref={mapContainer} className="w-full h-full" />
}

export default MapComponent
