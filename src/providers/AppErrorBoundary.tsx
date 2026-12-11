import { AiFillBug } from 'react-icons/ai'
import { WiRefresh } from 'react-icons/wi'

type AppErrorBoundaryProps = {
  error: unknown
  resetError: () => void
}
export const AppErrorBoundary = ({ error, resetError }: AppErrorBoundaryProps) => {
  return (
    <div className="mx-auto flex h-screen max-w-4xl flex-col items-center justify-center text-text-primary">
      <AiFillBug size={64} />
      <p>Sorry there was a problem loading this page.</p>
      <p>{String(error)}</p>
      <button
        className="inline-flex cursor-pointer items-center rounded-2xl border border-card-border bg-card-bg px-4 py-2 text-text-primary"
        onClick={resetError}>
        <WiRefresh size={32} className="align-middle" /> Try again
      </button>
    </div>
  )
}
