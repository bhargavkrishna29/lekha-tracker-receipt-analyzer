import { Anek_Kannada } from 'next/font/google';
import Link from 'next/link';
import { HostBusiness, HostButton } from '@/components/HostBusiness';
import { TownVideo } from '@/components/TownVideo';
import { homeText, type Lang } from '@/lib/homeText';
import styles from '@/app/home.module.css';

const anek = Anek_Kannada({ subsets: ['latin', 'kannada'], axes: ['wdth'], display: 'swap' });

// Photos in public/categories.
const strip = ['restaurants', 'marriage-halls', 'car-rentals', 'shops', 'salons', 'homestays'];

/** The company home page: English at / and Kannada at /kn. The words are in lib/homeText.ts. */
export function CompanyHome({ lang }: { lang: Lang }) {
  const t = homeText[lang];
  return (
    <div className={`${styles.page} ${anek.className}`} lang={lang}>
      <HostBusiness lang={lang}>
        <main>
          <section className={styles.hero}>
            <TownVideo play={t.play} pause={t.pause} />
            <header className={styles.top}>
              <strong lang="en">Bhargav Engineering</strong>
              <nav lang="en">
                <a href="https://tumakuru360.in/">Tumakuru360</a>
                <Link href="/lekha-tracker">Lekha Tracker</Link>
              </nav>
              {lang === 'en'
                ? <Link href="/kn" lang="kn" hrefLang="kn" className={styles.lang}>ಕನ್ನಡ</Link>
                : <Link href="/" lang="en" hrefLang="en" className={styles.lang}>English</Link>}
            </header>
            <div className={styles.intro}>
              <h1>{t.title}</h1>
              <p>{t.intro}</p>
              <HostButton className={styles.cta}>{t.cta}</HostButton>
            </div>
          </section>

          <section className={styles.work} aria-labelledby="work">
            <h2 id="work">{t.work}</h2>
            <div className={styles.row}>
              <h3>{t.advertise}</h3>
              <div>
                <p>{t.advertiseText}</p>
                <a href="https://tumakuru360.in/">{t.advertiseLink}</a>
              </div>
            </div>
            <div className={styles.row}>
              <h3>{t.page}</h3>
              <div>
                <p>{t.pageText}</p>
                <HostButton className={styles.textButton}>{t.pageLink}</HostButton>
              </div>
            </div>
            <div className={styles.row}>
              <h3>{t.lekha}</h3>
              <div>
                <p>{t.lekhaText}</p>
                <Link href="/lekha-tracker">{t.lekhaLink}</Link>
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
                <span className={styles.hostTitle}>{t.host}</span>
                <span className={styles.hostGo}>{t.hostGo}</span>
              </span>
            </HostButton>
          </section>
        </main>

        <footer className={styles.foot}>
          <span lang="en">© {new Date().getFullYear()} Bhargav Engineering</span>
          <a href="mailto:hello@tumakuru360.in">hello@tumakuru360.in</a>
          <a href="https://tumakuru360.in/credits/">{t.credits}</a>
        </footer>
      </HostBusiness>
    </div>
  );
}
