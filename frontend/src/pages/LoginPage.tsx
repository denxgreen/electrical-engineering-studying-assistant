import { useState, type SubmitEvent } from 'react'
import { useNavigate } from 'react-router'
import { login } from '@/features/auth'
import { Button } from '@/shared/components/Button'
import { Input } from '@/shared/components/Input'
import { ApiError } from '@/shared/lib/api'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  const navigate = useNavigate()

  const [error, setError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setError(null)
    setIsPending(true)
    try {
      await login(String(form.get('email')), String(form.get('password')))
      navigate('/')
    } catch (err) {
      setError(
        err instanceof ApiError && err.status === 401
          ? 'Incorrect email or password'
          : "Couldn't log in. Please try again.",
      )
      setIsPending(false)
    }
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Log in using your university account</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.fields}>
          <Input
            type="email"
            name="email"
            placeholder="Email"
            aria-label="Email"
            autoComplete="email"
            required
          />
          <Input
            type="password"
            name="password"
            placeholder="Password"
            aria-label="Password"
            autoComplete="current-password"
            required
          />
        </div>
        {error && (
          <p role="alert" className="text-sm" style={{ color: 'var(--color-text-error)' }}>
            {error}
          </p>
        )}
        <Button type="submit" fullWidth disabled={isPending}>
          Log in
        </Button>
      </form>
    </div>
  )
}
