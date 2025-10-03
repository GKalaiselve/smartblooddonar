document.addEventListener('DOMContentLoaded', function() {
    const user = checkAuth();
    if (!user) return;
    renderNotifications(user);
});

function renderNotifications(user) {
    const container = document.getElementById('notificationsContainer');
    let notifications = getNotifications();

    // For donors: show requests matching their blood/location
    if (user.role === 'Donor') {
        const requests = getRequests();
        const matches = requests.filter(r => r.bloodGroup === user.blood && r.location.toLowerCase() === user.location.toLowerCase());
        matches.forEach(m => {
            notifications.push({ id: generateId(), userId: user.id, message: `Request: ${m.bloodGroup} at ${m.location} (${m.status})`, type: 'request', read: false, timestamp: m.createdAt });
        });
    }

    // For receivers: updates on their requests
    if (user.role === 'Receiver') {
        const requests = getRequests().filter(r => r.receiver === user.email);
        requests.forEach(m => {
            notifications.push({ id: generateId(), userId: user.id, message: `Update: ${m.bloodGroup} request is ${m.status}`, type: 'update', read: false, timestamp: m.createdAt });
        });
    }

    // Only show for this user
    notifications = notifications.filter(n => !n.userId || n.userId === user.id);

    if (notifications.length === 0) {
        container.innerHTML = '<div class="alert alert-warning">No notifications yet.</div>';
        return;
    }

    let html = '<ul>';
    notifications.sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp)).forEach(n => {
        html += `<li>${formatDate(n.timestamp)} - ${n.message}</li>`;
    });
    html += '</ul>';
    container.innerHTML = html;
}

