import { Outlet, useParams } from 'react-router'
import { ChatWindow } from '@/features/assistant'
import { Button } from '@/shared/components/Button'
import { cx } from '@/shared/lib/cx'
import { Sidebar } from './Sidebar'
import { usePanel } from './usePanel'
import styles from './AppLayout.module.css'

export function AppLayout() {
  // The assistant chat belongs to a topic, so it only exists on topic routes.
  const { topicId } = useParams()
  const { activePanel, toggle, close } = usePanel()

  return (
    <div className={cx(styles.shell, !topicId && styles.noChat)}>
      <aside
        id="app-sidebar"
        className={cx(styles.sidebar, activePanel === 'sidebar' && styles.open)}
      >
        <Sidebar />
      </aside>

      <main className={styles.main}>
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
        <aside id="app-chat" className={cx(styles.chat, activePanel === 'chat' && styles.open)}>
          <ChatWindow key={topicId} topicId={topicId} />
        </aside>
      )}

      {activePanel && (
        <button type="button" className={styles.backdrop} aria-label="Close panel" onClick={close} />
      )}
    </div>
  )
}
