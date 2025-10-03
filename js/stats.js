document.addEventListener('DOMContentLoaded', function() {
    const stats = getStatistics();
    set('s_totalDonors', stats.totalDonors);
    set('s_totalRequests', stats.totalRequests);
    set('s_fulfilled', stats.fulfilledRequests);

    const users = getUsers().filter(u => u.role === 'Donor');
    const groups = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];
    const counts = groups.map(g => users.filter(u => u.blood === g).length);
    let html = '<table class="table"><thead><tr><th>Group</th><th>Donors</th></tr></thead><tbody>';
    groups.forEach((g, i) => { html += `<tr><td>${g}</td><td>${counts[i]}</td></tr>`; });
    html += '</tbody></table>';
    document.getElementById('donorBreakdown').innerHTML = html;
});

function set(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

