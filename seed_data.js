
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Models (assuming they are compiled in a way we can use them or defining schema inline for simplicity)
const { Schema } = mongoose;

try {
    const envPath = path.join(__dirname, '.env.local');
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/MONGODB_URI=["']?([^"'\n]+)["']?/);

    if (!match) {
        console.error('Could not find MONGODB_URI in .env.local');
        process.exit(1);
    }

    const MONGODB_URI = match[1];

    // We need to define models here because importing TS models in JS script is hard without ts-node
    const UserSchema = new Schema({
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String },
        role: { type: String, enum: ['jobseeker', 'recruiter', 'admin'], default: 'jobseeker' },
        companyId: { type: Schema.Types.ObjectId, ref: 'Company' }
    }, { timestamps: true });

    const CompanySchema = new Schema({
        name: { type: String, required: true, unique: true },
        logo: { type: String },
        location: { type: String },
        recruiters: [{ type: Schema.Types.ObjectId, ref: 'User' }]
    }, { timestamps: true });

    const JobSchema = new Schema({
        title: { type: String, required: true },
        description: { type: String, required: true },
        companyId: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
        recruiterId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        skills: [{ type: String, required: true }],
        salary: {
            min: { type: Number },
            max: { type: Number },
            currency: { type: String, default: 'USD' }
        },
        location: { type: String, required: true },
        type: { type: String, required: true },
        experienceLevel: { type: String, required: true },
        deadline: { type: Date, required: true },
        status: { type: String, default: 'active' },
        applicantsCount: { type: Number, default: 0 }
    }, { timestamps: true });

    const User = mongoose.model('User', UserSchema);
    const Company = mongoose.model('Company', CompanySchema);
    const Job = mongoose.model('Job', JobSchema);

    async function seedData() {
        try {
            await mongoose.connect(MONGODB_URI);
            console.log('Connected to MongoDB');

            // 1. Create Company
            let company = await Company.findOne({ name: 'Tech Corp' });
            if (!company) {
                company = await Company.create({
                    name: 'Tech Corp',
                    location: 'San Francisco, CA',
                    logo: 'https://via.placeholder.com/150'
                });
                console.log('Created Company:', company.name);
            }

            // 2. Create Recruiter
            let recruiter = await User.findOne({ email: 'recruiter@techcorp.com' });
            if (!recruiter) {
                recruiter = await User.create({
                    name: 'John Recruiter',
                    email: 'recruiter@techcorp.com',
                    password: 'password123', // In real app, this should be hashed
                    role: 'recruiter',
                    companyId: company._id
                });
                console.log('Created Recruiter:', recruiter.email);

                // Link recruiter to company
                company.recruiters.push(recruiter._id);
                await company.save();
            }

            // 3. Create Jobs
            const jobsData = [
                {
                    title: 'Frontend Developer',
                    description: 'We are looking for a skilled Frontend Developer with React experience.',
                    skills: ['React', 'TypeScript', 'Tailwind'],
                    salary: { min: 80000, max: 120000, currency: 'USD' },
                    location: 'Remote',
                    type: 'full-time',
                    experienceLevel: 'mid',
                    deadline: new Date('2025-12-31')
                },
                {
                    title: 'Backend Engineer',
                    description: 'Join our team to build scalable APIs using Node.js and MongoDB.',
                    skills: ['Node.js', 'MongoDB', 'Express'],
                    salary: { min: 90000, max: 140000, currency: 'USD' },
                    location: 'New York, NY',
                    type: 'full-time',
                    experienceLevel: 'senior',
                    deadline: new Date('2025-11-30')
                },
                {
                    title: 'UI/UX Designer',
                    description: 'Creative designer needed for our web and mobile apps.',
                    skills: ['Figma', 'Adobe XD', 'CSS'],
                    salary: { min: 70000, max: 100000, currency: 'USD' },
                    location: 'London, UK',
                    type: 'contract',
                    experienceLevel: 'mid',
                    deadline: new Date('2025-10-15')
                }
            ];

            for (const jobData of jobsData) {
                const existingJob = await Job.findOne({ title: jobData.title, companyId: company._id });
                if (!existingJob) {
                    await Job.create({
                        ...jobData,
                        companyId: company._id,
                        recruiterId: recruiter._id
                    });
                    console.log('Created Job:', jobData.title);
                }
            }

            console.log('Seeding completed successfully');

        } catch (error) {
            console.error('Error seeding data:', error);
        } finally {
            await mongoose.disconnect();
        }
    }

    seedData();

} catch (err) {
    console.error('Error:', err);
}
