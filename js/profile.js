document.addEventListener('DOMContentLoaded', function() {
    const user = checkAuth();
    if (!user) return;

    // Populate fields
    setValue('name', user.name || '');
    setValue('email', user.email || '');
    setValue('blood', user.blood || '');
    setValue('phone', user.phone || '');
    setValue('location', user.location || '');
    setValue('role', user.role || '');
    const donorExtras = document.getElementById('donorExtras');
    if (user.role === 'Donor') {
        donorExtras.style.display = 'block';
        document.getElementById('availability').checked = !!user.availability;
        if (user.lastDonation) document.getElementById('lastDonation').value = new Date(user.lastDonation).toISOString().slice(0,10);
    }

    document.getElementById('profileForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const updated = Object.assign({}, user, {
            name: getValue('name').trim(),
            blood: getValue('blood'),
            phone: getValue('phone').trim(),
            location: getValue('location').trim(),
        });
        if (!isValidPhone(updated.phone)) {
            showAlert('alert', 'Please enter a valid 10-digit phone number', 'danger');
            return;
        }
        if (user.role === 'Donor') {
            updated.availability = document.getElementById('availability').checked;
            updated.lastDonation = document.getElementById('lastDonation').value || null;
        }
        const ok = updateUser(updated);
        if (ok) {
            showAlert('alert', 'Profile updated successfully', 'success');
        }
    });
});

function setValue(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value;
}

function getValue(id) {
    const el = document.getElementById(id);
    return el ? el.value : '';
}

