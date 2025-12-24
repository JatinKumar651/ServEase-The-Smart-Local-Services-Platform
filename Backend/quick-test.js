import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('Environment variables check:');
console.log('MONGO_URL exists:', !!process.env.MONGO_URL);
console.log('ACCESS_SECRET exists:', !!process.env.ACCESS_SECRET);
console.log('REFRESH_SECRET exists:', !!process.env.REFRESH_SECRET);

if (process.env.MONGO_URL) {
    console.log('MONGO_URL length:', process.env.MONGO_URL.length);
    console.log('MONGO_URL starts with:', process.env.MONGO_URL.substring(0, 20) + '...');
}

async function quickTest() {
    try {
        console.log('\nTesting connection...');
        await mongoose.connect(process.env.MONGO_URL, {
            serverSelectionTimeoutMS: 5000
        });
        console.log('✅ Connection successful!');
        await mongoose.disconnect();
    } catch (error) {
        console.log('❌ Connection failed:', error.message);
    }
}

quickTest();
