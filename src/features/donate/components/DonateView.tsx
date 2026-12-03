import { useEffect } from 'react'
import { FaCrown } from 'react-icons/fa'
import { TbCheck } from 'react-icons/tb'
import { Button } from 'src/components/Elements'
import { useRemoteConfigStore } from 'src/features/remoteConfig'
import { trackDonationOpen, trackDonationView } from 'src/lib/analytics'
import { getSafeHttpUrl } from 'src/utils/UrlUtils'

type DonateViewProps = {
  setModalOpen: (open: boolean) => void
}

export const DonateView = ({ setModalOpen }: DonateViewProps) => {
  const { paywall } = useRemoteConfigStore()

  useEffect(() => {
    if (paywall?.id) {
      trackDonationView(paywall.id, { source: 'modal' })
    }
  }, [paywall?.id])

  if (!paywall) {
    return null
  }

  const { headerImage, ctaUrl, cta, leadDescription, caption, features } = paywall
  const safeCtaUrl = getSafeHttpUrl(ctaUrl)

  return (
    <div className="flex w-auto max-w-[400px] flex-col overflow-hidden rounded-lg border border-button-bg bg-card-bg">
      <header>
        <img className="w-full rounded-t-lg" src={headerImage} alt="" />
      </header>
      <div className="px-4 pb-4">
        <p className="my-5 text-center text-base leading-6 text-text-primary">{leadDescription}</p>
        <div className="mt-2 text-[15px] text-text-secondary">
          <b>What you get</b>
          <ul className="mt-4 flex list-none flex-col gap-3 pl-0">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3 text-text-secondary">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <TbCheck className="h-4 w-4" />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <Button size="medium" variant="secondary" onClick={() => setModalOpen(false)}>
            Cancel
          </Button>
          <Button
            size="medium"
            variant="primary"
            className="whitespace-nowrap"
            startIcon={<FaCrown />}
            onClick={() => {
              if (!safeCtaUrl) return
              window.open(safeCtaUrl, '_blank', 'noopener,noreferrer')
              trackDonationOpen(paywall.id, { source: 'modal' })
              setModalOpen(false)
            }}
          >
            {cta}
          </Button>
        </div>
        <p className="mb-2 mt-3 text-center text-xs text-text-secondary">{caption}</p>
      </div>
    </div>
  )
}
