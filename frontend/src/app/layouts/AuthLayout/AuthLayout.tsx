import { Outlet } from 'react-router'
import { Logo } from '../../../shared/components/Logo'

export function AuthLayout() {
  return (
    <div className="auth-shell">
      <header className="auth-shell__header">
        <Logo />
      </header>
      <main className="auth-shell__main">
        <Outlet />
      </main>
    </div>
  )
}
