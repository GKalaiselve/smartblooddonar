// Login page JavaScript

// Check if already logged in
if (getCurrentUser()) {
    window.location.href = 'dashboard.html';
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    // Validation
    if (!email || !password) {
        showAlert('alert', 'Please enter both email and password', 'danger');
        return;
    }
    
    // Check for admin login
    if (email === 'admin@smartblood.com' && password === 'admin123') {
        const adminUser = {
            id: 0,
            name: 'Admin',
            email: 'admin@smartblood.com',
            role: 'Admin'
        };
        setCurrentUser(adminUser);
        showAlert('alert', 'Admin login successful! Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = 'admin-dashboard.html';
        }, 1500);
        return;
    }
    
    // Check user credentials
    const users = getUsers();
    const user = users.find(u => 
        u.email.toLowerCase() === email.toLowerCase() && 
        u.password === password
    );
    
    if (user) {
        setCurrentUser(user);
        showAlert('alert', 'Login successful! Redirecting...', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    } else {
        showAlert('alert', 'Invalid email or password', 'danger');
    }
});
