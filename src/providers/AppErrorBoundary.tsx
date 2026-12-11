import { AiFillBug } from 'react-icons/ai'
import { WiRefresh } from 'react-icons/wi'
import { isChunkLoadError, reloadApp } from 'src/utils/chunkLoadRecovery'

type AppErrorBoundaryProps = {
  error: unknown
  resetError: () => void
}
export const AppErrorBoundary = ({ error, resetError }: AppErrorBoundaryProps) => {
  const needsReload = isChunkLoadError(error)

  return (
    <div className="mx-auto flex h-screen max-w-4xl flex-col items-center justify-center text-text-primary">
      <AiFillBug size={64} />
      <p>
        {needsReload
          ? 'This page needs a refresh.'
          : 'Sorry there was a problem loading this page.'}
      </p>
      <p>
        {needsReload
          ? 'A new version may be available. Reload to continue.'
          : 'Please try again. If the problem continues, reload the page.'}
      </p>
      <button
        className="inline-flex cursor-pointer items-center rounded-2xl border border-card-border bg-card-bg px-4 py-2 text-text-primary"
        onClick={needsReload ? reloadApp : resetError}>
        <WiRefresh size={32} className="align-middle" /> {needsReload ? 'Reload app' : 'Try again'}
      </button>
    </div>
  )
}
