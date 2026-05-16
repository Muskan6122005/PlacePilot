# PlacePilot - Placement Preparation Platform

PlacePilot is a modern full-stack AI-powered placement preparation and tracking platform.

## Live Demo: https://placepilot-e3b1c.web.app

## Features
- **Authentication**: Secure login/signup using Firebase Auth.
- **Dynamic Dashboard**: Activity matrices, daily tracking, progress tracking.
- **DSA Tracker**: Topic-wise DSA roadmaps, external redirects to platforms.
- **Preparation Hub**: Centralized hub for mock interviews, videos, and aptitudes.
- **Notes System**: Firebase-driven CRUD notes system.
- **Resume Builder**: ATS analysis and upload system.
- **Company Preparation**: Detailed paths for top tech companies.
- **Responsive Premium UI**: Dark Academia x Futurism aesthetic built with Tailwind CSS and Framer Motion.

## Technology Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion, React Router DOM, Recharts
- **Backend/DB**: Firebase Authentication, Firestore
- **Styling**: Vanilla TailwindCSS + custom animations

## Setup & Deployment

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Firebase Configuration**
   Replace the placeholder values in `.env` with your actual Firebase project configuration credentials:
   ```env
   VITE_FIREBASE_API_KEY="your-api-key"
   VITE_FIREBASE_AUTH_DOMAIN="your-auth-domain"
   VITE_FIREBASE_PROJECT_ID="your-project-id"
   VITE_FIREBASE_STORAGE_BUCKET="your-storage-bucket"
   VITE_FIREBASE_MESSAGING_SENDER_ID="your-messaging-id"
   VITE_FIREBASE_APP_ID="your-app-id"
   ```

3. **Run Locally**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:5173`

4. **Production Build**
   ```bash
   npm run build
   ```

5. **Deployment (Vercel/Netlify/Firebase)**
   - **Vercel/Netlify**: Connect your GitHub repository, ensure the build command is `npm run build` and output directory is `dist`. Add the environment variables from `.env` to the project settings in the deployment platform.
   - **Firebase Hosting**: Run `firebase init hosting`, select the `dist` folder as the public directory, and deploy using `firebase deploy`.

## Future Scope (Smart Features to Add)
- AI Roadmap Generation (using OpenAI API integration).
- Real-time Notifications system.
- Placement readiness algorithm based on DSA + Aptitude + Core CS marks.
