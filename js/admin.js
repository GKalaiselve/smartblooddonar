document.addEventListener('DOMContentLoaded', function() {
    const current = getCurrentUser();
    if (!current || current.role !== 'Admin') {
        window.location.href = 'login.html';
        return;
    }
    renderUsers();
    renderRequests();
    renderFeedback();
});

function renderUsers() {
    const users = getUsers();
    let html = '<table class="table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Blood</th><th>Location</th><th>Status</th><th>Actions</th></tr></thead><tbody>';
    users.forEach(u => {
        html += `<tr>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.role}</td>
            <td>${u.blood || '-'}</td>
            <td>${u.location || '-'}</td>
            <td>${u.blocked ? '<span class="badge badge-danger">Blocked</span>' : '<span class="badge badge-success">Active</span>'}</td>
            <td>
                <button class="btn btn-outline" onclick="toggleBlock(${u.id})">${u.blocked ? 'Unblock' : 'Block'}</button>
            </td>
        </tr>`;
    });
    html += '</tbody></table>';
    document.getElementById('usersTable').innerHTML = html;
}

function toggleBlock(userId) {
    const users = getUsers();
    const idx = users.findIndex(u => u.id === userId);
    if (idx !== -1) {
        users[idx].blocked = !users[idx].blocked;
        saveUsers(users);
        renderUsers();
    }
}

function renderRequests() {
    const requests = getRequests();
    let html = '<table class="table"><thead><tr><th>Patient</th><th>Blood</th><th>Location</th><th>Status</th><th>Date</th><th>Action</th></tr></thead><tbody>';
    requests.forEach(r => {
        html += `<tr>
            <td>${r.patientName || '-'}</td>
            <td>${r.bloodGroup}</td>
            <td>${r.location}</td>
            <td>${r.status}</td>
            <td>${formatDate(r.createdAt)}</td>
            <td>
                <select onchange="updateRequestStatus(${r.id}, this.value)" class="form-control">
                    <option ${r.status==='Pending'?'selected':''}>Pending</option>
                    <option ${r.status==='Fulfilled'?'selected':''}>Fulfilled</option>
                    <option ${r.status==='Cancelled'?'selected':''}>Cancelled</option>
                </select>
            </td>
        </tr>`;
    });
    html += '</tbody></table>';
    document.getElementById('requestsTable').innerHTML = html;
}

function updateRequestStatus(requestId, status) {
    const requests = getRequests();
    const idx = requests.findIndex(r => r.id === requestId);
    if (idx !== -1) {
        requests[idx].status = status;
        saveRequests(requests);
        renderRequests();
    }
}

function renderFeedback() {
    const list = getFeedback();
    if (!list.length) {
        document.getElementById('feedbackList').innerHTML = '<div class="alert alert-warning">No feedback yet.</div>';
        return;
    }
    let html = '<ul>';
    list.slice().reverse().forEach(f => {
        html += `<li>${formatDate(f.createdAt)} - ${f.name || 'Anonymous'}: ${f.message}</li>`;
    });
    html += '</ul>';
    document.getElementById('feedbackList').innerHTML = html;
}

