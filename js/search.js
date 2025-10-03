document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (currentUser) {
        const navButtons = document.querySelector('.nav-buttons');
        if (navButtons) {
            navButtons.innerHTML = `<a href="dashboard.html" class="btn btn-outline"><i class=\"fas fa-tachometer-alt\"></i> Dashboard</a><button onclick="logout()" class="btn btn-primary"><i class=\"fas fa-sign-out-alt\"></i> Logout</button>`;
        }
    }
    document.getElementById('btnSearch').addEventListener('click', quickSearch);
});

// Reuse quickSearch and displaySearchResults from home.js if available; fallback implementation
if (typeof quickSearch !== 'function') {
    function quickSearch() {
        const bloodGroup = document.getElementById('searchBlood').value;
        const location = document.getElementById('searchLocation').value.trim();
        const users = getUsers();
        let donors = users.filter(u => u.role === 'Donor' && u.availability);
        if (bloodGroup) donors = donors.filter(d => d.blood === bloodGroup);
        if (location) donors = donors.filter(d => d.location.toLowerCase().includes(location.toLowerCase()));
        displaySearchResults(donors);
    }
}

if (typeof displaySearchResults !== 'function') {
    function displaySearchResults(donors) {
        const resultsDiv = document.getElementById('searchResults');
        if (donors.length === 0) {
            resultsDiv.innerHTML = '<div class="alert alert-warning">No donors found matching your criteria</div>';
            return;
        }
        let html = '';
        donors.forEach(donor => {
            html += `
            <div class="donor-card card-hover">
                <div class="donor-info">
                    <h4><i class="fas fa-user"></i> ${donor.name}</h4>
                    <p><i class="fas fa-map-marker-alt"></i> ${donor.location}</p>
                    <p><i class="fas fa-phone"></i> ${donor.phone}</p>
                    ${donor.lastDonation ? `<p><i class="fas fa-calendar"></i> Last Donation: ${formatDate(donor.lastDonation)}</p>` : ''}
                </div>
                <div>
                    <div class="blood-badge">${donor.blood}</div>
                </div>
            </div>`;
        });
        resultsDiv.innerHTML = html;
    }
}

