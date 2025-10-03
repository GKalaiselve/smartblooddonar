document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('forgotForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value.trim();
        const newPassword = document.getElementById('newPassword').value;
        if (!isValidEmail(email)) {
            showAlert('alert', 'Enter a valid email.', 'danger');
            return;
        }
        if (newPassword.length < 6) {
            showAlert('alert', 'Password must be at least 6 characters.', 'danger');
            return;
        }
        const users = getUsers();
        const idx = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
        if (idx === -1) {
            showAlert('alert', 'No account found with this email.', 'danger');
            return;
        }
        users[idx].password = newPassword;
        saveUsers(users);
        showAlert('alert', 'Password updated. You can now login.', 'success');
        setTimeout(() => { window.location.href = 'login.html'; }, 1200);
    });
});

