// Global utility functions and data management

// Initialize sample data if not exists
function initializeSampleData() {
    if (!localStorage.getItem('users')) {
        const sampleUsers = [
            {
                id: 1,
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                blood: 'A+',
                phone: '9876543210',
                location: 'Mumbai',
                role: 'Donor',
                availability: true,
                lastDonation: '2024-12-01'
            },
            {
                id: 2,
                name: 'Jane Smith',
                email: 'jane@example.com',
                password: 'password123',
                blood: 'O+',
                phone: '9876543211',
                location: 'Delhi',
                role: 'Donor',
                availability: true,
                lastDonation: '2024-11-15'
            },
            {
                id: 3,
                name: 'Mike Johnson',
                email: 'mike@example.com',
                password: 'password123',
                blood: 'B+',
                phone: '9876543212',
                location: 'Mumbai',
                role: 'Receiver',
                availability: false,
                lastDonation: null
            }
        ];
        localStorage.setItem('users', JSON.stringify(sampleUsers));
    }

    if (!localStorage.getItem('requests')) {
        localStorage.setItem('requests', JSON.stringify([]));
    }

    if (!localStorage.getItem('notifications')) {
        localStorage.setItem('notifications', JSON.stringify([]));
    }

    if (!localStorage.getItem('feedback')) {
        localStorage.setItem('feedback', JSON.stringify([]));
    }
}

// Get all users
function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

// Save users
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Get current user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser')) || null;
}

// Set current user
function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Get all requests
function getRequests() {
    return JSON.parse(localStorage.getItem('requests')) || [];
}

// Save requests
function saveRequests(requests) {
    localStorage.setItem('requests', JSON.stringify(requests));
}

// Get notifications
function getNotifications() {
    return JSON.parse(localStorage.getItem('notifications')) || [];
}

// Save notifications
function saveNotifications(notifications) {
    localStorage.setItem('notifications', JSON.stringify(notifications));
}

// Add notification
function addNotification(userId, message, type = 'info') {
    const notifications = getNotifications();
    notifications.push({
        id: Date.now(),
        userId: userId,
        message: message,
        type: type,
        read: false,
        timestamp: new Date().toISOString()
    });
    saveNotifications(notifications);
}

// Get feedback
function getFeedback() {
    return JSON.parse(localStorage.getItem('feedback')) || [];
}

// Save feedback
function saveFeedback(feedback) {
    localStorage.setItem('feedback', JSON.stringify(feedback));
}

// Check if user is logged in
function checkAuth() {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'login.html';
        return null;
    }
    return currentUser;
}

// Format date
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// Show alert message
function showAlert(elementId, message, type = 'success') {
    const alertDiv = document.getElementById(elementId);
    if (alertDiv) {
        alertDiv.className = `alert alert-${type} show`;
        alertDiv.textContent = message;
        setTimeout(() => {
            alertDiv.classList.remove('show');
        }, 5000);
    }
}

// Validate email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate phone
function isValidPhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone);
}

// Get user by email
function getUserByEmail(email) {
    const users = getUsers();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

// Update user in storage
function updateUser(updatedUser) {
    const users = getUsers();
    const index = users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
        users[index] = updatedUser;
        saveUsers(users);
        
        // Update current user if it's the same
        const currentUser = getCurrentUser();
        if (currentUser && currentUser.id === updatedUser.id) {
            setCurrentUser(updatedUser);
        }
        return true;
    }
    return false;
}

// Get statistics
function getStatistics() {
    const users = getUsers();
    const requests = getRequests();
    
    const totalDonors = users.filter(u => u.role === 'Donor').length;
    const totalRequests = requests.length;
    const fulfilledRequests = requests.filter(r => r.status === 'Fulfilled').length;
    const livesSaved = fulfilledRequests;
    
    return {
        totalDonors,
        totalRequests,
        fulfilledRequests,
        livesSaved
    };
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeSampleData();
    
    // Update navbar if user is logged in
    const currentUser = getCurrentUser();
    if (currentUser && document.querySelector('.nav-links')) {
        updateNavbarForLoggedInUser(currentUser);
    }
});

// Update navbar for logged in user
function updateNavbarForLoggedInUser(user) {
    const navButtons = document.querySelector('.nav-buttons');
    if (navButtons) {
        navButtons.innerHTML = `
            <a href="dashboard.html" class="btn btn-outline">
                <i class="fas fa-tachometer-alt"></i> Dashboard
            </a>
            <button onclick="logout()" class="btn btn-primary">
                <i class="fas fa-sign-out-alt"></i> Logout
            </button>
        `;
    }
}

// Generate unique ID
function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}
