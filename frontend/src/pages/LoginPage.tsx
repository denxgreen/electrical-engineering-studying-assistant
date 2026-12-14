import { useNavigate } from 'react-router'
import { Button } from '../shared/components/Button'
import { Input } from '../shared/components/Input'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  const navigate = useNavigate()

  // No real auth yet: any submission goes straight to the app.
  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Log in using your university account</h1>
      <form
        className={styles.form}
        onSubmit={(e) => {
          e.preventDefault()
          navigate('/')
        }}
      >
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
        <Button type="submit" fullWidth>
          Log in
        </Button>
      </form>
    </div>
  )
}
