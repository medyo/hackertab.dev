import { HiLightBulb } from 'react-icons/hi'
import { RiCodeSSlashFill } from 'react-icons/ri'
import { privacyPolicyLink, repository, supportLink, termsAndConditionsLink } from 'src/config'
import { trackPageView } from 'src/lib/analytics'
import { getAppVersion } from 'src/utils/Os'

export const Footer = () => {
  const appVersion = getAppVersion()
  const linkClassName =
    'inline-flex cursor-pointer items-center align-middle text-xs text-text-primary no-underline hover:text-primary-hover'

  return (
    <footer className="mt-6 flex flex-row items-center justify-center gap-3">
      <a className={linkClassName} href={supportLink} onClick={() => trackPageView('Feature Request')}>
        <HiLightBulb className="mr-1" /> New Feature?
      </a>
      <a
        className={linkClassName}
        href={repository}
        target="_blank"
        onClick={() => trackPageView('Source Code')}
        rel="noreferrer">
        <RiCodeSSlashFill className="mr-1" /> Source code
      </a>
      <a
        className={linkClassName}
        href={termsAndConditionsLink}
        onClick={() => trackPageView('Terms And Conditions')}>{`Terms & conditions`}</a>
      <a
        className={linkClassName}
        href={privacyPolicyLink}
        onClick={() => trackPageView('Privacy Policy')}>
        Privacy policy
      </a>
      {appVersion && (
        <a
          className={linkClassName}
          href={repository}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackPageView('Source Code')}>
          v{appVersion}
        </a>
      )}
    </footer>
  )
}
