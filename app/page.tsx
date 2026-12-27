import Link from 'next/link';
import styles from './home.module.css';

// Shown at the foot of the page when filled in.
const contactEmail = '';

export default function CompanyHome() {
  return (
    <main className={styles.split}>
      <h1 className={styles.hidden}>Bhargav Engineering. Software for your accounts and your city.</h1>
      <p className={styles.name}>Bhargav Engineering</p>

      <Link href="/lekha-tracker" className={`${styles.half} ${styles.lekha}`}>
        <div className={styles.receipt} aria-hidden="true">
          <p>RECEIPT</p>
          <ul>
            <li><span>Rice, 5 kg</span><span>340</span></li>
            <li><span>Coffee powder</span><span>180</span></li>
            <li><span>Vegetables</span><span>125</span></li>
          </ul>
          <p className={styles.total}><span>Groceries</span><span>₹645</span></p>
        </div>
        <span className={styles.big} aria-hidden="true">Software for<br />your accounts</span>
        <span className={styles.about}>
          <strong>Lekha Tracker</strong>
          Photograph a receipt. It reads the items and tracks your spending.
        </span>
        <span className={styles.go}>Open Lekha Tracker <span aria-hidden="true">→</span></span>
      </Link>

      <a href="https://tumakuru360.in/" className={`${styles.half} ${styles.city}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/devarayanadurga.webp" alt="" />
        <span className={styles.big} aria-hidden="true">and<br />your city.</span>
        <span className={styles.about}>
          <strong>Tumakuru360</strong>
          Find restaurants, marriage halls, car rentals and landmarks in Tumakuru.
        </span>
        <span className={styles.go}>Open Tumakuru360 <span aria-hidden="true">→</span></span>
      </a>

      <footer className={styles.foot}>
        <span>© {new Date().getFullYear()} Bhargav Engineering</span>
        {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
        <span>Photo: <a href="https://commons.wikimedia.org/wiki/File:Devarayanadurga_hills.jpg">Psubhashish</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a></span>
      </footer>
    </main>
  );
}
