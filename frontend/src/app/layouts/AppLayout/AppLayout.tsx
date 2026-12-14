import { useEffect, useState } from 'react'
import { Outlet, useLocation, useParams } from 'react-router'
import { ChatWindow } from '../../../features/assistant'
import { Button } from '../../../shared/components/Button'
import { Sidebar } from './Sidebar'
import styles from './AppLayout.module.css'

type Panel = 'sidebar' | 'chat'

export function AppLayout() {
  const { pathname } = useLocation()
  // The assistant chat belongs to a topic, so it only exists on topic routes.
  const { topicId } = useParams()
  // Remember the path the panel was opened on, so navigating closes it
  // without a setState-in-effect.
  const [opened, setOpened] = useState<{ panel: Panel; path: string } | null>(null)
  const activePanel = opened?.path === pathname ? opened.panel : null

  useEffect(() => {
    if (!activePanel) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpened(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [activePanel])

  const toggle = (panel: Panel) =>
    setOpened(activePanel === panel ? null : { panel, path: pathname })

  return (
    <div className={`app-shell${topicId ? '' : ' app-shell--no-chat'}`}>
      <aside
        id="app-sidebar"
        className={[
          'app-shell__sidebar',
          styles.panel,
          styles.sidebar,
          activePanel === 'sidebar' && styles.open,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <Sidebar />
      </aside>

      <main className="app-shell__main">
        <div className={styles.toolbar}>
          <Button
            variant="secondary"
            className={styles.toggleSidebar}
            aria-expanded={activePanel === 'sidebar'}
            aria-controls="app-sidebar"
            onClick={() => toggle('sidebar')}
          >
            Courses
          </Button>
          {topicId && (
            <Button
              variant="secondary"
              className={styles.toggleChat}
              aria-expanded={activePanel === 'chat'}
              aria-controls="app-chat"
              onClick={() => toggle('chat')}
            >
              Assistant
            </Button>
          )}
        </div>
        <Outlet />
      </main>

      {topicId && (
        <aside
          id="app-chat"
          className={[
            'app-shell__aside',
            styles.panel,
            styles.chat,
            activePanel === 'chat' && styles.open,
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <ChatWindow key={topicId} topicId={topicId} />
        </aside>
      )}

      {activePanel && (
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Close panel"
          onClick={() => setOpened(null)}
        />
      )}
    </div>
  )
}
