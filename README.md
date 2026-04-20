# SmartSpend

SmartSpend is a modern, responsive personal finance tracking web application built with React, Vite, Tailwind CSS, and Firebase. It helps users manage their finances, track expenses, visualize spending patterns, and maintain better budgeting habits.

## 🚀 Features

- **User Authentication**: Secure sign-up, log-in, and profile management powered by Firebase Auth.
- **Interactive Dashboard**: A comprehensive overview of your financial health, featuring interactive charts and balance summaries.
- **Transaction Management**: Easily add, edit, or delete income and expense transactions (CRUD operations).
- **Budget Tracking**: Set budget limits and track your progress visually.
- **AI Insights**: Intelligent financial insights based on your spending habits.
- **Dark/Light Mode**: Full theme customization to suit your visual preferences.
- **Admin Panel**: Dedicated administrative access for managing users and system-wide settings.
- **Responsive Design**: Polished UI built with Tailwind CSS that works seamlessly across desktop and mobile devices.

## 🛠️ Technology Stack

- **Frontend**: React.js (Vite), JavaScript (ES10+)
- **Styling**: Tailwind CSS
- **Backend & Database**: Firebase Authentication, Cloud Firestore
- **State Management**: React Context API
- **Routing**: React Router DOM
- **Charts**: Recharts (or similar charting library)

## 💻 Getting Started

### Prerequisites

Make sure you have Node.js and npm installed on your machine.

### Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/YourUsername/finance-app.git
   cd finance-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Firebase Configuration**:
   - Create a project on [Firebase Console](https://console.firebase.google.com/).
   - Enable **Authentication** (Email/Password) and **Firestore Database**.
   - Copy your Firebase configuration.
   - Create a `.env` file in the root directory and add your Firebase keys:
     ```env
     VITE_FIREBASE_API_KEY=your_api_key
     VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
     VITE_FIREBASE_PROJECT_ID=your_project_id
     VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
     VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
     VITE_FIREBASE_APP_ID=your_app_id
     ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and visit `http://localhost:5173` to see the app in action!

## 📦 Deployment

This project is configured and ready to be deployed to platforms like **Vercel** or **Netlify**. Ensure that you add all your `.env` variables to your host's environment settings before deploying.

## 📄 License

This project is licensed under the MIT License.
