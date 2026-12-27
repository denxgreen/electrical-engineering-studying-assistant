import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { Icon } from '@/shared/components/Icon'
import { IconButton } from '@/shared/components/IconButton'
import { getCurrentUser } from '../data'
import { clearToken } from '@/shared/lib/api'
import { cx } from '@/shared/lib/cx'
import styles from './UserWindow.module.css'

export function UserWindow() {
  const user = getCurrentUser()
  const navigate = useNavigate()
  const menuId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  return (
    <div ref={rootRef} className={styles.window}>
      <div className={styles.info}>
        <Icon name="user" size={48} />
        <div className={styles.text}>
          <span className={cx(styles.name, 'truncate')}>{user.name}</span>
          <span className={styles.role}>{user.role}</span>
        </div>
      </div>
      <IconButton
        icon="more-vertical"
        label="User menu"
        iconSize={24}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => setIsOpen((open) => !open)}
      />
      {isOpen && (
        <div id={menuId} role="menu" className={styles.menu}>
          <button
            type="button"
            role="menuitem"
            className={styles.menuItem}
            onClick={() => {
              clearToken()
              navigate('/login')
            }}
          >
            <Icon name="log-out" />
            Log out
          </button>
        </div>
      )}
    </div>
  )
}
