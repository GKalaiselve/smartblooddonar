document.addEventListener('DOMContentLoaded', function() {
    const user = checkAuth();
    if (!user) return;

    const navButtons = document.querySelector('.nav-buttons');
    if (navButtons) {
        navButtons.innerHTML = `<a href="dashboard.html" class="btn btn-outline"><i class=\"fas fa-tachometer-alt\"></i> Dashboard</a><button onclick=\"logout()\" class=\"btn btn-primary\"><i class=\"fas fa-sign-out-alt\"></i> Logout</button>`;
    }

    const form = document.getElementById('requestForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const patientName = document.getElementById('patientName').value.trim();
        const bloodGroup = document.getElementById('bloodGroup').value;
        const location = document.getElementById('location').value.trim();

        if (!patientName || !bloodGroup || !location) {
            showAlert('alert', 'Please fill in all required fields', 'danger');
            return;
        }

        const requests = getRequests();
        const newRequest = {
            id: generateId(),
            receiver: user.email,
            patientName,
            bloodGroup,
            location,
            status: 'Pending',
            createdAt: new Date().toISOString()
        };
        requests.push(newRequest);
        saveRequests(requests);

        // Notify matching donors
        const users = getUsers();
        users.filter(u => u.role === 'Donor' && u.availability && u.blood === bloodGroup && u.location.toLowerCase() === location.toLowerCase())
             .forEach(d => addNotification(d.id, `New ${bloodGroup} request at ${location}` , 'request'));

        showAlert('alert', 'Request submitted successfully!', 'success');
        form.reset();
        setTimeout(() => { window.location.href = 'history.html'; }, 1200);
    });
});

