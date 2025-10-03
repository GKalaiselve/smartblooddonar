// Registration page JavaScript

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const blood = document.getElementById('blood').value;
    const phone = document.getElementById('phone').value.trim();
    const location = document.getElementById('location').value.trim();
    const role = document.getElementById('role').value;
    
    // Validation
    if (!name || !email || !password || !confirmPassword || !blood || !phone || !location || !role) {
        showAlert('alert', 'Please fill in all required fields', 'danger');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('alert', 'Please enter a valid email address', 'danger');
        return;
    }
    
    if (!isValidPhone(phone)) {
        showAlert('alert', 'Please enter a valid 10-digit phone number', 'danger');
        return;
    }
    
    if (password.length < 6) {
        showAlert('alert', 'Password must be at least 6 characters long', 'danger');
        return;
    }
    
    if (password !== confirmPassword) {
        showAlert('alert', 'Passwords do not match', 'danger');
        return;
    }
    
    // Check if email already exists
    const users = getUsers();
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (existingUser) {
        showAlert('alert', 'Email already registered. Please login instead.', 'danger');
        return;
    }
    
    // Create new user
    const newUser = {
        id: generateId(),
        name: name,
        email: email,
        password: password,
        blood: blood,
        phone: phone,
        location: location,
        role: role,
        availability: role === 'Donor' ? true : false,
        lastDonation: null,
        registeredDate: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    
    showAlert('alert', 'Registration successful! Redirecting to login...', 'success');
    
    // Clear form
    document.getElementById('registerForm').reset();
    
    // Redirect to login after 2 seconds
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 2000);
});
