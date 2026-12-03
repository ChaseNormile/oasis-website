import { useEffect, useState } from 'react';
import { site } from './siteConfig';

function Icon({ name, size = 22 }) {
  const icons = {
    arrow: <><path d="M4 12h15" /><path d="m13 6 6 6-6 6" /></>,
    external: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
    phone: <><path d="M22 16.7v3a2 2 0 0 1-2.2 2A19.5 19.5 0 0 1 2.3 4.2 2 2 0 0 1 4.3 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.9L7.5 10a16 16 0 0 0 6.5 6.5l1.4-1.7a2 2 0 0 1 1.9-.6l3 .5a2 2 0 0 1 1.7 2Z" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    fax: <><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 15h12v7H6zM17.5 12.5h.01" /></>,
    camera: <><rect x="2" y="5" width="20" height="16" rx="3" /><path d="M8 5l1.5-2h5L16 5" /><circle cx="12" cy="13" r="4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 22c0-4.4 3.6-8 8-8s8 3.6 8 8" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="M5 5 19 19M19 5 5 19" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name] || icons.heart}
    </svg>
  );
}

function AppointmentButton({ light = false, compact = false }) {
  const className = `button ${light ? 'button-light' : 'button-primary'} ${compact ? 'button-compact' : ''}`;
  if (!site.appointmentUrl) {
    return <button className={`${className} button-disabled`} type="button" disabled title="Add the scheduling URL in src/siteConfig.js">{site.appointmentLabel} <Icon name="external" size={17} /></button>;
  }
  return (
    <a className={className} href={site.appointmentUrl} target="_blank" rel="noopener noreferrer">
      {site.appointmentLabel} <Icon name="external" size={17} />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function NewPatientCallout({ light = false }) {
  return (
    <p className={`new-patient-callout ${light ? 'new-patient-callout-light' : ''}`}>
      {site.newPatientMessage}{' '}
      {site.phoneHref ? <a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a> : <strong>{site.phoneDisplay}</strong>}
    </p>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onEscape = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, []);

  const links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Our Providers', '#providers'],
    ['Hours & Contact', '#contact'],
  ];
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home" onClick={() => setOpen(false)}>
            <span className="brand-name"><strong>{site.practiceName}</strong><small>{site.practiceType}</small></span>
          </a>
          <nav className={`site-nav ${open ? 'site-nav-open' : ''}`} aria-label="Main navigation" id="site-navigation">
            {links.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
            <div className="nav-mobile-booking"><AppointmentButton compact /></div>
          </nav>
          <button className="menu-toggle" type="button" aria-controls="site-navigation" aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={25} /></button>
        </div>
      </header>
    </>
  );
}

function BuildingPhoto() {
  return (
    <div className={`building-photo ${!site.buildingImage ? 'building-placeholder' : ''}`}>
      {site.buildingImage ? (
        <img src={site.buildingImage} alt={site.buildingImageAlt} fetchPriority="high" />
      ) : (
        <div className="building-photo-empty" role="img" aria-label="Placeholder for a photograph of the office building">
          <span className="photo-icon"><Icon name="camera" size={37} /></span>
          <strong>Your office building</strong>
          <span>Add your exterior photograph here</span>
        </div>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-anchor" id="home" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-rule" /> {site.heroEyebrow}</div>
          <h1 id="hero-heading">{site.heroTitle}</h1>
          <p className="hero-intro">{site.heroDescription}</p>
          <div className="hero-actions"><AppointmentButton /><a className="inline-link" href="#providers">Meet our providers <Icon name="arrow" size={17} /></a></div>
          <NewPatientCallout />
          {!site.appointmentUrl && <p className="setup-note">Preview only: add the booking URL in <code>src/siteConfig.js</code> to activate the button.</p>}
        </div>
        <BuildingPhoto />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section section-anchor about-section" id="about" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div>
          <span className="section-label">ABOUT OUR PRACTICE</span>
          <h2 id="about-heading">{site.aboutHeading}</h2>
        </div>
        <div className="about-right">
          <p>{site.aboutDescription}</p>
          <div className="about-note"><span className="about-note-icon"><Icon name="check" size={20} /></span><span>{site.aboutHighlight}</span></div>
        </div>
      </div>
    </section>
  );
}

function ProviderImage({ provider, className = '' }) {
  return (
    <div className={`provider-image ${className}`}>
      {provider.image ? <img src={provider.image} alt={`Headshot of ${provider.name}`} loading="lazy" /> : (
        <div className="provider-placeholder" role="img" aria-label={`Headshot placeholder for ${provider.name}`}>
          <span className="silhouette"><Icon name="user" size={76} /></span>
          <span>Provider headshot</span>
        </div>
      )}
    </div>
  );
}

function Providers() {
  // The physician is featured first. If you're upgrading from an older
  // siteConfig.js without roles, the first provider is used as a fallback.
  const physician = site.providers.find((provider) => provider.role === 'physician') || site.providers[0];
  const nursePractitioners = site.providers.filter((provider) => provider !== physician);

  return (
    <section className="section section-anchor providers-section" id="providers" aria-labelledby="providers-heading">
      <div className="container">
        <div className="section-heading">
          <div><span className="section-label">MEET THE TEAM</span><h2 id="providers-heading">The people behind your care.</h2></div>
        </div>

        {physician && (
          <article className="physician-feature" aria-labelledby="physician-name">
            <div className="physician-photo"><ProviderImage provider={physician} className="provider-image-featured" /></div>
            <div className="physician-info">
              <span className="section-label">MEET OUR PHYSICIAN</span>
              <h3 id="physician-name">{physician.name}</h3>
              <span className="physician-title">{physician.title}</span>
              <span className="physician-divider" aria-hidden="true" />
              <p>{physician.bio}</p>
            </div>
          </article>
        )}

        {nursePractitioners.length > 0 && (
          <div className="nurse-practitioners">
            <div className="nurse-practitioners-heading">
              <div><span className="section-label">MORE OF OUR CARE TEAM</span><h3>Meet our nurse practitioners.</h3></div>
            </div>
            <div className="provider-grid">
              {nursePractitioners.map((provider, i) => (
                <article className="provider-card" key={`${provider.name}-${i}`}>
                  <ProviderImage provider={provider} />
                  <div className="provider-info"><h4>{provider.name}</h4><span className="provider-title">{provider.title}</span><p>{provider.bio}</p></div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section section-anchor contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-heading"><div><span className="section-label">PLAN YOUR VISIT</span><h2 id="contact-heading">Hours & contact information.</h2></div></div>
        <div className="contact-layout">
          <article className="info-card hours-card">
            <div className="card-label"><Icon name="clock" size={23} /><h3>Office Hours</h3></div>
            <div className="hours-table">{site.hours.map(({ day, time }) => <div className="hours-entry" key={day}><span>{day}</span><span>{time}</span></div>)}</div>
            <p className="card-footnote">Hours may vary on holidays. Please contact our office to confirm.</p>
          </article>
          <div className="right-info-stack">
            <article className="info-card phone-card"><div className="card-label"><Icon name="phone" size={23} /><h3>Phone & Fax</h3></div><div className="contact-details"><span>PHONE</span>{site.phoneHref ? <a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a> : <strong>{site.phoneDisplay}</strong>}<span>FAX</span><strong>{site.faxDisplay}</strong></div></article>
            <article className="info-card location-card"><div className="card-label"><Icon name="pin" size={23} /><h3>Our Location</h3></div><p>{site.addressLine1}<br />{site.addressLine2}</p>{site.mapsUrl && <a className="inline-link" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions <Icon name="external" size={16} /></a>}</article>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingStrip() {
  return (
    <section className="booking-strip" aria-label="Appointment scheduling">
      <div className="container booking-inner"><div><span className="section-label section-label-light">WE LOOK FORWARD TO SEEING YOU</span><h2>Ready to schedule a visit?</h2><p>Existing patients can schedule online.</p><NewPatientCallout light /></div><AppointmentButton light /></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner"><div><a className="brand" href="#home"><span className="brand-name"><strong>{site.practiceName}</strong><small>{site.practiceType}</small></span></a></div><div className="footer-nav"><a href="#about">About</a><a href="#providers">Providers</a><a href="#contact">Hours & Contact</a></div></div>
    </footer>
  );
}

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Hero /><About /><Providers /><Contact /><BookingStrip /></main><Footer /></>;
}
