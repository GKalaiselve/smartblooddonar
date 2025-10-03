document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('feedbackForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const message = document.getElementById('message').value.trim();
        const rating = parseInt(document.getElementById('rating').value, 10) || 5;
        if (!message) {
            showAlert('alert', 'Message is required.', 'danger');
            return;
        }
        const list = getFeedback();
        list.push({ id: generateId(), name, message, rating, createdAt: new Date().toISOString() });
        saveFeedback(list);
        showAlert('alert', 'Thank you for your feedback!', 'success');
        form.reset();
    });
});

