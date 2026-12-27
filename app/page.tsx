import { Anek_Kannada } from 'next/font/google';
import Link from 'next/link';
import { HostBusiness, HostButton } from '@/components/HostBusiness';
import { TownVideo } from '@/components/TownVideo';
import styles from './home.module.css';

const anek = Anek_Kannada({ subsets: ['latin', 'kannada'], axes: ['wdth'], display: 'swap' });

// Photos in public/categories.
const strip = ['restaurants', 'marriage-halls', 'car-rentals', 'shops', 'salons', 'homestays'];

export default function CompanyHome() {
  return (
    <div className={`${styles.page} ${anek.className}`}>
      <HostBusiness>
        <main>
          <section className={styles.hero}>
            <TownVideo />
            <header className={styles.top}>
              <strong>Bhargav Engineering</strong>
              <nav>
                <a href="https://tumakuru360.in/">Tumakuru360</a>
                <Link href="/lekha-tracker">Lekha Tracker</Link>
              </nav>
            </header>
            <div className={styles.intro}>
              <h1>We help local businesses get found</h1>
              <p>Bhargav Engineering advertises Tumakuru’s businesses online and builds software with AI agents to handle their everyday work.</p>
              <HostButton className={styles.cta}>Host your business</HostButton>
            </div>
          </section>

          <section className={styles.work} aria-labelledby="work">
            <h2 id="work">What we do</h2>
            <div className={styles.row}>
              <h3>Advertise your business</h3>
              <div>
                <p>Tumakuru360 is our guide to the city. People open it to find restaurants, marriage halls, builders, clinics and shops, next to the landmarks they came to see.</p>
                <a href="https://tumakuru360.in/">Visit Tumakuru360</a>
              </div>
            </div>
            <div className={styles.row}>
              <h3>Give it its own page</h3>
              <div>
                <p>Your photos, prices, timings and phone number, at an address you can print on a board or send on WhatsApp.</p>
                <p className={styles.address}>tumakuru360.in/restaurants/<b>your-name</b></p>
              </div>
            </div>
            <div className={styles.row}>
              <h3>Put AI agents to work</h3>
              <div>
                <p>An agent is software that finishes a job by itself. In Lekha Tracker, you photograph a bill and it does the rest:</p>
                <ol className={styles.agent}>
                  <li>Reads every item</li>
                  <li>Sorts it by type</li>
                  <li>Adds it to your spending</li>
                </ol>
                <Link href="/lekha-tracker">Open Lekha Tracker</Link>
              </div>
            </div>
          </section>

          <section className={styles.hostWrap}>
            <HostButton className={styles.host}>
              <span className={styles.strip} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {strip.map((name) => <img key={name} src={`/categories/${name}.webp`} alt="" loading="lazy" />)}
              </span>
              <span className={styles.hostText}>
                <span className={styles.hostTitle}>Host your business on Tumakuru360</span>
                <span lang="kn">ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ತುಮಕೂರು360 ಗೆ ಸೇರಿಸಿ</span>
                <span className={styles.hostGo}>Fill in the form</span>
              </span>
            </HostButton>
          </section>
        </main>

        <footer className={styles.foot}>
          <span>© {new Date().getFullYear()} Bhargav Engineering</span>
          <a href="mailto:hello@tumakuru360.in">hello@tumakuru360.in</a>
          <a href="https://tumakuru360.in/credits/">Photo credits</a>
        </footer>
      </HostBusiness>
    </div>
  );
}
