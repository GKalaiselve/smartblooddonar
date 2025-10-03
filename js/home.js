// Home page specific JavaScript

// Quick search functionality
function quickSearch() {
    const bloodGroup = document.getElementById('searchBlood').value;
    const location = document.getElementById('searchLocation').value.trim();
    const resultsDiv = document.getElementById('searchResults');
    
    if (!bloodGroup && !location) {
        showAlert('searchResults', 'Please select a blood group or enter a location', 'danger');
        resultsDiv.innerHTML = '<div class="alert alert-danger">Please select a blood group or enter a location</div>';
        return;
    }
    
    const users = getUsers();
    let donors = users.filter(u => u.role === 'Donor' && u.availability);
    
    if (bloodGroup) {
        donors = donors.filter(d => d.blood === bloodGroup);
    }
    
    if (location) {
        donors = donors.filter(d => d.location.toLowerCase().includes(location.toLowerCase()));
    }
    
    displaySearchResults(donors);
}

// Display search results
function displaySearchResults(donors) {
    const resultsDiv = document.getElementById('searchResults');
    
    if (donors.length === 0) {
        resultsDiv.innerHTML = `
            <div class="alert alert-warning">
                <i class="fas fa-info-circle"></i> No donors found matching your criteria. Please try different search parameters.
            </div>
        `;
        return;
    }
    
    let html = `<h3 style="margin-bottom: 1rem; color: var(--black);">Found ${donors.length} donor(s)</h3>`;
    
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
                    ${!getCurrentUser() ? '<p style="margin-top: 0.5rem; font-size: 0.9rem; color: #666;">Login to request blood</p>' : ''}
                </div>
            </div>
        `;
    });
    
    resultsDiv.innerHTML = html;
}

// Update statistics on home page
function updateHomeStatistics() {
    const stats = getStatistics();
    
    animateCounter('totalDonors', stats.totalDonors);
    animateCounter('totalRequests', stats.totalRequests);
    animateCounter('fulfilledRequests', stats.fulfilledRequests);
    animateCounter('livesSaved', stats.livesSaved);
}

// Animate counter
function animateCounter(elementId, target) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
}

// Initialize home page
document.addEventListener('DOMContentLoaded', function() {
    updateHomeStatistics();
});
