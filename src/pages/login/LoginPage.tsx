import { LoginForm } from '../../features/auth/ui/LoginForm';

import styles from './LoginPage.module.scss';

export function LoginPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logo}>F</div>
          <span>Flowdesk</span>
        </div>

        <header className={styles.header}>
          <h1>Welcome back</h1>
          <p>Sign in to continue to your workspace</p>
        </header>

        <section className={styles.formCard}>
          <h2>Sign in</h2>
          <LoginForm />
        </section>

        <footer className={styles.footer}>© 2026 Flowdesk. All rights reserved.</footer>
      </div>
    </main>
  );
}
