# HATC Affiliate Funnel

This is a production-ready affiliate funnel for promoting the High Altitude Training Centre (HATC) on iten-experience.com.

## Files Overview

- `homepage-card.html`: Reusable homepage feature card snippet
- `bridge-hatc.html`: Affiliate bridge page
- `assets/css/style.css`: Shared styles for the funnel
- `assets/js/funnel.js`: Tracking logic (GA4 + PHP fallback)
- `track.php`: Server-side tracking fallback
- `clicks.json`: Click counters storage

## Integration

### Homepage Card

Include the feature card HTML snippet in your homepage where you want the HATC promotion to appear:

```html
<!-- Include the card HTML -->
<section class="feature-card" style="background-image: url('path/to/hatc-image.jpg');">
    <div class="overlay">
        <div class="content">
            <h2>Train Where Champions Live: The HATC Experience</h2>
            <a href="/bridge-hatc.html" class="cta-button" data-tracking="home_to_bridge_click" aria-label="Explore the High Altitude Training Centre facilities">Explore the Facilities</a>
        </div>
    </div>
</section>
```

Make sure to link the CSS and JS files:

```html
<link rel="stylesheet" href="/assets/css/style.css">
<script src="/assets/js/funnel.js" defer></script>
```

## Tracking System

The funnel uses a multi-layered tracking approach for reliability:

1. **GA4 Events**: Primary tracking via Google Analytics 4
2. **Console Logging**: Development/debugging fallback
3. **PHP Fallback**: Server-side counters in `clicks.json`

### Events Tracked

- `home_to_bridge_click`: When user clicks from homepage to bridge page
- `bridge_to_hatc_click`: When user clicks from bridge page to HATC website

## Customization

### Images

Replace placeholder images in the HTML files:

- Homepage card: Update the `background-image` URL in the style attribute
- Bridge page: Replace `src` attributes in `<img>` tags with actual HATC images

### Text Content

Edit text directly in the HTML files:

- Headlines and descriptions in `homepage-card.html` and `bridge-hatc.html`
- CTA button text

## Testing

### Local Testing

1. Open `homepage-card.html` in your browser
2. Check browser console for tracking logs
3. Click the CTA button to navigate to bridge page
4. Click "Book Now" to simulate outbound click
5. Verify `clicks.json` updates with incremented counters

### Event Testing

- Open browser developer tools (F12)
- Go to Console tab
- Click tracked elements and look for "Tracking event fired:" messages
- Check Network tab for POST requests to `track.php`

## Deployment

### Safe Deployment Steps

1. **Test Locally**: Ensure all files work in a local environment
2. **Upload Files**: Upload all files to your web server
3. **Set Permissions**: Ensure `track.php` has write permissions for `clicks.json` (usually 755 for PHP, 644 for JSON)
4. **Configure GA4**: Add your GA4 tracking code to pages that include the funnel
5. **Update URLs**: Replace placeholder URLs with actual paths
6. **Test Production**: Test the funnel on your live site

### Security Notes

- `track.php` includes basic validation for allowed events
- File locking prevents race conditions in counter updates
- Only POST requests are allowed for tracking

## Dependencies

- PHP 5.4+ (for server-side tracking)
- GA4 gtag script (optional, falls back gracefully)
- Modern browser with ES6 support

## Support

For issues or questions, ensure:

- PHP is enabled on your server
- File permissions are set correctly
- GA4 is properly configured if using analytics
