import { GithubAuthProvider, GoogleAuthProvider } from 'firebase/auth/web-extension'
import { useCallback, useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { IoHeartCircle } from 'react-icons/io5'
import { Button, Modal } from 'src/components/Elements'
import { BUILD_TARGET, privacyPolicyLink, termsAndConditionsLink } from 'src/config'
import { useAuth } from 'src/features/auth'
import { getBrowserName } from 'src/utils/Environment'
import { checkHostPermissions, requestHostPermissions } from 'src/utils/Permissions'
import { getSafeHttpUrl } from 'src/utils/UrlUtils'
import { useGetOauthLink } from '../api/getOauthLink'

type AuthModalProps = {
  showAuth: boolean
}

const googleAuthProvider = new GoogleAuthProvider()
const githubAuthProvider = new GithubAuthProvider()

type AuthProvider = GoogleAuthProvider | GithubAuthProvider
export const AuthModal = ({ showAuth }: AuthModalProps) => {
  const { closeAuthModal, authError, setAuthError, providerId } = useAuth()
  const [selectedProvider, setSelectedProvider] = useState<AuthProvider>(googleAuthProvider)
  const getOauthLink = useGetOauthLink()

  const requestOauthLink = useCallback(
    async (provider: AuthProvider) => {
      getOauthLink
        .mutateAsync({
          data: {
            provider: provider.providerId,
            state: BUILD_TARGET === 'web' ? window.location.origin : getBrowserName(),
          },
        })
        .then(({ authLink }) => {
          const safeAuthLink = getSafeHttpUrl(authLink)
          if (!safeAuthLink) {
            throw new Error('The authentication service returned an invalid URL')
          }
          const target = BUILD_TARGET === 'web' ? '_self' : '_blank'
          window.open(safeAuthLink, target, target === '_blank' ? 'noopener,noreferrer' : undefined)
        })
        .catch(() => {
          setAuthError({
            message: 'Something went wrong, Please try again',
          })
        })
    },
    [getOauthLink]
  )

  const signIn = useCallback(async (provider: AuthProvider) => {
    setSelectedProvider(provider)
    setAuthError(null)

    if (BUILD_TARGET === 'web') {
      requestOauthLink(provider)
    } else {
      const permissionCheck = await checkHostPermissions()

      if (!permissionCheck) {
        setAuthError({
          message: 'Hackertab needs permission to Sign in, Please request it and try again',
        })
      } else {
        requestOauthLink(provider)
      }
    }
  }, [])

  const requestMissingPermission = useCallback(async () => {
    const permissionRequest = await requestHostPermissions()

    if (!permissionRequest) {
      setAuthError({
        message: 'Permission not granted, Request it again',
      })
    } else {
      setAuthError(null)
      requestOauthLink(selectedProvider)
    }
  }, [])

  return (
    <Modal
      showModal={showAuth}
      onClose={closeAuthModal}
      header={{
        className: 'justify-center text-center',
        title: 'Join Hackertab',
        icon: <IoHeartCircle className="text-xl" />,
      }}
      className="md:max-w-sm"
    >
      <div>
        <p className="p-5 text-center text-base">
          Create an account to sync, save bookmarks, and earn rewards.
        </p>
        <div className="mb-5 inline-flex w-full flex-col items-center justify-items-center gap-4">
          <Button
            startIcon={<FaGithub className="text-source-icon text-2xl" />}
            isLoading={getOauthLink.isLoading && getOauthLink.data?.['provider'] === 'github.com'}
            onClick={() => {
              signIn(githubAuthProvider)
            }}
            className="relative"
            size="medium"
          >
            {providerId === 'github.com' && (
              <span className="absolute -right-1.5 -top-1.5 rounded-xl bg-accent px-1 text-xs text-white">
                Last used
              </span>
            )}
            Connect with Github
          </Button>
          <Button
            isLoading={getOauthLink.isLoading && getOauthLink.data?.['provider'] === 'google.com'}
            startIcon={<FcGoogle className="text-2xl" />}
            onClick={() => signIn(googleAuthProvider)}
            className="relative"
            size="medium"
          >
            {providerId === 'google.com' && (
              <span className="absolute -right-1.5 -top-1.5 rounded-xl bg-accent px-1 text-xs text-white">
                Last used
              </span>
            )}
            Connect with Google
          </Button>
        </div>
        {authError && (
          <div className="flex flex-row justify-center rounded-md border border-red-300 bg-red-500/10 p-2">
            <p className="text-center text-xs text-red-500">{authError.message}</p>
            {authError.retry && (
              <Button onClick={() => requestMissingPermission()} size="small" className="flex-1">
                {authError.retry.label}
              </Button>
            )}
          </div>
        )}
        <div className="text-center text-xs">
          <p>
            By signing in, you agree to our{' '}
            <a href={termsAndConditionsLink} target="_blank" rel="noreferrer">
              terms of Service
            </a>{' '}
            and{' '}
            <a href={privacyPolicyLink} target="_blank" rel="noreferrer">
              privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </Modal>
  )
}
