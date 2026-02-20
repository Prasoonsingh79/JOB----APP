const mongoose = require('mongoose');

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://sprasoo876_db_user:aEN6RWZ9cPZvv5bc@cluster0.tikbpdc.mongodb.net/job-portal?appName=Cluster0';

// Preparation materials data
const preparationMaterials = [
    // Technical Interview Videos
    {
        title: "Top 50 JavaScript Interview Questions",
        description: "Comprehensive guide covering the most frequently asked JavaScript interview questions with detailed explanations and code examples.",
        category: "Technical",
        type: "video",
        url: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
        thumbnail: "https://img.youtube.com/vi/PkZNo7MFNFg/maxresdefault.jpg",
        duration: "1 hour 30 mins",
        difficulty: "Intermediate",
        tags: ["JavaScript", "Frontend", "Web Development"],
        author: "freeCodeCamp",
        views: 125000,
        likes: 8500,
        isVerified: true,
    },
    {
        title: "React Interview Questions and Answers",
        description: "Master React interviews with this comprehensive guide covering hooks, state management, performance optimization, and more.",
        category: "Technical",
        type: "video",
        url: "https://www.youtube.com/watch?v=XBTJDpT2XaI",
        thumbnail: "https://img.youtube.com/vi/XBTJDpT2XaI/maxresdefault.jpg",
        duration: "2 hours",
        difficulty: "Advanced",
        tags: ["React", "Frontend", "JavaScript"],
        author: "Akshay Saini",
        views: 98000,
        likes: 7200,
        isVerified: true,
    },
    {
        title: "Python Programming Interview Questions",
        description: "Complete Python interview preparation covering data structures, algorithms, OOP concepts, and practical coding challenges.",
        category: "Technical",
        type: "video",
        url: "https://www.youtube.com/watch?v=DEwgZNC-KyE",
        thumbnail: "https://img.youtube.com/vi/DEwgZNC-KyE/maxresdefault.jpg",
        duration: "3 hours",
        difficulty: "Intermediate",
        tags: ["Python", "Backend", "Programming"],
        author: "Programming with Mosh",
        views: 156000,
        likes: 9800,
        isVerified: true,
    },
    {
        title: "Node.js Interview Questions 2024",
        description: "Essential Node.js concepts, async programming, Express.js, and backend development interview questions.",
        category: "Technical",
        type: "video",
        url: "https://www.youtube.com/watch?v=Oe421EPjeBE",
        thumbnail: "https://img.youtube.com/vi/Oe421EPjeBE/maxresdefault.jpg",
        duration: "1 hour 45 mins",
        difficulty: "Advanced",
        tags: ["Node.js", "Backend", "JavaScript"],
        author: "Traversy Media",
        views: 87000,
        likes: 6500,
        isVerified: true,
    },

    // Coding Interview Prep
    {
        title: "Data Structures and Algorithms Complete Course",
        description: "Master DSA from scratch with this comprehensive course covering arrays, linked lists, trees, graphs, and dynamic programming.",
        category: "Coding",
        type: "course",
        url: "https://www.youtube.com/watch?v=8hly31xKli0",
        thumbnail: "https://img.youtube.com/vi/8hly31xKli0/maxresdefault.jpg",
        duration: "5 hours",
        difficulty: "Beginner",
        tags: ["DSA", "Algorithms", "Problem Solving"],
        author: "freeCodeCamp",
        views: 234000,
        likes: 15000,
        isVerified: true,
    },
    {
        title: "LeetCode Top Interview Questions",
        description: "Solutions and explanations for the most common LeetCode problems asked in FAANG interviews.",
        category: "Coding",
        type: "video",
        url: "https://www.youtube.com/watch?v=KLlXCFG5TnA",
        thumbnail: "https://img.youtube.com/vi/KLlXCFG5TnA/maxresdefault.jpg",
        duration: "2 hours 30 mins",
        difficulty: "Advanced",
        tags: ["LeetCode", "FAANG", "Coding"],
        author: "NeetCode",
        views: 178000,
        likes: 12000,
        isVerified: true,
    },

    // System Design
    {
        title: "System Design Interview Preparation",
        description: "Learn how to approach system design interviews with real-world examples like designing Twitter, Instagram, and Netflix.",
        category: "System Design",
        type: "video",
        url: "https://www.youtube.com/watch?v=UzLMhqg3_Wc",
        thumbnail: "https://img.youtube.com/vi/UzLMhqg3_Wc/maxresdefault.jpg",
        duration: "1 hour 20 mins",
        difficulty: "Advanced",
        tags: ["System Design", "Architecture", "Scalability"],
        author: "Gaurav Sen",
        views: 145000,
        likes: 9500,
        isVerified: true,
    },
    {
        title: "Microservices Architecture Explained",
        description: "Understanding microservices, when to use them, and how to design scalable distributed systems.",
        category: "System Design",
        type: "video",
        url: "https://www.youtube.com/watch?v=rv4LlmLmVWk",
        thumbnail: "https://img.youtube.com/vi/rv4LlmLmVWk/maxresdefault.jpg",
        duration: "45 mins",
        difficulty: "Intermediate",
        tags: ["Microservices", "Architecture", "Backend"],
        author: "Tech Dummies",
        views: 92000,
        likes: 6800,
        isVerified: true,
    },

    // Behavioral Interviews
    {
        title: "Behavioral Interview Questions and Answers",
        description: "Master the STAR method and learn how to answer common behavioral questions like 'Tell me about yourself' and 'Why should we hire you?'",
        category: "Behavioral",
        type: "video",
        url: "https://www.youtube.com/watch?v=1mHjMNZZvFo",
        thumbnail: "https://img.youtube.com/vi/1mHjMNZZvFo/maxresdefault.jpg",
        duration: "30 mins",
        difficulty: "Beginner",
        tags: ["Behavioral", "STAR Method", "Soft Skills"],
        author: "The Companies Expert",
        views: 67000,
        likes: 4500,
        isVerified: true,
    },
    {
        title: "How to Answer 'Tell Me About Yourself'",
        description: "Perfect your elevator pitch and make a strong first impression in any interview.",
        category: "Behavioral",
        type: "video",
        url: "https://www.youtube.com/watch?v=es7XtrloDIQ",
        thumbnail: "https://img.youtube.com/vi/es7XtrloDIQ/maxresdefault.jpg",
        duration: "15 mins",
        difficulty: "Beginner",
        tags: ["Behavioral", "Introduction", "First Impression"],
        author: "Jeff Su",
        views: 112000,
        likes: 8900,
        isVerified: true,
    },

    // Resume Building
    {
        title: "How to Write a Software Engineer Resume",
        description: "Create an ATS-friendly resume that gets you interviews at top tech companies. Includes templates and examples.",
        category: "Resume",
        type: "video",
        url: "https://www.youtube.com/watch?v=BYUy1yvjHxE",
        thumbnail: "https://img.youtube.com/vi/BYUy1yvjHxE/maxresdefault.jpg",
        duration: "25 mins",
        difficulty: "Beginner",
        tags: ["Resume", "ATS", "Career"],
        author: "Clément Mihailescu",
        views: 89000,
        likes: 6200,
        isVerified: true,
    },
    {
        title: "LinkedIn Profile Optimization Guide",
        description: "Optimize your LinkedIn profile to attract recruiters and increase your chances of getting hired.",
        category: "Resume",
        type: "article",
        url: "https://www.linkedin.com/pulse/linkedin-profile-optimization-guide-career-success/",
        thumbnail: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=800",
        duration: "10 mins read",
        difficulty: "Beginner",
        tags: ["LinkedIn", "Networking", "Personal Branding"],
        author: "LinkedIn Career Team",
        views: 45000,
        likes: 3200,
        isVerified: true,
    },

    // HR Round
    {
        title: "Salary Negotiation Tips",
        description: "Learn how to negotiate your salary effectively and get the compensation you deserve.",
        category: "HR",
        type: "video",
        url: "https://www.youtube.com/watch?v=u9BoG1n1948",
        thumbnail: "https://img.youtube.com/vi/u9BoG1n1948/maxresdefault.jpg",
        duration: "20 mins",
        difficulty: "Intermediate",
        tags: ["Salary", "Negotiation", "HR"],
        author: "Harvard Business Review",
        views: 78000,
        likes: 5600,
        isVerified: true,
    },
    {
        title: "Questions to Ask the Interviewer",
        description: "Impress your interviewer by asking thoughtful questions that show your interest and preparation.",
        category: "HR",
        type: "article",
        url: "https://www.themuse.com/advice/51-interview-questions-you-should-be-asking",
        thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
        duration: "8 mins read",
        difficulty: "Beginner",
        tags: ["HR", "Questions", "Interview Tips"],
        author: "The Muse",
        views: 56000,
        likes: 4100,
        isVerified: true,
    },

    // Aptitude
    {
        title: "Quantitative Aptitude for Placements",
        description: "Master quantitative aptitude with shortcuts, tricks, and practice problems for campus placements.",
        category: "Aptitude",
        type: "video",
        url: "https://www.youtube.com/watch?v=8p68W6Uw8Oo",
        thumbnail: "https://img.youtube.com/vi/8p68W6Uw8Oo/maxresdefault.jpg",
        duration: "1 hour 15 mins",
        difficulty: "Intermediate",
        tags: ["Aptitude", "Quantitative", "Placements"],
        author: "Arun Sharma",
        views: 134000,
        likes: 9200,
        isVerified: true,
    },
    {
        title: "Logical Reasoning Practice Questions",
        description: "Improve your logical reasoning skills with puzzles, patterns, and analytical questions.",
        category: "Aptitude",
        type: "practice",
        url: "https://www.indiabix.com/logical-reasoning/questions-and-answers/",
        thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
        duration: "Self-paced",
        difficulty: "Beginner",
        tags: ["Logical Reasoning", "Puzzles", "Practice"],
        author: "IndiaBIX",
        views: 67000,
        likes: 4800,
        isVerified: true,
    },

    // General Career Advice
    {
        title: "How to Get Your First Developer Job",
        description: "Practical advice for landing your first job as a software developer, from building projects to networking.",
        category: "General",
        type: "video",
        url: "https://www.youtube.com/watch?v=oKGBDJbcvKA",
        thumbnail: "https://img.youtube.com/vi/oKGBDJbcvKA/maxresdefault.jpg",
        duration: "35 mins",
        difficulty: "Beginner",
        tags: ["Career", "First Job", "Advice"],
        author: "Traversy Media",
        views: 98000,
        likes: 7100,
        isVerified: true,
    },
    {
        title: "Mock Interview Practice Platform",
        description: "Practice coding interviews with peers and get real-time feedback on your performance.",
        category: "General",
        type: "practice",
        url: "https://www.pramp.com/",
        thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800",
        duration: "Self-paced",
        difficulty: "Intermediate",
        tags: ["Mock Interview", "Practice", "Peer Learning"],
        author: "Pramp",
        views: 45000,
        likes: 3400,
        isVerified: true,
    },

    // Additional Technical Resources
    {
        title: "SQL Interview Questions",
        description: "Common SQL queries, joins, subqueries, and database design questions asked in interviews.",
        category: "Technical",
        type: "video",
        url: "https://www.youtube.com/watch?v=xiUTqnI6xk8",
        thumbnail: "https://img.youtube.com/vi/xiUTqnI6xk8/maxresdefault.jpg",
        duration: "1 hour",
        difficulty: "Intermediate",
        tags: ["SQL", "Database", "Backend"],
        author: "Programming with Mosh",
        views: 76000,
        likes: 5400,
        isVerified: true,
    },
    {
        title: "Git and GitHub for Beginners",
        description: "Master version control with Git and GitHub - essential skills for any developer.",
        category: "Technical",
        type: "course",
        url: "https://www.youtube.com/watch?v=RGOj5yH7evk",
        thumbnail: "https://img.youtube.com/vi/RGOj5yH7evk/maxresdefault.jpg",
        duration: "1 hour 10 mins",
        difficulty: "Beginner",
        tags: ["Git", "GitHub", "Version Control"],
        author: "freeCodeCamp",
        views: 189000,
        likes: 13000,
        isVerified: true,
    },
    {
        title: "REST API Design Best Practices",
        description: "Learn how to design clean, scalable REST APIs following industry best practices.",
        category: "Technical",
        type: "article",
        url: "https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/",
        thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800",
        duration: "12 mins read",
        difficulty: "Intermediate",
        tags: ["REST API", "Backend", "Design"],
        author: "Stack Overflow",
        views: 54000,
        likes: 3900,
        isVerified: true,
    },
];

async function seedPreparationMaterials() {
    try {
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Define schema
        const PreparationMaterialSchema = new mongoose.Schema({
            title: String,
            description: String,
            category: String,
            type: String,
            url: String,
            thumbnail: String,
            duration: String,
            difficulty: String,
            tags: [String],
            author: String,
            views: Number,
            likes: Number,
            isVerified: Boolean,
        }, { timestamps: true });

        const PreparationMaterial = mongoose.models.PreparationMaterial ||
            mongoose.model('PreparationMaterial', PreparationMaterialSchema);

        // Clear existing materials
        console.log('🗑️  Clearing existing preparation materials...');
        await PreparationMaterial.deleteMany({});

        // Insert new materials
        console.log('📚 Seeding preparation materials...');
        const result = await PreparationMaterial.insertMany(preparationMaterials);

        console.log(`✅ Successfully seeded ${result.length} preparation materials!`);
        console.log('\n📊 Summary:');

        // Count by category
        const categories = {};
        result.forEach(material => {
            categories[material.category] = (categories[material.category] || 0) + 1;
        });

        Object.entries(categories).forEach(([category, count]) => {
            console.log(`   ${category}: ${count} materials`);
        });

        console.log('\n🎉 Database seeding completed successfully!');

    } catch (error) {
        console.error('❌ Error seeding database:', error);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
    }
}

// Run the seed function
seedPreparationMaterials();
