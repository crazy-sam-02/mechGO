require('dotenv').config();
const mongoose = require('mongoose');
const connectDatabase = require('./config/database');
const User = require('./models/User');
const Mechanic = require('./models/Mechanic');
const Vehicle = require('./models/Vehicle');
const Booking = require('./models/Booking');

const seed = async () => {
  await connectDatabase();

  await Promise.all([
    User.deleteMany({}),
    Mechanic.deleteMany({}),
    Vehicle.deleteMany({}),
    Booking.deleteMany({}),
  ]);

  const [user, mechanicUser, admin] = await User.create([
    {
      name: 'Shreya Patel',
      email: 'user@mechongo.com',
      phone: '9000000000',
      password: 'password123',
      role: 'user',
    },
    {
      name: 'Arjun Mehta',
      email: 'mechanic@mechongo.com',
      phone: '9111111111',
      password: 'password123',
      role: 'mechanic',
    },
    {
      name: 'Admin',
      email: 'admin@mechongo.com',
      phone: '9222222222',
      password: 'password123',
      role: 'admin',
    },
  ]);

  const mechanic = await Mechanic.create({
    userId: mechanicUser.id,
    name: mechanicUser.name,
    phone: mechanicUser.phone,
    skills: ['Engine', 'Diagnostics'],
    experience: 7,
    rating: 4.8,
    availability: true,
    location: {
      type: 'Point',
      coordinates: [72.8777, 19.076],
      address: 'Bandra West',
      city: 'Mumbai',
    },
  });

  const vehicle = await Vehicle.create({
    userId: user.id,
    type: 'Bike',
    brand: 'Honda',
    model: 'Activa 5G',
    year: 2022,
  });

  await Booking.create({
    userId: user.id,
    mechanicId: mechanic.id,
    vehicleId: vehicle.id,
    issueDescription: 'Engine noise and low pickup',
    location: {
      address: '22 Riverline, Sector 4',
      lat: 19.076,
      lng: 72.8777,
    },
    status: 'accepted',
    price: 899,
  });

  console.log('Seed data created');
  await mongoose.connection.close();
};

seed().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exit(1);
});
