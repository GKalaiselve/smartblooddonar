// Dashboard logic

document.addEventListener('DOMContentLoaded', function() {
    const user = checkAuth();
    if (!user) return;

    const greeting = document.getElementById('greeting');
    const roleInfo = document.getElementById('roleInfo');
    greeting.textContent = `Welcome, ${user.name}`;
    roleInfo.textContent = `Role: ${user.role}${user.blood ? ' | Blood: ' + user.blood : ''}`;

    const isDonor = user.role === 'Donor';
    document.getElementById('donorActions').style.display = isDonor ? 'block' : 'none';
    document.getElementById('receiverActions').style.display = !isDonor ? 'block' : 'none';

    if (isDonor) {
        const availabilityToggle = document.getElementById('availabilityToggle');
        const lastDonationInput = document.getElementById('lastDonation');
        availabilityToggle.checked = !!user.availability;
        if (user.lastDonation) lastDonationInput.value = new Date(user.lastDonation).toISOString().slice(0,10);

        availabilityToggle.addEventListener('change', function() {
            user.availability = availabilityToggle.checked;
        });

        document.getElementById('saveDonorInfo').addEventListener('click', function() {
            user.lastDonation = lastDonationInput.value || null;
            const ok = updateUser(user);
            if (ok) {
                showAlert('recentActivity', 'Saved donor info successfully', 'success');
                loadRecentActivity();
            }
        });
    }

    renderMyRequests(user);
    loadRecentActivity();
});

function renderMyRequests(user) {
    const container = document.getElementById('myRequests');
    const requests = getRequests();
    let myRequests = [];

    if (user.role === 'Receiver') {
        myRequests = requests.filter(r => r.receiver === user.email);
    } else if (user.role === 'Donor') {
        // Donor sees requests that match their blood and city
        myRequests = requests.filter(r => r.bloodGroup === user.blood && r.location.toLowerCase() === user.location.toLowerCase());
    }

    const total = myRequests.length;
    const fulfilled = myRequests.filter(r => r.status === 'Fulfilled').length;
    const pending = myRequests.filter(r => r.status !== 'Fulfilled').length;
    setText('d_totalRequests', total);
    setText('d_fulfilled', fulfilled);
    setText('d_pending', pending);

    if (myRequests.length === 0) {
        container.innerHTML = '<div class="alert alert-warning">No requests yet.</div>';
        return;
    }

    let html = '<table class="table"><thead><tr><th>Patient</th><th>Blood</th><th>Location</th><th>Status</th><th>Date</th>' + (user.role === 'Admin' ? '<th>Action</th>' : '') + '</tr></thead><tbody>';
    myRequests.forEach(req => {
        html += `<tr>
            <td>${req.patientName || '-'}</td>
            <td>${req.bloodGroup}</td>
            <td>${req.location}</td>
            <td><span class="badge ${req.status === 'Fulfilled' ? 'badge-success' : 'badge-warning'}">${req.status}</span></td>
            <td>${formatDate(req.createdAt)}</td>
        </tr>`;
    });
    html += '</tbody></table>';
    container.innerHTML = html;
}

function loadRecentActivity() {
    const user = getCurrentUser();
    const activity = document.getElementById('recentActivity');
    const requests = getRequests().slice(-5).reverse();
    if (requests.length === 0) {
        activity.textContent = 'No recent activity';
        return;
    }
    let html = '<ul>';
    requests.forEach(r => {
        html += `<li>${formatDate(r.createdAt)} - ${r.bloodGroup} request at ${r.location} (${r.status})</li>`;
    });
    html += '</ul>';
    activity.innerHTML = html;
}

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

