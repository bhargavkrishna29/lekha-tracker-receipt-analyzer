import Link from 'next/link';
import styles from './home.module.css';

// Shown at the foot of the page when filled in.
const contactEmail = '';

export default function CompanyHome() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.name}>Bhargav Engineering</p>
        <h1>Software for your accounts and your city.</h1>
      </header>

      <main className={styles.products}>
        <Link href="/lekha-tracker" className={`${styles.product} ${styles.lekha}`}>
          <div className={styles.receipt} aria-hidden="true">
            <p>RECEIPT</p>
            <ul>
              <li><span>Rice, 5 kg</span><span>340</span></li>
              <li><span>Coffee powder</span><span>180</span></li>
              <li><span>Vegetables</span><span>125</span></li>
            </ul>
            <p className={styles.total}><span>Groceries</span><span>₹645</span></p>
          </div>
          <div className={styles.text}>
            <h2>Lekha Tracker</h2>
            <p>Take a photo of a receipt. It reads the items, sorts them and keeps track of your spending.</p>
            <span className={styles.go}>Open Lekha Tracker <span aria-hidden="true">→</span></span>
          </div>
        </Link>

        <a href="https://tumakuru360.in/" className={`${styles.product} ${styles.city}`}>
          <svg viewBox="0 0 96 96" aria-hidden="true" className={styles.ring}>
            <circle cx="48" cy="48" r="39" fill="none" stroke="#38d4b7" strokeWidth="6" strokeDasharray="210 35" transform="rotate(-55 48 48)" />
            <path fill="#fff" d="M48 22c-15 0-24 11-24 24 0 16 24 34 24 34s24-18 24-34c0-13-9-24-24-24Z" />
            <circle cx="48" cy="45" r="9" fill="#11243b" />
          </svg>
          <div className={styles.text}>
            <h2>Tumakuru360</h2>
            <p>Find restaurants, marriage halls, car rentals and landmarks in and around Tumakuru.</p>
            <span className={styles.go}>Open Tumakuru360 <span aria-hidden="true">→</span></span>
          </div>
        </a>
      </main>

      <footer className={styles.foot}>
        <span>© {new Date().getFullYear()} Bhargav Engineering</span>
        {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
      </footer>
    </div>
  );
}
