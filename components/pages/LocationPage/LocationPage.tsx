'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { LocationData } from '@/data/locationsData';
import { getLocationFaqs } from '@/data/locationFaqs';
import { useQuotePopup } from '@/components/common/QuotePopupProvider/QuotePopupProvider';
import { getLocationFeatures } from '@/data/locationFeatures';
import styles from './LocationPage.module.css';

type IconName =
  | 'check'
  | 'wallet'
  | 'roller'
  | 'quality'
  | 'clipboard'
  | 'phone'
  | 'home'
  | 'arrow'
  | 'back'
  | 'chevron'
  | 'message'
  | 'location';

function Icon({
  name,
  size = 24,
}: {
  name: IconName;
  size?: number;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    check: (
      <path d="m5 12 4 4L19 6" />
    ),

    wallet: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="2" />
        <path d="M3 8V5l14-3v3" />
        <path d="M21 11h-5a2 2 0 0 0 0 4h5" />
        <path d="M17 13h.01" />
      </>
    ),

    roller: (
      <>
        <rect x="3" y="3" width="14" height="6" rx="1" />
        <path d="M17 6h3v7h-8v3" />
        <rect x="10" y="16" width="4" height="6" rx="1" />
      </>
    ),

    quality: (
      <>
        <circle cx="12" cy="9" r="6" />
        <path d="m9 9 2 2 4-4" />
        <path d="m8 14-2 8 6-3 6 3-2-8" />
      </>
    ),

    clipboard: (
      <>
        <rect x="5" y="4" width="14" height="18" rx="2" />
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <path d="m9 13 2 2 5-5" />
      </>
    ),

    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.7 9.7a16 16 0 0 0 6.6 6.6l1.3-1.3a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z" />
    ),

    home: (
      <>
        <path d="m3 10 9-8 9 8" />
        <path d="M5 9v12h14V9" />
        <path d="M9 21v-8h6v8" />
      </>
    ),

    arrow: (
      <>
        <path d="M7 17 17 7" />
        <path d="M7 7h10v10" />
      </>
    ),

    back: (
      <>
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </>
    ),

    chevron: (
      <path d="m9 18 6-6-6-6" />
    ),

    message: (
      <>
        <path d="M21 11a8 8 0 0 1-8 8H8l-5 3 1-6a8 8 0 1 1 17-5Z" />
        <path d="M8 11h.01M12 11h.01M16 11h.01" />
      </>
    ),

    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const trustFeatures: {
  icon: IconName;
  title: string;
  description: string;
}[] = [
    {
      icon: 'wallet',
      title: 'No Deposit Required',
      description:
        'No upfront payment. Pay after completion of the agreed painting work.',
    },
    {
      icon: 'roller',
      title: 'Premium Dulux Paint',
      description:
        'Quality paint products selected to suit your property and its surfaces.',
    },
    {
      icon: 'quality',
      title: '$10M Insurance',
      description:
        'Fully insured for your peace of mind, with public liability coverage throughout your painting project.',
    },
    {
      icon: 'clipboard',
      title: 'Free On-Site Quotes',
      description:
        'Clear quotations based on your property and project requirements.',
    },
  ];

const interiorFeatures = [
  'Walls and ceilings',
  'Doors, trims and skirting boards',
  'Bedrooms and living spaces',
  'Complete interior repaints',
];

const exteriorFeatures = [
  'Exterior walls and cladding',
  'Weatherboards and timber trims',
  'Fences and exterior doors',
  'Decks and verandahs',
];

type LocationImages = {
  hero: string;
  interior: string;
  exterior: string;
};

/*
 * Existing website photographs.
 * Replace these paths if your actual project uses
 * different location photographs.
 */
const defaultImages: LocationImages = {
  hero: '/images/hero/hero-slide3.webp',
  interior: '/images/gallery/gal3.webp',
  exterior: '/images/hero/hero-slide4.webp',
};

type LocationPageProps = {
  data: LocationData;
  images?: LocationImages;
};

export default function LocationPage({
  data,
  images = defaultImages,
}: LocationPageProps) {
  const { openQuotePopup } = useQuotePopup();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const faqs = getLocationFaqs(data.town, data.slug);

  const {
    interior: interiorFeatures,
    exterior: exteriorFeatures,
  } = getLocationFeatures(data.slug);

  const toggleFaq = (index: number) => {
    setActiveFaq((current) =>
      current === index ? null : index
    );
  };

  return (
    <main className={styles.locationPage}>

      {/* ============================
        HERO SECTION
      ============================ */}
      <section className={styles.hero}>
        <div className={`container`}>
          <div className={`div ${styles.heroContainer}`}>

            <div className={styles.heroGrid}>

              <div className={styles.heroContent}>

                <div className={styles.heroEyebrow}>
                  <Icon name="location" size={17} />
                  Your Local {data.town} Painters
                </div>

                <h1 className={styles.heroTitle}>
                  Professional House Painters in{' '}
                  <span>{data.town}</span>
                </h1>

                <p className={styles.heroDescription}>
                  {data.heroDescription}
                </p>

                {/* No Deposit Highlight */}

                <div className={styles.paymentHighlight}>

                  <div className={styles.paymentIcon}>
                    <Icon name="wallet" size={27} />
                  </div>

                  <div className={styles.paymentContent}>
                    <strong>No Deposit Required</strong>
                    <span>Pay After Completion.</span>
                  </div>

                  <div className={styles.paymentCheck}>
                    <Icon name="check" size={20} />
                  </div>

                </div>

                {/* Hero Buttons */}
                <div className={styles.heroActions}>
                  <button
                    type="button"
                    className={styles.primaryButton}
                    onClick={() => openQuotePopup()}
                  >
                    Get a Free Quote
                    <Icon name="arrow" size={18} />
                  </button>
                  <a
                    href="tel:0451644200"
                    className={styles.heroPhone}
                  >
                    <Icon name="phone" size={21} />
                    0451 644 200
                  </a>
                </div>

              </div>

              {/* Hero Photo */}

              <div className={styles.heroImage}>
                <Image
                  src={images.hero}
                  alt={`Professional house painting services in ${data.town}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.heroPhoto}
                />

                <div className={styles.imageOverlay} />

                <div className={styles.imageCaption}>
                  <Icon name="location" size={17} />
                  {data.town} &amp; Surrounding Areas
                </div>

              </div>

            </div>

            {/* Hero Trust Highlights */}
            <div className={styles.heroTrust}>
              <div className={styles.heroTrustItem}>
                <Icon name="roller" size={27} />

                <div>
                  <strong>Premium Dulux Paint</strong>
                  <span>Professional quality products</span>
                </div>
              </div>

              <div className={styles.heroTrustItem}>
                <Icon name="quality" size={27} />
                <div>
                  <strong>Quality Workmanship</strong>
                  <span>Attention to every detail</span>
                </div>
              </div>

              <div className={styles.heroTrustItem}>
                <Icon name="clipboard" size={27} />

                <div>
                  <strong>Free On-Site Quotes</strong>
                  <span>No obligation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================
          BREADCRUMB
      ============================ */}
      <section className={styles.breadcrumbSection}>
        <div className={`container ${styles.breadcrumbInner}`}>

          <Link
            href="/"
            className={styles.backButton}
          >
            <Icon name="back" size={16} />
            Back to Homepage
          </Link>

          <nav
            className={styles.breadcrumb}
            aria-label="Breadcrumb"
          >
            <Link href="/">
              <Icon name="home" size={15} />
              Home
            </Link>
            <Icon name="chevron" size={13} />

            <span aria-current="page">
              Painters {data.town}
            </span>
          </nav>

        </div>
      </section>

      {/* ============================
          INTRODUCTION SECTION
      ============================ */}
      <section className={styles.introSection}>
        <div className="container">

          <div className={styles.introContent}>
            <p className={styles.eyebrow}>
              Your Local Painting Specialists
            </p>
            <h2 className={styles.sectionTitle}>
              Quality Painting.{' '}
              <span>Local Expertise.</span>
            </h2>
            <p className={styles.introText}>
              {data.introduction}
            </p>
            <p className={styles.introText}>
              Choose Shaan Painting for professional surface
              preparation, premium Dulux paint products and
              attention to detail. With clear quotations,
              no upfront deposit and payment after completion,
              we aim to make your painting project in{' '}
              {data.town} straightforward from start to finish.
            </p>

          </div>

          {/* ============================
              INTERIOR / EXTERIOR SERVICES
          ============================ */}
          <div className={styles.serviceGrid}>

            {/* Interior Painting */}
            <article className={styles.serviceCard}>
              <div className={styles.serviceImage}>
                <Image
                  src={images.interior}
                  alt={`Interior painting services in ${data.town}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.servicePhoto}
                />
                <div className={styles.serviceImageLabel}>
                  Interior Painting
                </div>
              </div>

              <div className={styles.serviceContent}>

                <div className={styles.serviceHeading}>

                  <div className={styles.serviceIcon}>
                    <Icon name="roller" size={27} />
                  </div>

                  <h2>
                    Interior Painting in {data.town}
                  </h2>

                </div>

                <p className={styles.serviceDescription}>
                  {data.interior}
                </p>

                <ul className={styles.serviceFeatures}>
                  {interiorFeatures.map((feature) => (
                    <li key={feature}>
                      <span className={styles.featureCheck}>
                        <Icon name="check" size={13} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={styles.serviceLink}
                  onClick={() => openQuotePopup()}
                >
                  Request Interior Painting Quote
                  <Icon name="arrow" size={18} />
                </button>
              </div>

            </article>

            {/* Exterior Painting */}

            <article className={styles.serviceCard}>

              <div className={styles.serviceImage}>
                <Image
                  src={images.exterior}
                  alt={`Exterior painting services in ${data.town}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.servicePhoto}
                />
                <div className={styles.serviceImageLabel}>
                  Exterior Painting
                </div>
              </div>

              <div className={styles.serviceContent}>

                <div className={styles.serviceHeading}>
                  <div className={styles.serviceIcon}>
                    <Icon name="home" size={27} />
                  </div>
                  <h2>
                    Exterior Painting in {data.town}
                  </h2>
                </div>

                <p className={styles.serviceDescription}>
                  {data.exterior}
                </p>

                <ul className={styles.serviceFeatures}>
                  {exteriorFeatures.map((feature) => (
                    <li key={feature}>
                      <span className={styles.featureCheck}>
                        <Icon name="check" size={13} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={styles.serviceLink}
                  onClick={() => openQuotePopup()}
                >
                  Request Exterior Painting Quote
                  <Icon name="arrow" size={18} />
                </button>

              </div>

            </article>

          </div>

        </div>
      </section>

      {/* ============================
          WHY CHOOSE SHAAN PAINTING
      ============================ */}
      <section className={styles.trustSection}>
        <div className="container">

          <div className={styles.trustHeading}>

            <p className={styles.darkEyebrow}>
              The Shaan Painting Difference
            </p>

            <h2>Why Choose Shaan Painting?</h2>

            <p>
              Professional results. Quality products.
              Straightforward service.
            </p>

          </div>

          <div className={styles.trustGrid}>

            {trustFeatures.map((feature) => (
              <article
                className={styles.trustCard}
                key={feature.title}
              >

                <div className={styles.trustIcon}>
                  <Icon name={feature.icon} size={30} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

              </article>
            ))}

          </div>

          {/* Premium Dulux Highlight */}

          <div className={styles.duluxSection}>

            <div className={styles.duluxContent}>
              <h3>
                Premium Paint. Exceptional Finish.
              </h3>
              <p>
                We use premium Dulux paint products,
                selecting suitable coatings for interior
                and exterior surfaces to achieve attractive,
                durable finishes.
              </p>
            </div>

            <div className={styles.duluxIcon}>
              <Icon name="roller" size={45} />
            </div>

          </div>

        </div>
      </section>

      {/* ============================
          LOCATION SPECIFIC FAQ
      ============================ */}
      <section className={styles.faqSection}>
        <div className={`container ${styles.faqGrid}`}>

          {/* Left Sidebar */}

          <div className={styles.faqSidebar}>

            <p className={styles.eyebrow}>
              Help &amp; Information
            </p>

            <h2 className={styles.faqTitle}>
              Frequently Asked{' '}
              <span>Questions.</span>
            </h2>

            <p className={styles.faqIntro}>
              Everything you need to know before starting
              your painting project in {data.town}.
            </p>

            {/* Contact Panel */}

            <div className={styles.faqContact}>

              <div className={styles.contactPattern} />

              <div className={styles.contactIcon}>
                <Icon name="message" size={26} />
              </div>

              <h3>Still have a question?</h3>

              <p>
                Speak directly with our friendly painting
                team to discuss your project.
              </p>

              <div className={styles.contactDivider} />

              <a
                href="tel:0451644200"
                className={styles.contactPhone}
              >

                <Icon name="phone" size={24} />

                <div>
                  <span>Call us today</span>
                  <strong>0451 644 200</strong>
                </div>

              </a>

              <button
                type="button"
                className={styles.faqQuoteButton}
                onClick={() => openQuotePopup()}
              >
                Get a Free Quote
                <Icon name="arrow" size={18} />
              </button>

            </div>

            <div className={styles.faqNote}>
              <Icon name="check" size={17} />
              No deposit. Free quotation. No obligation.
            </div>

          </div>

          {/* Right Accordion */}

          <div className={styles.faqList}>

            {faqs.map((faq, index) => {

              const isOpen = activeFaq === index;
              const questionId = `faq-question-${data.slug}-${index}`;
              const answerId = `faq-answer-${data.slug}-${index}`;

              return (
                <article
                  key={faq.question}
                  className={`${styles.faqItem} ${isOpen ? styles.faqActive : ''
                    }`}
                >

                  <h3 className={styles.faqQuestionHeading}>

                    <button
                      type="button"
                      id={questionId}
                      className={styles.faqQuestion}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleFaq(index)}
                    >

                      <span className={styles.faqNumber}>
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className={styles.faqQuestionText}>
                        {faq.question}
                      </span>

                      <span className={styles.faqToggle}>
                        <span />
                        <span />
                      </span>

                    </button>

                  </h3>

                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    aria-hidden={!isOpen}
                    className={styles.faqAnswerWrap}
                  >

                    <div className={styles.faqAnswerInner}>

                      <div className={styles.faqAnswer}>
                        <p>{faq.answer}</p>
                      </div>

                    </div>

                  </div>

                </article>
              );
            })}

          </div>

        </div>
      </section>

    </main>
  );
}