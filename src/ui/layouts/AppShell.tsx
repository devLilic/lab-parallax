import type { PropsWithChildren } from 'react'

type AppShellProps = PropsWithChildren<{
  panelClassName?: string
}>

export function AppShell({ children, panelClassName }: AppShellProps) {
  return (
    <main className="app-shell">
      <div className="app-shell__glow" aria-hidden="true" />
      <section className={panelClassName ?? 'app-shell__panel'}>{children}</section>
    </main>
  )
}
