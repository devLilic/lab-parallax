import { useId } from 'react'

type ImportRundownPanelProps = {
  importedFileName: string | null
  onImportFile: (file: File) => void | Promise<void>
}

export function ImportRundownPanel({
  importedFileName,
  onImportFile,
}: ImportRundownPanelProps) {
  const inputId = useId()

  return (
    <section className="workspace-card">
      <div className="workspace-card__header">
        <p className="workspace-card__eyebrow">Import</p>
        <h2>Rundown File</h2>
      </div>

      <p className="workspace-card__body">
        Load a single ENPS `HTM` rundown file. The playlist and item details will
        populate immediately after parsing.
      </p>

      <label className="button button--primary" htmlFor={inputId}>
        Import HTM File
      </label>
      <input
        id={inputId}
        accept=".htm,.html,text/html"
        className="sr-only"
        type="file"
        onChange={(event) => {
          const file = event.currentTarget.files?.[0]
          if (!file) {
            return
          }

          void onImportFile(file)
          event.currentTarget.value = ''
        }}
      />

      <p className="workspace-card__meta">
        {importedFileName ? `Current file: ${importedFileName}` : 'No file imported yet.'}
      </p>
    </section>
  )
}
