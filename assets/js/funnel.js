// Funnel Tracking Script
// Handles GA4 events, console logging, and PHP fallback tracking

document.addEventListener('DOMContentLoaded', function() {
    // Select all elements with data-tracking attribute
    const trackableElements = document.querySelectorAll('[data-tracking]');

    trackableElements.forEach(function(element) {
        element.addEventListener('click', function(e) {
            const eventName = element.getAttribute('data-tracking');

            // Fire GA4 event if gtag is available
            if (typeof gtag !== 'undefined') {
                gtag('event', eventName, {
                    'event_category': 'affiliate_funnel',
                    'event_label': 'HATC_funnel'
                });
            }

            // Console logging for development/debugging
            console.log('Tracking event fired:', eventName);

            // PHP fallback: send to track.php via fetch
            fetch('/track.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ event: eventName })
            })
            .then(response => response.json())
            .then(data => console.log('PHP tracking response:', data))
            .catch(error => console.error('PHP tracking failed:', error));
        });
    });
});
