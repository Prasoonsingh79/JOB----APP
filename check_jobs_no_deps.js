
const mongoose = require('mongoose');

// Manually paste the URI here or read from .env.local without dotenv
const fs = require('fs');
const path = require('path');

try {
    const envPath = path.join(__dirname, '.env.local');
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/MONGODB_URI=["']?([^"'\n]+)["']?/);

    if (!match) {
        console.error('Could not find MONGODB_URI in .env.local');
        process.exit(1);
    }

    const MONGODB_URI = match[1];
    console.log('Using MongoDB URI:', MONGODB_URI.replace(/:([^:@]+)@/, ':****@')); // Mask password

    async function checkJobs() {
        try {
            await mongoose.connect(MONGODB_URI);
            const db = mongoose.connection.db;
            const collection = db.collection('jobs');

            const count = await collection.countDocuments();
            console.log(`Total jobs found: ${count}`);

            if (count > 0) {
                const jobs = await collection.find({}).limit(3).toArray();
                console.log('Sample jobs:', JSON.stringify(jobs, null, 2));
            } else {
                console.log('No jobs found in the database.');
            }
        } catch (error) {
            console.error('Error:', error);
        } finally {
            await mongoose.disconnect();
        }
    }

    checkJobs();
} catch (err) {
    console.error('Error reading .env.local:', err);
}
