import { Outlet } from 'react-router'
import { Logo } from '@/shared/components/Logo'
import styles from './AuthLayout.module.css'

export function AuthLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Logo />
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
