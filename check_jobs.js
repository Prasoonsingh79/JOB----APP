
const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    console.error('Please define the MONGODB_URI environment variable inside .env.local');
    process.exit(1);
}

async function checkJobs() {
    try {
        await mongoose.connect(MONGODB_URI);
        const jobCount = await mongoose.connection.db.collection('jobs').countDocuments();
        console.log(`Total jobs in database: ${jobCount}`);
        const jobs = await mongoose.connection.db.collection('jobs').find({}).limit(5).toArray();
        console.log('Sample jobs:', jobs);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    } finally {
        await mongoose.disconnect();
    }
}

checkJobs();
