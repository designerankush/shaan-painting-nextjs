import Link from 'next/link';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <main className={styles.errorPage}>
      <div className="container">
        <div className={styles.wrapper}>
          <p className={styles.eyebrow}>Error 404</p>

          <h1 className={styles.title}>Oops! We missed a spot.</h1>

          <p className={styles.description}>
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
            Let&apos;s get you back to the right place.
          </p>

          <div className={styles.artwork}>
            <svg
              viewBox="0 0 720 310"
              width="100%"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Animated 404 illustration with painters painting the numbers"
            >
              <defs>
                <linearGradient id="paint" x1="0" y1="0" x2="0.8" y2="1">
                  <stop stopColor="#168ce0" />
                  <stop offset="1" stopColor="#005599" />
                </linearGradient>

                <linearGradient id="wall" x2="0" y2="1">
                  <stop stopColor="#ffffff" />
                  <stop offset="1" stopColor="#e8f3fc" />
                </linearGradient>

                <clipPath id="numbers">
                  <text
                    x="350"
                    y="227"
                    textAnchor="middle"
                    fontFamily="Arial, sans-serif"
                    fontWeight="900"
                    fontSize="245"
                    letterSpacing="-12"
                  >
                    404
                  </text>
                </clipPath>
              </defs>

              <rect width="720" height="310" fill="url(#wall)" />
              <ellipse cx="360" cy="274" rx="289" ry="15" fill="#c8dbe9" opacity=".55" />

              <text
                x="360"
                y="235"
                textAnchor="middle"
                fontFamily="Arial, sans-serif"
                fontWeight="900"
                fontSize="245"
                letterSpacing="-12"
                fill="#b4ccde"
              >
                404
              </text>

              <text
                x="350"
                y="227"
                textAnchor="middle"
                fontFamily="Arial, sans-serif"
                fontWeight="900"
                fontSize="245"
                letterSpacing="-12"
                fill="#d7e8f5"
              >
                404
              </text>

              <g clipPath="url(#numbers)">
                <rect x="90" y="35" width="370" height="220" fill="url(#paint)">
                  <animate
                    attributeName="width"
                    values="370;440;370"
                    dur="7s"
                    repeatCount="indefinite"
                  />
                </rect>
              </g>

              {/* Ladder */}
              <g stroke="#73899a" strokeWidth="5" strokeLinecap="round">
                <path d="M465 105L434 271M492 105L519 271" fill="none" />
                <path d="M460 131H496M455 158H501M450 185H505M445 212H510M440 239H515" strokeWidth="4" />
              </g>

              {/* Painter on ladder */}
              <g>
                <path d="M463 153L454 190M481 153L482 190" stroke="#637d90" strokeWidth="13" strokeLinecap="round" />
                <path d="M454 190h-13M482 190h13" stroke="#1b3347" strokeWidth="9" strokeLinecap="round" />
                <path d="M457 108Q472 100 486 110L487 154H455Z" fill="#ffffff" stroke="#b4c8d8" />
                <path d="M466 110L465 151M480 110L481 151" stroke="#0071c5" strokeWidth="5" />
                <circle cx="472" cy="91" r="15" fill="#d7ab8c" />
                <path d="M455 89Q455 69 473 70Q491 72 491 89Z" fill="#ffffff" stroke="#c5d4df" />
                <path d="M452 89H495" stroke="#0071c5" strokeWidth="4" />
                <path d="M485 118L497 141L485 156" fill="none" stroke="#ffffff" strokeWidth="11" strokeLinecap="round" />

                <g>
                  <path d="M458 119L438 111L419 84" stroke="#ffffff" strokeWidth="11" fill="none" strokeLinecap="round" />
                  <circle cx="419" cy="84" r="5" fill="#d7ab8c" />
                  <path d="M419 84L413 58L388 58L388 46" stroke="#526e83" strokeWidth="3" fill="none" />
                  <rect x="366" y="37" width="46" height="15" rx="5" fill="#0071c5" />
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values="-13 458 119;14 458 119;-13 458 119"
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                </g>
              </g>

              {/* Painter on floor */}
              <g transform="translate(92 153)">
                <circle cx="20" cy="13" r="13" fill="#cfa284" />
                <path d="M6 11Q4 -6 21 -6Q36 -5 37 11Z" fill="white" stroke="#c5d4df" />
                <path d="M3 11H39" stroke="#0071c5" strokeWidth="3" />
                <path d="M7 31Q20 24 34 32L37 70H3Z" fill="white" stroke="#c5d4df" />
                <path d="M13 30V68M29 30V68" stroke="#0071c5" strokeWidth="4" />
                <path d="M10 72L6 109M29 72L36 109" stroke="#607b90" strokeWidth="12" strokeLinecap="round" />
                <path d="M6 109h-12M36 109h12" stroke="#20394d" strokeWidth="8" strokeLinecap="round" />

                <g>
                  <path d="M33 37L48 23L60 2" fill="none" stroke="white" strokeWidth="10" strokeLinecap="round" />
                  <circle cx="60" cy="2" r="4" fill="#cfa284" />
                  <path d="M60 2L65 -27L83 -27L83 -37" stroke="#526e83" strokeWidth="3" fill="none" />
                  <rect x="64" y="-43" width="39" height="12" rx="3" fill="#0071c5" />
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values="-15 33 37;12 33 37;-15 33 37"
                    dur="2.8s"
                    repeatCount="indefinite"
                  />
                </g>

                <path d="M6 36L-7 65" stroke="white" strokeWidth="10" strokeLinecap="round" />
              </g>

              {/* Paint bucket */}
              <g transform="translate(560 238)">
                <path d="M0 0H42L36 35H6Z" fill="#ffffff" stroke="#8da6b9" strokeWidth="1.5" />
                <ellipse cx="21" cy="0" rx="21" ry="6" fill="#0071c5" />
                <path d="M1 5Q21 33 41 5" stroke="#8da6b9" fill="none" strokeWidth="2" />
                <rect x="7" y="13" width="28" height="12" fill="#0071c5" />
              </g>

              <ellipse cx="582" cy="275" rx="33" ry="4" fill="#0071c5" opacity=".2" />
            </svg>
          </div>

          <div className={styles.actions}>
            <Link href="/" className={styles.primaryButton}>
              Back to Homepage
            </Link>

            <Link href="/services" className={styles.secondaryButton}>
              Explore Services
            </Link>
          </div>

          <a href="tel:0451644200" className={styles.phone}>
            0451 644 200
          </a>
        </div>
      </div>
    </main>
  );
}