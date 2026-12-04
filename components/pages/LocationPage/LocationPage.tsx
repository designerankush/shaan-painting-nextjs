'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import type { LocationData } from '@/data/locationsData';
import { locationImages } from '@/data/locationImages';
import { useQuotePopup } from '@/components/common/QuotePopupProvider/QuotePopupProvider';
import { PHONE_DISPLAY, PHONE_LINK } from '@/lib/constants';
import styles from './LocationPage.module.css';

const paths: Record<string, ReactNode> = {
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
  arrow: <path d="M7 17 17 7M7 7h10v10"/>,
  back: <path d="M19 12H5m7-7-7 7 7 7"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
  quality: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
  clipboard: <><rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/></>,
  roller: <><rect x="2" y="3" width="16" height="7" rx="2"/><path d="M18 6h3v7h-9v4"/><rect x="10" y="17" width="4" height="5" rx="1"/></>,
  home: <path d="m3 10 9-7 9 7v11h-6v-8H9v8H3Z"/>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.7 9.7a16 16 0 0 0 6.6 6.6l1.3-1.3a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z"/>,
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function LocationPage({ data }: { data: LocationData }) {
  const { openQuotePopup } = useQuotePopup();
  const services = [
    { title: 'Interior Painting', icon: 'roller', image: locationImages.interior, alt: 'Interior painting project by Shaan Painting', text: data.interior, items: ['Walls & ceilings', 'Doors & trims', 'Bedrooms & living areas', 'Complete interior repaints'] },
    { title: 'Exterior Painting', icon: 'home', image: locationImages.exterior, alt: 'Painted exterior and verandah by Shaan Painting', text: data.exterior, items: ['Exterior walls', 'Weatherboard restoration', 'Fences & timber', 'Decks & verandahs'] },
  ];
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <p className={styles.label}><Icon name="pin" size={17}/>{data.town}, Victoria</p>
              <h1>{data.h1.slice(0, -data.town.length)}<span>{data.town}.</span></h1>
              <p className={styles.heroText}>{data.heroDescription}</p>
              <div className={styles.actions}>
                <button type="button" className={styles.primary} onClick={openQuotePopup}>Get a Free Quote <Icon name="arrow"/></button>
                <a className={styles.phone} href={PHONE_LINK}><Icon name="phone"/>{PHONE_DISPLAY}</a>
              </div>
            </div>
            <div className={styles.heroImage}>
              <Image src={locationImages.hero} alt="Exterior painting project by Shaan Painting" fill priority sizes="(max-width: 768px) 100vw, 50vw"/>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.navigation}>
        <div className="container">
          <div className={styles.navInner}>
            <Link className={styles.back} href="/"><Icon name="back" size={17}/> Back to Homepage</Link>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Painters {data.town}</span></nav>
          </div>
        </div>
      </div>
      <section className={styles.content}>
        <div className="container">
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Your local painting specialists</p>
            <h2>Quality Painting. <span>Local Expertise.</span></h2>
            <p>{data.introduction}</p>
          </div>
          <div className={styles.services}>
            {services.map(service => <article className={styles.card} key={service.title}>
              <div className={styles.serviceImage}><Image src={service.image} alt={service.alt} fill sizes="(max-width: 768px) 100vw, 50vw"/></div>
              <div className={styles.cardBody}>
                <h2><span className={styles.serviceIcon}><Icon name={service.icon} size={24}/></span>{service.title} in {data.town}</h2>
                <p>{service.text}</p>
                <ul>{service.items.map(item => <li key={item}><Icon name="check" size={16}/>{item}</li>)}</ul>
                <button type="button" className={styles.textButton} onClick={openQuotePopup}>Get a Free Quote <Icon name="arrow"/></button>
              </div>
            </article>)}
          </div>
        </div>
      </section>
      <section className={styles.trust} aria-label="Why choose Shaan Painting">
        <div className="container">
          <div className={styles.trustGrid}>
            {[['shield','Fully Insured','Complete peace of mind'],['quality','Quality Workmanship','Attention to every detail'],['clipboard','Free On-Site Quotes','No obligation']].map(([icon,title,desc]) => <div className={styles.trustItem} key={title}><span className={styles.trustIcon}><Icon name={icon} size={28}/></span><div><h3>{title}</h3><p>{desc}</p></div></div>)}
          </div>
        </div>
      </section>
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaBox}>
            <div><p className={styles.label}>Free on-site quotation</p><h2>Ready to transform your home?</h2><p className={styles.heroText}>Speak with your local {data.town} painting specialists today.</p></div>
            <div className={styles.ctaActions}>
              <a className={styles.ctaPhone} href={PHONE_LINK}><span className={styles.phoneIcon}><Icon name="phone" size={24}/></span><span><small>Call us directly</small><strong>{PHONE_DISPLAY}</strong></span></a>
              <button className={styles.primary} type="button" onClick={openQuotePopup}>Get a Free Quote <Icon name="arrow"/></button>
              <small className={styles.ctaNote}>No obligation · Free site visit</small>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
