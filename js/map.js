document.addEventListener('DOMContentLoaded', function() {
    const users = getUsers().filter(u => u.role === 'Donor' && u.availability);
    const markersDiv = document.getElementById('markers');
    if (!users.length) {
        markersDiv.innerHTML = '<div class="alert alert-warning">No donors available.</div>';
        return;
    }
    let html = '<ul>';
    users.forEach(u => {
        html += `<li>${u.name} - ${u.blood} (${u.location})</li>`;
    });
    html += '</ul>';
    markersDiv.innerHTML = html;
});

