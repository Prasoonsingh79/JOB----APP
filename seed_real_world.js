
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// --- Types & Schemas (Inline for script) ---
const { Schema } = mongoose;

// Read Environment Variables
let MONGODB_URI;
try {
    const envPath = path.join(__dirname, '.env.local');
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/MONGODB_URI=["']?([^"'\n]+)["']?/);
    if (match) {
        MONGODB_URI = match[1];
    } else {
        throw new Error('URI not found');
    }
} catch (err) {
    console.error('Error reading .env.local:', err.message);
    process.exit(1);
}

const UserSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, default: 'recruiter' },
    companyId: { type: Schema.Types.ObjectId, ref: 'Company' }
}, { timestamps: true });

const CompanySchema = new Schema({
    name: { type: String, required: true, unique: true },
    logo: { type: String },
    location: { type: String },
    industry: { type: String },
    description: { type: String },
    recruiters: [{ type: Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

const JobSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    companyId: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    recruiterId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    skills: [{ type: String }],
    salary: {
        min: { type: Number },
        max: { type: Number },
        currency: { type: String, default: 'USD' }
    },
    location: { type: String, required: true },
    type: { type: String, required: true },
    experienceLevel: { type: String, required: true },
    deadline: { type: Date, default: () => new Date(+new Date() + 30 * 24 * 60 * 60 * 1000) }, // 30 days from now
    status: { type: String, default: 'active' },
    applicantsCount: { type: Number, default: 0 }
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
const Company = mongoose.model('Company', CompanySchema);
const Job = mongoose.model('Job', JobSchema);

// --- Real World Data ---

const COMPANIES = [
    {
        name: 'Amazon',
        industry: 'E-commerce & Cloud',
        location: 'Seattle, WA',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
        description: 'Amazon is a global leader in e-commerce and cloud computing. Guided by four principles: customer obsession rather than competitor focus, passion for invention, commitment to operational excellence, and long-term thinking.'
    },
    {
        name: 'Microsoft',
        industry: 'Technology',
        location: 'Redmond, WA',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
        description: 'Microsoft Corporation is an American multinational technology corporation which produces computer software, consumer electronics, personal computers, and related services. Its mission is to empower every person and every organization on the planet to achieve more.'
    },
    {
        name: 'Accenture',
        industry: 'Consulting',
        location: 'Dublin, Ireland',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg',
        description: 'Accenture is a leading global professional services company, providing a broad range of services and solutions in strategy, consulting, digital, technology and operations.'
    },
    {
        name: 'Google',
        industry: 'Technology',
        location: 'Mountain View, CA',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
        description: 'Google’s mission is to organize the world’s information and make it universally accessible and useful. Known for its search engine, Google also offers cloud computing, software, and hardware products.'
    },
    {
        name: 'Meta',
        industry: 'Social Technology',
        location: 'Menlo Park, CA',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg',
        description: 'Meta builds technologies that help people connect, find communities, and grow businesses. When Facebook launched in 2004, it changed the way people connect. Apps like Messenger, Instagram and WhatsApp further empowered billions around the world.'
    },
    {
        name: 'Netflix',
        industry: 'Entertainment',
        location: 'Los Gatos, CA',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
        description: 'Netflix is one of the world\'s leading entertainment services with over 200 million paid memberships in over 190 countries enjoying TV series, documentaries and feature films across a wide variety of genres and languages.'
    },
    {
        name: 'Tesla',
        industry: 'Automotive',
        location: 'Austin, TX',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg',
        description: 'Tesla is accelerating the world’s transition to sustainable energy with electric cars, solar and integrated renewable energy solutions for homes and businesses.'
    },
    {
        name: 'TechFlow Solutions',
        industry: 'IT Services',
        location: 'Bangalore, India',
        logo: 'https://ui-avatars.com/api/?name=Tech+Flow&background=0D8ABC&color=fff',
        description: 'TechFlow Solutions is a premier IT services provider specializing in digital transformation and enterprise software development.'
    },
    {
        name: 'Global Sales Force',
        industry: 'Sales',
        location: 'Mumbai, India',
        logo: 'https://ui-avatars.com/api/?name=Global+Sales&background=ff5722&color=fff',
        description: 'Global Sales Force connects top talent with leading companies to drive revenue and growth through strategic sales solutions.'
    }
];

// ... (JOB_TEMPLATES remains the same) ...

// --- Seeder Function ---

async function seedRealWorldData() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('Connected.');

        // 1. Ensure Companies (Update if exists to add description)
        const companies = [];
        for (const companyData of COMPANIES) {
            let company = await Company.findOne({ name: companyData.name });
            if (!company) {
                company = await Company.create(companyData);
                console.log(`Created Company: ${company.name}`);
            } else {
                // Update description if missing
                if (!company.description) {
                    company.description = companyData.description;
                    await company.save();
                    console.log(`Updated description for: ${company.name}`);
                }
            }
            companies.push(company);
        }

        // 2. Ensure Recruiters for Companies
        const recruiters = [];
        for (const company of companies) {
            const email = `recruiter@${company.name.replace(/\s+/g, '').replace(/[&.]/g, '').toLowerCase()}.com`;
            let recruiter = await User.findOne({ email });
            if (!recruiter) {
                recruiter = await User.create({
                    name: `${company.name} Recruiter`,
                    email: email,
                    password: 'password123', // Dummy hash
                    role: 'recruiter',
                    companyId: company._id
                });
                console.log(`Created Recruiter: ${recruiter.email}`);

                // Link
                if (!company.recruiters.includes(recruiter._id)) {
                    company.recruiters.push(recruiter._id);
                    await company.save();
                }
            }
            recruiters.push({ userId: recruiter._id, companyId: company._id });
        }

        // 3. Ensure Jobs for EACH Company
        // Instead of random jobs, ensure *every* company gets at least 3 jobs
        let jobCount = 0;

        for (const recruiterInfo of recruiters) {
            // Pick 3 random templates for EACH recruiter (company)
            for (let i = 0; i < 3; i++) {
                const template = JOB_TEMPLATES[Math.floor(Math.random() * JOB_TEMPLATES.length)];

                const existingJob = await Job.findOne({
                    title: template.title,
                    companyId: recruiterInfo.companyId,
                    status: 'active' // Check for active jobs
                });

                if (!existingJob) {
                    await Job.create({
                        title: template.title,
                        description: template.description,
                        companyId: recruiterInfo.companyId,
                        recruiterId: recruiterInfo.userId,
                        skills: template.skills,
                        salary: template.salary,
                        location: Math.random() > 0.5 ? 'Remote' : (await Company.findById(recruiterInfo.companyId)).location, // Use company location or Remote
                        type: template.types[Math.floor(Math.random() * template.types.length)],
                        experienceLevel: template.levels[Math.floor(Math.random() * template.levels.length)],
                        status: 'active',
                        applicantsCount: Math.floor(Math.random() * 20)
                    });
                    jobCount++;
                }
            }
        }

        console.log(`Seeded ${jobCount} new real-world jobs (ensuring coverage for all companies).`);

    } catch (error) {
        console.error('Error seeding data:', error);
    } finally {
        await mongoose.disconnect();
    }
}

seedRealWorldData();
