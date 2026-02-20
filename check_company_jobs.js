
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Read Environment Variables
let MONGODB_URI;
try {
    const envPath = path.join(__dirname, '.env.local');
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/MONGODB_URI=["']?([^"'\n]+)["']?/);
    if (match) {
        MONGODB_URI = match[1];
    } else {
        throw new Error('URI not found in .env.local');
    }
} catch (err) {
    console.error('Error reading .env.local:', err.message);
    process.exit(1);
}

// Schemas (simplified for check)
const CompanySchema = new mongoose.Schema({}, { strict: false });
const JobSchema = new mongoose.Schema({}, { strict: false });

const Company = mongoose.model('Company', CompanySchema);
const Job = mongoose.model('Job', JobSchema);

async function checkCompanyJobs() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        // Check specifically for Amazon first
        const companyName = 'Amazon';
        const companies = await Company.find({ name: companyName });

        console.log(`Found ${companies.length} companies named '${companyName}'`);

        for (const company of companies) {
            console.log(`--- Company: ${company.name} (ID: ${company._id}) ---`);
            const jobCount = await Job.countDocuments({ companyId: company._id });
            console.log(`  Jobs found with companyId=${company._id}: ${jobCount}`);

            if (jobCount > 0) {
                const jobs = await Job.find({ companyId: company._id }).limit(3);
                jobs.forEach(j => console.log(`    - Job: ${j.title} (Status: ${j.status})`));
            } else {
                console.log('  No jobs found for this company ID.');
            }
        }

        // Also check if jobs are orphaned (companyId exists but no company?)
        // Or if there are jobs for other companies.
        const totalJobs = await Job.countDocuments();
        console.log(`\nTotal jobs in database: ${totalJobs}`);

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

checkCompanyJobs();
