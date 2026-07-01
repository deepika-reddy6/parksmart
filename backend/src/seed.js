"use strict"; function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }var _dotenv = require('dotenv'); var _dotenv2 = _interopRequireDefault(_dotenv);
_dotenv2.default.config();

var _bcryptjs = require('bcryptjs'); var _bcryptjs2 = _interopRequireDefault(_bcryptjs);
var _mongoose = require('mongoose'); var _mongoose2 = _interopRequireDefault(_mongoose);
var _db = require('./config/db');
var _User = require('./models/User');
var _ParkingLot = require('./models/ParkingLot');
var _ParkingSlot = require('./models/ParkingSlot');
var _Vehicle = require('./models/Vehicle');

const slotTypes = ['REGULAR', 'EV', 'HANDICAPPED', 'TWO_WHEELER'];

const lotsData = [
  {
    name: 'ParkSmart Central Plaza',
    address: '123 MG Road, Bangalore, Karnataka 560001',
    location: { type: 'Point' , coordinates: [77.6033, 12.9716]  },
    floors: 3,
    pricePerHour: 50,
    evSurcharge: 20,
    operatingHours: { open: '06:00', close: '23:00' },
    amenities: ['CCTV', 'EV Charging', 'Valet', 'Restrooms'],
  },
  {
    name: 'ParkSmart Tech Park',
    address: '456 Outer Ring Road, Bangalore, Karnataka 560103',
    location: { type: 'Point' , coordinates: [77.6412, 12.9352]  },
    floors: 3,
    pricePerHour: 40,
    evSurcharge: 15,
    operatingHours: { open: '07:00', close: '22:00' },
    amenities: ['CCTV', 'EV Charging', 'Covered Parking'],
  },
  {
    name: 'ParkSmart Mall Hub',
    address: '789 Brigade Road, Bangalore, Karnataka 560025',
    location: { type: 'Point' , coordinates: [77.6070, 12.9698]  },
    floors: 3,
    pricePerHour: 60,
    evSurcharge: 25,
    operatingHours: { open: '08:00', close: '23:30' },
    amenities: ['CCTV', 'EV Charging', 'Wheelchair Access', 'Security'],
  },
];

const seed = async () => {
  try {
    await _db.connectDB.call(void 0, );

    console.log('Clearing existing data...');
    await Promise.all([
      _User.User.deleteMany({}),
      _Vehicle.Vehicle.deleteMany({}),
      _ParkingLot.ParkingLot.deleteMany({}),
      _ParkingSlot.ParkingSlot.deleteMany({}),
    ]);

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@parksmart.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
    const adminPhone = process.env.ADMIN_PHONE || '9876543210';
    const passwordHash = await _bcryptjs2.default.hash(adminPassword, 12);

    console.log('Creating or updating admin user...');
    const admin = await _User.User.findOneAndUpdate(
      { email: adminEmail.toLowerCase() },
      {
        name: 'Admin User',
        email: adminEmail.toLowerCase(),
        phone: adminPhone,
        passwordHash,
        role: 'admin',
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    console.log('Creating parking lots and slots...');
    for (const lotData of lotsData) {
      const lot = await _ParkingLot.ParkingLot.create({
        ...lotData,
        totalSlots: 30,
      });

      const slots = [];
      for (let floor = 1; floor <= 3; floor++) {
        for (let i = 1; i <= 10; i++) {
          const slotType = slotTypes[(i + floor) % slotTypes.length];
          slots.push({
            lotId: lot._id,
            slotNumber: `F${floor}-S${String(i).padStart(2, '0')}`,
            floor,
            type: slotType,
            status: 'AVAILABLE',
          });
        }
      }

      await _ParkingSlot.ParkingSlot.insertMany(slots);
      console.log(`Created lot: ${lot.name} with ${slots.length} slots`);
    }

    console.log('\n✅ Seed completed successfully!');
    console.log('\nCredentials:');
    console.log(`  Admin: ${adminEmail} / ${adminPassword}`);

    await _mongoose2.default.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seed();
