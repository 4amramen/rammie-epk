import Link from "next/link";
import styles from "./Navigation.module.css";

export default function Navigation() {
  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.link}>
        Home
      </Link>
      <Link href="/the-locals" className={styles.link}>
        The Locals
      </Link>
      <Link href="/the-settings" className={styles.link}>
        The Settings
      </Link>
      <Link href="/contacts" className={styles.link}>
        Contacts
      </Link>
    </nav>
  );
}
