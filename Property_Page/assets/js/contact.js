// Contact form handling logic
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real application, you would send the form data to a server here.
            // For now, we display a success toast using the global showToast function.
            if (typeof window.showToast === 'function') {
                window.showToast('Your inquiry has been submitted successfully! We will get back to you soon.', 'success');
            } else {
                alert('Your inquiry has been submitted successfully! We will get back to you soon.');
            }
            contactForm.reset();
        });
    }
});
