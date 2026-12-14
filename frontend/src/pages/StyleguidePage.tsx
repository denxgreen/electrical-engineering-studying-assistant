import { Button } from '../shared/components/Button'
import { Input } from '../shared/components/Input'

const colors = [
  'bg-page',
  'bg-raised',
  'bg-accent',
  'text-primary',
  'text-secondary',
  'text-tertiary',
  'border-default',
  'border-strong',
  'text-error',
]
const spaces = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16]

export default function StyleguidePage() {
  return (
    <main className="container stack" style={{ '--gap': 'var(--space-10)', paddingBlock: 'var(--space-10)' } as React.CSSProperties}>
      <section className="stack">
        <h1>Persedio styleguide</h1>
        <p className="text-secondary">Temporary page to review the design system.</p>
      </section>

      <section className="stack">
        <h2>Typography</h2>
        <p className="title-page">Title Page 48</p>
        <h2>Heading 24</h2>
        <h3>Subheading 20</h3>
        <p>Body base 16</p>
        <p className="text-sm">Body small 14</p>
        <p className="text-sm text-strong">Body small strong 14</p>
        <code>Code · Roboto Mono 16</code>
      </section>

      <section className="stack">
        <h2>Colors</h2>
        <div className="grid-auto" style={{ '--min': '9rem' } as React.CSSProperties}>
          {colors.map((c) => (
            <div key={c} className="stack" style={{ '--gap': 'var(--space-1-5)' } as React.CSSProperties}>
              <div
                style={{
                  height: 48,
                  borderRadius: 'var(--radius-md)',
                  border: 'var(--border-default)',
                  background: `var(--color-${c})`,
                }}
              />
              <span className="text-sm text-secondary">--color-{c}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="stack">
        <h2>Spacing</h2>
        {spaces.map((s) => (
          <div key={s} className="cluster">
            <span className="text-sm text-secondary" style={{ width: 72 }}>--space-{s}</span>
            <div style={{ width: `var(--space-${s})`, height: 12, background: 'var(--color-bg-accent)' }} />
          </div>
        ))}
      </section>

      <section className="stack">
        <h2>Buttons</h2>
        <div className="cluster">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section className="container container--sm stack" style={{ marginInline: 0 }}>
        <h2>Inputs</h2>
        <Input label="Email" placeholder="Email" />
        <Input label="Password" type="password" hint="At least 8 characters" />
        <Input label="With error" defaultValue="bad@" error="Enter a valid email" />
        <Input label="Disabled" disabled placeholder="Disabled" />
      </section>

      <section className="stack">
        <h2>Surface</h2>
        <div className="surface" style={{ padding: 'var(--space-6)' }}>
          Panel: 1px border, 8px radius.
        </div>
      </section>
    </main>
  )
}
