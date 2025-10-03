document.addEventListener('DOMContentLoaded', function() {
    const user = checkAuth();
    if (!user) return;

    renderHistory(user);
});

function renderHistory(user) {
    const container = document.getElementById('historyContainer');
    const requests = getRequests();

    let list = [];
    if (user.role === 'Receiver') {
        list = requests.filter(r => r.receiver === user.email);
    } else if (user.role === 'Donor') {
        list = requests.filter(r => r.bloodGroup === user.blood && r.location.toLowerCase() === user.location.toLowerCase());
    } else if (user.role === 'Admin') {
        list = requests;
    }

    if (list.length === 0) {
        container.innerHTML = '<div class="alert alert-warning">No history available.</div>';
        return;
    }

    let html = '<table class="table"><thead><tr><th>Patient</th><th>Blood</th><th>Location</th><th>Status</th><th>Date</th></tr></thead><tbody>';
    list.forEach(r => {
        html += `<tr>
            <td>${r.patientName || '-'}</td>
            <td>${r.bloodGroup}</td>
            <td>${r.location}</td>
            <td><span class="badge ${r.status === 'Fulfilled' ? 'badge-success' : 'badge-warning'}">${r.status}</span></td>
            <td>${formatDate(r.createdAt)}</td>
        </tr>`;
    });
    html += '</tbody></table>';
    container.innerHTML = html;
}

