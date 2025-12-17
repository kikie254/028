import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const listings = await prisma.listing.findMany({
      include: {
        photos: true,
        reviews: true,
      },
    })

    // Parse JSON strings back to arrays
    const processedListings = listings.map(listing => ({
      ...listing,
      amenities: JSON.parse(listing.amenities),
      tags: JSON.parse(listing.tags),
    }))

    return NextResponse.json(processedListings)
  } catch (error) {
    console.error('Error fetching listings:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  // For admin, but for now, simple
  try {
    const body = await request.json()
    const listing = await prisma.listing.create({
      data: {
        ...body,
        amenities: JSON.stringify(body.amenities),
        tags: JSON.stringify(body.tags),
      },
      include: {
        photos: true,
        reviews: true,
      },
    })

    const processed = {
      ...listing,
      amenities: JSON.parse(listing.amenities),
      tags: JSON.parse(listing.tags),
    }

    return NextResponse.json(processed, { status: 201 })
  } catch (error) {
    console.error('Error creating listing:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
