import { Anek_Kannada } from 'next/font/google';
import Link from 'next/link';
import { RegisterForm } from '@/components/RegisterForm';
import styles from './home.module.css';

const anek = Anek_Kannada({ subsets: ['latin', 'kannada'], display: 'swap' });

export default function CompanyHome() {
  return (
    <div className={`${styles.page} ${anek.className}`}>
      <header className={styles.top}>
        <strong>Bhargav Engineering</strong>
        <nav>
          <a href="https://tumakuru360.in/">Tumakuru360</a>
          <Link href="/lekha-tracker">Lekha Tracker</Link>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <h1>Add your business to Tumakuru360</h1>
          <p lang="kn">ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ತುಮಕೂರು360 ಗೆ ಸೇರಿಸಿ</p>
          <p>People in Tumakuru look there for restaurants, halls, builders, car rentals and more. Register here and we’ll make your page.</p>
          <RegisterForm />
        </section>

        <section className={styles.lekha}>
          <div>
            <h2>Keep track of what your business spends</h2>
            <p>Take a photo of a bill with Lekha Tracker. It reads the items, sorts them and adds up your spending.</p>
            <Link href="/lekha-tracker" className={styles.button}>Open Lekha Tracker</Link>
          </div>
          <div className={styles.receipt} aria-hidden="true">
            <ul>
              <li><span>Rice, 25 kg</span><span>1,450</span></li>
              <li><span>Cooking oil</span><span>780</span></li>
              <li><span>Vegetables</span><span>620</span></li>
            </ul>
            <p><span>Groceries</span><span>₹2,850</span></p>
          </div>
        </section>
      </main>

      <footer className={styles.foot}>
        <span>© {new Date().getFullYear()} Bhargav Engineering</span>
        <a href="mailto:hello@tumakuru360.in">hello@tumakuru360.in</a>
        <a href="https://tumakuru360.in/credits/">Photo credits</a>
      </footer>
    </div>
  );
}
