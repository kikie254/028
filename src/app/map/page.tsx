import dynamic from 'next/dynamic'

const MapFull = dynamic(() => import('@/components/MapFull'), { ssr: false })

export default function MapPage() {
  return <MapFull />
}
