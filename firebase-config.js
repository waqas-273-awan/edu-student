// firebase-config.js
// Central Firebase configuration for standalone survey and admin dashboard.
// Replace the credentials below with the keys of your NEW Firebase project.

const firebaseConfig = {
    apiKey: "AIzaSyA9VjgZMP6J8XSwonuw450WlLrNmAx9Pkg",
    authDomain: "edunest-review.firebaseapp.com",
    projectId: "edunest-review",
    storageBucket: "edunest-review.firebasestorage.app",
    messagingSenderId: "135958327845",
    appId: "1:135958327845:web:5385e961187939f21685cc",
    measurementId: "G-4QD9Q383XG"
};

// Helper to check if keys are configured
function isFirebaseConfigured() {
    return firebaseConfig.apiKey && firebaseConfig.apiKey !== "YOUR_API_KEY";
}
