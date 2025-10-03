document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        if (!isValidEmail(email)) {
            showAlert('alert', 'Please enter a valid email.', 'danger');
            return;
        }
        const messages = JSON.parse(localStorage.getItem('messages') || '[]');
        messages.push({ id: generateId(), name, email, message, createdAt: new Date().toISOString() });
        localStorage.setItem('messages', JSON.stringify(messages));
        showAlert('alert', 'Message sent! We will get back to you.', 'success');
        this.reset();
    });
});

