import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.review.deleteMany()
  await prisma.photo.deleteMany()
  await prisma.listing.deleteMany()

  // Sample listings
  const listings = [
    {
      name: 'Mountain View Restaurant',
      slug: 'mountain-view-restaurant',
      category: 'RESTAURANT',
      description: 'Enjoy local cuisine with stunning mountain views.',
      lat: 0.17,
      lng: 35.87,
      priceRange: 'KSh 10-20',
      whatsappNumber: '+254712345678',
      amenities: JSON.stringify(['WiFi', 'Outdoor seating']),
      tags: JSON.stringify(['local', 'views']),
      distanceMinutesFromCenter: 5,
      verified: true,
      gpxUrl: 'https://example.com/gpx1.gpx',
    },
    {
      name: 'Iten Hiking Trail',
      slug: 'iten-hiking-trail',
      category: 'HIKE',
      description: 'Challenging hike through the Kenyan highlands.',
      lat: 0.16,
      lng: 35.86,
      priceRange: 'KSh 5-15',
      whatsappNumber: '+254712345679',
      amenities: JSON.stringify(['Guided tours']),
      tags: JSON.stringify(['adventure', 'nature']),
      distanceMinutesFromCenter: 15,
      verified: true,
    },
    // Add more listings...
  ]

  for (const listing of listings) {
    await prisma.listing.create({
      data: {
        ...listing,
        photos: {
          create: [{ url: 'https://example.com/photo1.jpg' }],
        },
        reviews: {
          create: [{ rating: 5, comment: 'Amazing experience!' }],
        },
      },
    })
  }

  console.log('Seeded database')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
