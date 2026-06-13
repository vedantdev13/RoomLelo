import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import User from './models/User.js';
import Listing from './models/Listing.js';
import { mockListings } from '../frontend/src/data/mockListings.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const seedData = async () => {
  try {
    // 1. Clear existing listings
    await Listing.deleteMany();
    console.log('Listings cleared.');

    // 2. Find or create an owner user
    let owner = await User.findOne({ email: 'owner@mereroomlelo.com' });
    if (!owner) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password123', salt);
      
      owner = await User.create({
        name: 'Master Owner',
        email: 'owner@mereroomlelo.com',
        password: hashedPassword,
        phone: '9999999999',
        city: 'Nagpur',
        role: 'owner'
      });
      console.log('Master Owner user created: owner@mereroomlelo.com / password123');
    }

    // 3. Transform mockListings to match Listing schema
    const listingsToInsert = mockListings.map(mock => ({
      title: mock.title,
      location: mock.location,
      price: mock.price,
      type: mock.type,
      rating: mock.rating,
      reviews: mock.reviews,
      lat: mock.lat,
      lng: mock.lng,
      image: mock.image,
      images: [mock.image],
      amenities: mock.amenities,
      match: mock.match,
      ownerId: owner._id
    }));

    // 4. Insert transformed listings
    const createdListings = await Listing.insertMany(listingsToInsert);
    console.log(`Successfully seeded ${createdListings.length} listings!`);

    // Write a temp file for frontend to know the mapping if needed? No, frontend will fetch from API now.
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
