import { AppShell } from '@ui/layouts/AppShell'

type LabFoundationScreenProps = {
  mainMessage: string | null
  phaseLabel: string
  runtimeStatus: string
  title: string
}

export function LabFoundationScreen({
  mainMessage,
  phaseLabel,
  runtimeStatus,
  title,
}: LabFoundationScreenProps) {
  return (
    <AppShell>
      <div className="lab-foundation">
        <p className="lab-foundation__eyebrow">{phaseLabel}</p>
        <h1>{title}</h1>
        <p className="lab-foundation__lead">
          The lab foundation is ready. This phase keeps the desktop shell lean so
          future parser, AI, and export work can land without another structural rewrite.
        </p>

        <div className="lab-foundation__grid" role="list" aria-label="Foundation checkpoints">
          <section className="lab-foundation__card" role="listitem">
            <h2>Architecture</h2>
            <p>Electron main and preload are separated from renderer app, feature, shared, and UI layers.</p>
          </section>

          <section className="lab-foundation__card" role="listitem">
            <h2>Testing</h2>
            <p>Vitest is configured for logic and unit coverage only, with fixtures ready for ENPS HTM samples.</p>
          </section>

          <section className="lab-foundation__card" role="listitem">
            <h2>Status</h2>
            <p>{runtimeStatus}</p>
            <p>{mainMessage ?? 'Waiting for the Electron main process handshake...'}</p>
          </section>
        </div>
      </div>
    </AppShell>
  )
}
