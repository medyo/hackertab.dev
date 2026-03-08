import { VscClose, VscCopy } from 'react-icons/vsc'
import ReactModal from 'react-modal'
import {
  EmailIcon,
  EmailShareButton,
  FacebookIcon,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  RedditIcon,
  RedditShareButton,
  TelegramIcon,
  TelegramShareButton,
  TwitterIcon,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from 'react-share'
import toast from 'react-simple-toasts'
import { Button } from 'src/components/Elements'
import { twitterHandle } from 'src/config'
import { trackLinkCopy, trackLinkShare } from 'src/lib/analytics'
import { ShareModalData } from '../types'

type ShareModalProps = {
  showModal: boolean
  closeModal: () => void
  shareData: ShareModalData | undefined
}

const sharingButtons = [
  { component: EmailShareButton, icon: EmailIcon, name: 'email' },
  { component: FacebookShareButton, icon: FacebookIcon, name: 'facebook' },
  {
    component: TwitterShareButton,
    icon: TwitterIcon,
    name: 'twitter',
    body: `via ${twitterHandle}`,
  },
  { component: RedditShareButton, icon: RedditIcon, name: 'reddit' },
  { component: LinkedinShareButton, icon: LinkedinIcon, name: 'linkedin' },
  { component: TelegramShareButton, icon: TelegramIcon, name: 'telegram' },
  { component: WhatsappShareButton, icon: WhatsappIcon, name: 'whatsapp' },
]

export const ShareModal = ({ showModal, closeModal, shareData }: ShareModalProps) => {
  if (!shareData) {
    return null
  }

  const { title, link, source } = shareData

  const onCopyClicked = () => {
    navigator.clipboard.writeText(shareData.link)
    trackLinkCopy({
      ...shareData,
    })
    toast('Link copied to clipboard', {
      className: 'rounded-[10px] bg-card-bg px-5 py-2.5 text-text-primary',
    })
  }

  const onSocialMediaClicked = (provider: string) => {
    trackLinkShare({
      ...shareData,
      provider,
    })
  }
  return (
    <ReactModal
      isOpen={showModal}
      ariaHideApp={true}
      shouldCloseOnEsc={true}
      shouldCloseOnOverlayClick={true}
      shouldFocusAfterRender={false}
      onRequestClose={() => closeModal()}
      className="relative h-screen w-full overflow-y-auto bg-card-bg p-6 [scrollbar-color:var(--scrollbar-accent-color)_var(--scrollbar-background-color)] [scrollbar-gutter:stable] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[var(--scrollbar-background-color)] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-[var(--scrollbar-background-color)] [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-accent-color)] [&::-webkit-scrollbar-thumb:hover]:bg-card-header-fg md:absolute md:left-1/2 md:top-1/2 md:h-auto md:max-h-screen md:w-full md:max-w-2xl md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-lg md:shadow-2xl"
      style={{
        overlay: {
          zIndex: 3,
        },
      }}
      overlayClassName="fixed inset-0 bg-overlay backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between border-b border-card-divider pb-2">
        <h1 className="m-0 p-0 text-xl text-text-primary">Share</h1>
        <button
          className="m-0 cursor-pointer border-0 bg-transparent p-0 text-2xl text-text-primary transition-opacity duration-200 hover:opacity-70"
          onClick={() => closeModal()}
          aria-label="Close share modal">
          <VscClose size="24" />
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-md border border-border bg-card-header-bg p-4">
        <p className="text-sm capitalize text-text-secondary">{source}</p>
        <h3 className="text-xl capitalize text-text-primary">{title}</h3>
        <a className="break-all text-sm" href={link} target="_blank" rel="noreferrer">
          {link}
        </a>
      </div>

      <div className="my-6 flex flex-col">
        <h3 className="mb-4 text-base text-text-primary">Share via</h3>
        <div className="flex flex-row gap-3">
          {sharingButtons.map(({ component: ShareButton, body, icon: Icon, name }, index) => (
            <ShareButton
              key={index}
              url={link}
              title={!body ? title : `${title} ${body}`}
              onClick={() => onSocialMediaClicked(name)}>
              <Icon size={38} round />
            </ShareButton>
          ))}
        </div>
      </div>

      <div className="my-6 flex flex-col">
        <h3 className="mb-4 text-base text-text-primary">Or copy link</h3>
        <div className="flex flex-row items-center justify-between border-b border-card-divider py-2.5">
          <div className="w-full flex-1">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={link}
                disabled
                className="w-full flex-1 rounded-full border border-border bg-card-header-bg px-4 py-1.5 text-sm text-text-primary outline-none"
              />

              <Button
                aria-label="Copy url to clipboard"
                startIcon={<VscCopy />}
                onClick={onCopyClicked}
                size="small">
                Copy
              </Button>
            </div>
          </div>
        </div>
      </div>
    </ReactModal>
  )
}
