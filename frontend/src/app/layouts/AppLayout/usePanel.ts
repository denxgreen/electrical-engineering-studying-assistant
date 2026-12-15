import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'

export type Panel = 'sidebar' | 'chat'

/** Which overlay panel is open. Navigating or pressing Escape closes it. */
export function usePanel() {
  const { pathname } = useLocation()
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
  const close = () => setOpened(null)

  return { activePanel, toggle, close }
}
