import { useEffect } from 'react'
import { FaCrown } from 'react-icons/fa'
import { TbCheck } from 'react-icons/tb'
import { Button } from 'src/components/Elements'
import { useRemoteConfigStore } from 'src/features/remoteConfig'
import { trackDonationOpen, trackDonationView } from 'src/lib/analytics'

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

  return (
    <div className="flex w-auto max-w-[400px] flex-col overflow-hidden rounded-lg border border-button-bg bg-card-bg">
      <header>
        <img className="w-full rounded-t-lg" src={headerImage} alt="" />
      </header>
      <div className="px-4 pb-4">
        <p className="text-center text-base font-bold leading-6 text-text-primary">
          {leadDescription}
        </p>
        <div className="mt-2 text-[15px] text-text-secondary">
          <b>What you get</b>
          <ul className="mt-4 flex list-none flex-col gap-3 pl-0">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-primary">
                <TbCheck className="shrink-0" /> {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-5 flex gap-2">
          <Button size="medium" className="flex-1" onClick={() => setModalOpen(false)}>
            Cancel
          </Button>
          <Button
            size="medium"
            className="flex-1 bg-primary font-bold text-white hover:opacity-90"
            startIcon={<FaCrown />}
            onClick={() => {
              window.open(ctaUrl, '_blank', 'noopener,noreferrer')
              trackDonationOpen(paywall.id, { source: 'modal' })
              setModalOpen(false)
            }}
          >
            {cta}
          </Button>
        </div>
        <p className="mb-0 text-center text-xs text-text-secondary">{caption}</p>
      </div>
    </div>
  )
}
