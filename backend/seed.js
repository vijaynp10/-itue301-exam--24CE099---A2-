/**
 * Seed Script — populates the database with sample trainers and a test member.
 * Run with: node seed.js
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Member = require('./models/Member');
const Trainer = require('./models/Trainer');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Member.deleteMany({});
    await Trainer.deleteMany({});

    // Seed trainers
    const trainers = await Trainer.insertMany([
      { name: 'Arjun Mehta', specialization: 'Strength Training', available: true },
      { name: 'Priya Sharma', specialization: 'Yoga', available: true },
      { name: 'Rahul Kapoor', specialization: 'CrossFit', available: false },
      { name: 'Sneha Patel', specialization: 'Cardio', available: true },
      { name: 'Vikram Singh', specialization: 'HIIT', available: true },
      { name: 'Anjali Desai', specialization: 'Pilates', available: false },
    ]);
    console.log(`✅ Seeded ${trainers.length} trainers`);

    // Seed a test member
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const member = await Member.create({
      name: 'Test Member',
      email: 'member@fitzone.com',
      password: hashedPassword,
      phone: '9876543210',
      membershipType: 'premium',
      role: 'member',
    });
    console.log(`✅ Seeded test member: ${member.email} / password123`);

    // Seed an admin
    const adminPassword = await bcrypt.hash('admin123', salt);
    const admin = await Member.create({
      name: 'Admin User',
      email: 'admin@fitzone.com',
      password: adminPassword,
      phone: '9876543211',
      membershipType: 'platinum',
      role: 'admin',
    });
    console.log(`✅ Seeded admin: ${admin.email} / admin123`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedData();
