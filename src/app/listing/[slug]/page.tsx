import { notFound } from 'next/navigation'
import Image from 'next/image'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

interface PageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const listings = await prisma.listing.findMany({ select: { slug: true } })
  return listings.map(listing => ({ slug: listing.slug }))
}

export default async function ListingPage({ params }: PageProps) {
  const listing = await prisma.listing.findUnique({
    where: { slug: params.slug },
    include: {
      photos: true,
      reviews: true,
    },
  })

  if (!listing) {
    notFound()
  }

  const amenities = JSON.parse(listing.amenities)
  const tags = JSON.parse(listing.tags)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Photo Carousel */}
      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {listing.photos.map((photo, index) => (
            <div key={photo.id} className="relative h-64">
              <Image
                src={photo.url}
                alt={`${listing.name} photo ${index + 1}`}
                fill
                className="object-cover rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h1 className="text-3xl font-bold mb-4">{listing.name}</h1>
          <p className="text-gray-600 mb-4">{listing.description}</p>

          <div className="mb-4">
            <span className="text-2xl font-semibold text-green-600">{listing.priceRange}</span>
          </div>

          <div className="mb-4">
            <h3 className="text-xl font-semibold mb-2">Amenities</h3>
            <ul className="flex flex-wrap gap-2">
              {amenities.map((amenity: string, index: number) => (
                <li key={index} className="bg-gray-100 px-3 py-1 rounded">{amenity}</li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h3 className="text-xl font-semibold mb-2">Tags</h3>
            <ul className="flex flex-wrap gap-2">
              {tags.map((tag: string, index: number) => (
                <li key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded">{tag}</li>
              ))}
            </ul>
          </div>

          {listing.gpxUrl && (
            <div className="mb-4">
              <a
                href={listing.gpxUrl}
                download
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
              >
                Download GPX
              </a>
            </div>
          )}
        </div>

        <div>
          {/* WhatsApp CTA */}
          <div className="bg-green-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <a
              href={`whatsapp://send?phone=${listing.whatsappNumber}`}
              onClick={(e) => {
                e.preventDefault()
                window.open(`https://wa.me/${listing.whatsappNumber.replace('+', '')}`, '_blank')
              }}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 inline-block"
            >
              Message on WhatsApp
            </a>
          </div>

          {/* Reviews */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Reviews</h3>
            {listing.reviews.length > 0 ? (
              <div className="space-y-4">
                {listing.reviews.map(review => (
                  <div key={review.id} className="border rounded p-4">
                    <div className="flex items-center mb-2">
                      <span className="text-yellow-500">{'★'.repeat(review.rating)}</span>
                      <span className="ml-2 text-gray-600">({review.rating}/5)</span>
                    </div>
                    <p>{review.comment}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No reviews yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
