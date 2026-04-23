/**
 * auth.js - Handles authentication logic for the Loan Calculator System
 */

const AuthService = {
    // Check if user is logged in
    isLoggedIn: () => {
        return localStorage.getItem('userEmail') !== null;
    },

    // Get current user email
    getUserEmail: () => {
        return localStorage.getItem('userEmail');
    },

    // Simulate login
    login: (email, password) => {
        if (email && password) {
            localStorage.setItem('userEmail', email);
            return true;
        }
        return false;
    },

    // Logout
    logout: () => {
        localStorage.clear();
        window.location.href = 'login.html';
    },

    // Redirect if not logged in
    requireAuth: () => {
        if (!AuthService.isLoggedIn()) {
            window.location.href = 'login.html';
        }
    },

    // Update Navbar based on auth state
    updateNavbar: () => {
        const authLink = document.getElementById('auth-link');
        if (authLink) {
            if (AuthService.isLoggedIn()) {
                authLink.innerHTML = '<i class="fas fa-user-circle"></i> Profile';
                authLink.href = 'profile.html';
            } else {
                authLink.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login';
                authLink.href = 'login.html';
            }
        }
    }
};

// Initialize navbar on every page
document.addEventListener('DOMContentLoaded', () => {
    AuthService.updateNavbar();
});
