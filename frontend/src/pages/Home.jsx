
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import HeroCarousel from '../components/HeroCarousel.jsx';
import BannerSlider from '../components/BannerSlider.jsx';
import PipelineCard from '../components/PipelineCard.jsx';
import CoreValues from '../components/CoreValues.jsx';
import BuildGrowSecure from '../components/BuildGrowSecure.jsx';
import { ServiceIcon, ArrowRightIcon } from '../components/Icons.jsx';
import services from '../data/services.js';

export default function Home() {
  const description =
    'Seyon Technologies provides web development, custom software, AI engineering, business automation, cybersecurity, SEO and technology solutions for businesses.';

  return (
    <>
      <Helmet>
        {/* Primary SEO Metadata */}
        <title>
          Seyon Technologies | Software Development, AI & Cybersecurity
        </title>

        <meta
          name="description"
          content={description}
        />

        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://seyontechnologies.com/"
        />

        {/* Open Graph Metadata */}
        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:title"
          content="Seyon Technologies | Software, AI & Cybersecurity Solutions"
        />

        <meta
          property="og:description"
          content={description}
        />

        <meta
          property="og:url"
          content="https://seyontechnologies.com/"
        />

        <meta
          property="og:site_name"
          content="Seyon Technologies"
        />

        <meta
          property="og:image"
          content="https://seyontechnologies.com/logo.png"
        />

        {/* Organization Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Seyon Technologies',
            url: 'https://seyontechnologies.com/',
            logo: 'https://seyontechnologies.com/logo.png',
            description,
            knowsAbout: [
              'Web Development',
              'Software Development',
              'Custom Web Applications',
              'API Development',
              'Artificial Intelligence',
              'AI Engineering',
              'Business Automation',
              'Cybersecurity',
              'Security Operations Center',
              'Vulnerability Assessment and Penetration Testing',
              'Governance Risk and Compliance',
              'SEO'
            ]
          })}
        </script>

        {/* WebSite Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Seyon Technologies',
            url: 'https://seyontechnologies.com/',
            description
          })}
        </script>
      </Helmet>

      {/* Existing Banner */}
      <BannerSlider />

      {/* Existing Hero Section */}
      <section className="hero">
        <div className="hero__grid">
          <HeroCarousel />
          <PipelineCard />
        </div>
      </section>

      {/* Existing Core Values */}
      <CoreValues />

      {/* Services and Capabilities */}
      <section
        className="capabilities"
        aria-labelledby="capabilities-heading"
      >
        <p className="section-eyebrow">What We Do</p>

        <h2
          id="capabilities-heading"
          className="section-heading"
        >
          Software Development, AI, Cybersecurity
          & Digital Solutions
        </h2>

        <p>
          Seyon Technologies delivers web development, custom
          software engineering, AI integration, business automation,
          cybersecurity and digital optimization services to help
          businesses build, grow and secure their digital operations.
        </p>

        <div className="capabilities__grid">
          {services.map((service) => (
            <Link
              to={`/services#${service.slug}`}
              className="capability-card"
              key={service.slug}
              aria-label={`Explore ${service.name} services`}
            >
              <span className="icon-badge" aria-hidden="true">
                <ServiceIcon iconKey={service.icon} />
              </span>

              <h3>{service.name}</h3>

              <p>{service.summary}</p>

              <span className="capability-card__link">
                Learn more{' '}
                <ArrowRightIcon
                  width={15}
                  height={15}
                  strokeWidth={2.2}
                />
              </span>
            </Link>
          ))}
        </div>

        <div className="capabilities__cta">
          <Link to="/services" className="btn btn--primary">
            View All Services
          </Link>
        </div>
      </section>

      {/* Existing Build Grow Secure Section */}
      <BuildGrowSecure />

      {/* Existing Engagement Section */}
      <section
        className="engagement"
        aria-labelledby="engagement-heading"
      >
        <p className="section-eyebrow">How We Work</p>

        <h2
          id="engagement-heading"
          className="section-heading"
        >
          Technology Engineering & Ongoing Business Partnership
        </h2>

        <div className="engagement__grid">
          <div className="engagement__card">
            <h3>Project-Based Engineering</h3>

            <p>
              A defined scope, timeline and budget — ideal for
              web development, custom software applications,
              AI integration, API development, system migrations,
              cybersecurity projects and digital product launches.
            </p>
          </div>

          <div className="engagement__card">
            <h3>Ongoing Engineering Partnership</h3>

            <p>
              Continuous support across software development,
              AI integration, business automation, infrastructure,
              cybersecurity, security improvements and technology
              consulting as your business evolves.
            </p>
          </div>
        </div>

        <div className="engagement__cta">
          <Link to="/contact" className="btn btn--primary">
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
