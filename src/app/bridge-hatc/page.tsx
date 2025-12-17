import Head from 'next/head'
import Script from 'next/script'

export default function BridgeHATC() {
  return (
    <>
      <Head>
        <title>Bridge Page - HATC</title>
        <link rel="stylesheet" href="/assets/css/style.css" />
      </Head>
      <Script src="/assets/js/funnel.js" strategy="afterInteractive" />
      <main className="bridge-page">
        <header>
          <h1>Your Gateway to the High Altitude Training Centre</h1>
        </header>
        <section className="summary">
          <p>Discover world-class training facilities in Iten, Kenya, where champions are made. The High Altitude Training Centre offers unparalleled training environments, comfortable accommodation, and exceptional dining experiences.</p>
        </section>
        <section className="benefits">
          <ul>
            <li>State-of-the-art track and field facilities optimized for high-altitude performance.</li>
            <li>Luxury accommodation with all amenities for focused training.</li>
            <li>Nutritionally balanced meals prepared by expert chefs to fuel your athletic journey.</li>
          </ul>
        </section>
        <section className="images">
          <img src="https://via.placeholder.com/400x300?text=HATC+Facilities" alt="High Altitude Training Centre facilities" loading="lazy" />
          <img src="https://via.placeholder.com/400x300?text=HATC+Accommodation" alt="High Altitude Training Centre accommodation" loading="lazy" />
          <img src="https://via.placeholder.com/400x300?text=HATC+Restaurant" alt="High Altitude Training Centre restaurant" loading="lazy" />
        </section>
        <section className="cta-section">
          <a href="https://hatc-iten.com/?utm_source=iten-experience&utm_medium=homepage_funnel&utm_campaign=HATC_funnel" target="_blank" rel="noopener noreferrer" className="cta-button" data-tracking="bridge_to_hatc_click" aria-label="Book now at High Altitude Training Centre">Book Now</a>
        </section>
      </main>
    </>
  )
}
