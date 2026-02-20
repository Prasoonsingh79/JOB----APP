# Job Portal App Deployment Guide

## 1. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/job-portal?retryWrites=true&w=majority
NEXTAUTH_SECRET=your-secret-key-at-least-32-chars
NEXTAUTH_URL=http://localhost:3000

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Cloudinary (Optional for Image Uploads)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
```

## 2. Install Dependencies

Run the following command to install all necessary packages:

```bash
npm install
```

## 3. Run Locally

Start the development server:

```bash
npm run dev
```

Visit `http://localhost:3000`.

## 4. Deployment to Vercel

1.  Push your code to a GitHub repository.
2.  Go to [Vercel](https://vercel.com) and sign in.
3.  Click "Add New" -> "Project".
4.  Import your GitHub repository.
5.  In the "Environment Variables" section, add all the variables from your `.env.local`.
    *   **Note**: For `NEXTAUTH_URL`, set it to your Vercel domain (e.g., `https://your-app.vercel.app`) once deployed, or omit it if Vercel handles it automatically (NextAuth v4 often needs it).
6.  Click "Deploy".

## 5. MongoDB Atlas Setup

1.  Create a cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2.  Create a database user and allow your IP (or `0.0.0.0/0` for Vercel).
3.  Get the connection string and paste it into `MONGODB_URI`.

## Features Implemented

*   **Authentication**: Secure login/signup with NextAuth (Credentials + Google support ready).
*   **Roles**: Job Seeker, Recruiter, Admin.
*   **Jobs**: Create, Read, Filter/Search Jobs.
*   **Applications**: Apply to jobs.
*   **Dashboard**: Role-based dashboard views.
*   **Profile**: Basic user profile view.
*   **UI**: Responsive design with Tailwind CSS and Lucide Icons.

## Notes

*   **File Upload**: The structure supports Cloudinary (package included), but you need to implement the upload widget in the UI using `next-cloudinary`'s `CldUploadWidget`.
*   **Email**: For email verification and notifications, integrate `nodemailer` or `Resend` in the API routes.
