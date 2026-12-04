'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { locationSlug } from '@/data/locationIndex';
import styles from './AreasWeService.module.css';
import { areasWeServiceContent } from '@/data/siteData';

import { useQuotePopup } from '@/components/common/QuotePopupProvider/QuotePopupProvider';

function LocationIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 5 5" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2-5a8.5 8.5 0 1 1 15-3.5Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.7 9.7a16 16 0 0 0 6.6 6.6l1.3-1.3a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

export default function AreasWeService() {
  const [search, setSearch] = useState('');

  const { openQuotePopup } = useQuotePopup();

  const {
    eyebrow,
    title,
    description,
    searchPlaceholder,
    cta,
    footer,
    towns,
  } = areasWeServiceContent;

  const filteredTowns = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return towns.filter((town) =>
      town.toLowerCase().includes(keyword)
    );
  }, [search, towns]);

  return (
    <section
      className={styles.areasSection}
      id="areas"
    >
      <div className="container">

        {/* Section Header */}
        <div className={styles.sectionHeader}>

          <div className={styles.headingContent}>
            <p className={styles.eyebrow}>
              {eyebrow}
            </p>
            <h2 className={styles.title}>
              {title}
            </h2>
            <p className={styles.description}>
              {description}
            </p>
          </div>

          <div className={styles.headerActions}>

            {/* Search */}
            <div className={styles.searchBox}>
              <SearchIcon />

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder={searchPlaceholder}
                aria-label="Search service areas"
              />
            </div>

            {/* Quote Button */}
            <button
              type="button"
              className={styles.quoteButton}
              onClick={openQuotePopup}
            >
              <QuoteIcon />
              {cta.label}
            </button>

          </div>
        </div>

        {/* Area Information */}
        <div className={styles.regionHeader}>

          <div className={styles.regionTitle}>
            <span className={styles.regionIcon}>
              <LocationIcon />
            </span>

            <div>
              <h3>Traralgon & Gippsland</h3>
              <p>Local painting specialists</p>
            </div>
          </div>

          <span className={styles.areaCount}
            aria-live="polite"
          >
            {search.trim()
              ? `${filteredTowns.length} of ${towns.length} towns`
              : `${towns.length} service areas`}
          </span>

        </div>

        {/* Town Cards */}
        {filteredTowns.length > 0 ? (
          <div className={styles.townsGrid}>

            {filteredTowns.map((town) => (
              <Link
                href={`/location/${locationSlug(town)}`}
                className={styles.townCard}
                key={town}
              >
                <div className={styles.townIcon}>
                  <LocationIcon />
                </div>

                <div className={styles.townContent}>
                  <h3>{town}</h3>

                  <span className={styles.available}>
                    <span className={styles.statusDot} />
                    View Painting Services →
                  </span>
                </div>
              </Link>
            ))}

          </div>
        ) : (
          <div className={styles.emptyState}>
            <SearchIcon />
            <h3>No matching towns found</h3>
            <p>
              Try another town or contact our team.
            </p>
            <button
              type="button"
              onClick={() => setSearch('')}
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Footer CTA */}
        <div className={styles.footer}>

          <div className={styles.footerContent}>
            <strong>{footer.title}</strong>

            <span>{footer.text}</span>
          </div>

          <a
            href={footer.phoneHref}
            className={styles.phoneLink}
          >
            <PhoneIcon />
            {footer.phoneLabel}
          </a>

        </div>

      </div>
    </section>
  );
}