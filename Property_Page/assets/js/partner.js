// Partner interaction logic

document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.getElementById('ctaButton');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            // currentIntent is globally defined in partner.html's inline script
            if (typeof currentIntent !== 'undefined' && currentIntent) {
                window.showToast(`Initiating partnership process for: ${currentIntent}`);
            } else {
                window.showToast('Please select a partnership intent first.', 'error');
            }
        });
    }

    // Top 'Invest Now' button
    const getStartedBtn = document.getElementById('getStartedBtn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const intentsSection = document.getElementById('intents');
            if(intentsSection) {
                intentsSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Partner inquiry form
    const inquiryForm = document.getElementById('partner-inquiry-form');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.showToast('Your inquiry has been sent. Our team will contact you shortly.');
            inquiryForm.reset();
        });
    }
});
