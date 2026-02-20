# Interview Preparation Materials Feature

## Overview
A comprehensive interview preparation platform integrated into the job portal, providing curated resources including YouTube videos, articles, courses, and practice materials.

## Features Implemented

### 1. **Database Schema** (`src/models/PreparationMaterial.ts`)
- Flexible schema supporting multiple content types
- Categories: Technical, Behavioral, Resume, Coding, System Design, HR, Aptitude, General
- Types: video, article, pdf, course, practice
- Metadata: difficulty levels, tags, views, likes, author info
- Verification system for quality control

### 2. **API Endpoints** (`src/app/api/preparation/route.ts`)
- **GET**: Fetch materials with filtering options
  - Filter by category, type, difficulty
  - Search by title, description, or tags
  - Returns up to 100 materials
- **POST**: Create new materials (admin/recruiter)

### 3. **Preparation Page** (`src/app/preparation/page.tsx`)
- **Beautiful UI** with dark glassmorphism theme
- **Advanced Filtering**:
  - Category chips (8 categories)
  - Type filters (5 types)
  - Difficulty levels (Beginner, Intermediate, Advanced)
  - Real-time search
- **Material Cards** featuring:
  - Thumbnail images
  - Duration badges
  - Category and difficulty tags
  - View and like counts
  - Author information
  - Clickable tags
  - External link buttons
- **Responsive Design**: Grid layout adapting to screen sizes

### 4. **Curated Content** (`seed_preparation.js`)
21 high-quality resources including:

#### Technical Interviews
- JavaScript Interview Questions (freeCodeCamp)
- React Interview Questions (Akshay Saini)
- Python Programming Questions (Programming with Mosh)
- Node.js Interview Questions (Traversy Media)
- SQL Interview Questions
- REST API Design Best Practices

#### Coding Practice
- Data Structures & Algorithms Complete Course
- LeetCode Top Interview Questions (NeetCode)

#### System Design
- System Design Interview Preparation (Gaurav Sen)
- Microservices Architecture Explained

#### Behavioral Interviews
- Behavioral Interview Questions & STAR Method
- How to Answer "Tell Me About Yourself"

#### Resume & Career
- Software Engineer Resume Writing
- LinkedIn Profile Optimization
- Salary Negotiation Tips
- Questions to Ask the Interviewer

#### Aptitude & Practice
- Quantitative Aptitude for Placements
- Logical Reasoning Practice Questions
- Mock Interview Practice Platform

#### General Career Advice
- How to Get Your First Developer Job
- Git and GitHub for Beginners

## Navigation Integration
- Added "Preparation" link to main navbar (desktop)
- Added "Preparation" link to mobile menu
- Accessible to all users (logged in or not)

## How to Use

### For Job Seekers:
1. Click "Preparation" in the navbar
2. Browse all materials or use filters to narrow down
3. Search for specific topics
4. Click on any material card to access the resource
5. Resources open in new tabs (YouTube, articles, practice platforms)

### For Admins/Recruiters:
1. Use the POST API endpoint to add new materials
2. Include all required fields: title, description, category, type, url
3. Optional fields: thumbnail, duration, difficulty, tags, author

## Database Seeding
Run the seed script to populate initial data:
```bash
node seed_preparation.js
```

This will:
- Connect to MongoDB
- Clear existing materials
- Insert 21 curated resources
- Display summary by category

## Technical Stack
- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS with custom glassmorphism
- **Icons**: Lucide React
- **Database**: MongoDB with Mongoose
- **API**: Next.js API Routes

## Future Enhancements
- User bookmarking/favorites
- Progress tracking
- User-submitted resources
- Rating and review system
- Personalized recommendations based on job applications
- Video playback within the app
- Downloadable PDF resources
- Study plans and learning paths
- Community discussions

## File Structure
```
src/
├── models/
│   └── PreparationMaterial.ts
├── app/
│   ├── api/
│   │   └── preparation/
│   │       └── route.ts
│   └── preparation/
│       └── page.tsx
└── components/
    └── shared/
        └── Navbar.tsx (updated)

seed_preparation.js (root)
```

## Color Coding
- **Blue**: Job Seeker role selector, primary actions
- **Purple**: Recruiter role selector, secondary actions
- **Green**: Beginner difficulty
- **Yellow**: Intermediate difficulty
- **Red**: Advanced difficulty
- **Cyan**: Accent colors, highlights

## Responsive Breakpoints
- Mobile: < 768px (single column)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3 columns)

---

**Status**: ✅ Fully Implemented and Seeded
**Last Updated**: 2026-02-11
