import { useState } from 'react'
import { BiNews } from 'react-icons/bi'

type FeedItemImageProps = {
  imageUrl?: string
  fallbackImage?: string | React.ReactNode
}

export const FeedItemImage = ({ imageUrl, fallbackImage }: FeedItemImageProps) => {
  const [hasError, setHasError] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  if (hasError || !imageUrl) {
    if (typeof fallbackImage === 'string') {
      return (
        <div className="relative mb-3 w-full overflow-hidden rounded border-0 outline-none ring-0 bg-[var(--placeholder-background-color)] [aspect-ratio:16/9]">
          <img
            src={fallbackImage}
            loading="lazy"
            className="absolute inset-0 h-full w-full border-0 outline-none object-cover"
            alt=""
          />
        </div>
      )
    } else {
      return (
        <div className="mb-3 w-full overflow-hidden rounded border-0 outline-none ring-0 bg-[var(--placeholder-background-color)] [aspect-ratio:16/9]">
          {fallbackImage || (
            <div className="flex h-full w-full items-center justify-center">
              <BiNews size={52} />
              <span>Cover image not found</span>
            </div>
          )}
        </div>
      )
    }
  }

  return (
    <div className="relative mb-3 w-full overflow-hidden rounded border-0 outline-none ring-0 bg-[var(--placeholder-background-color)] [aspect-ratio:16/9]">
      <div
        className={`absolute inset-0 bg-[var(--placeholder-background-color)] transition-opacity duration-300 ${
          isLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <img
        src={imageUrl}
        className={`absolute inset-0 h-full w-full border-0 outline-none object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading="lazy"
        alt=""
        onLoad={() => setIsLoaded(true)}
        onError={(e) => {
          e.currentTarget.onerror = null
          setHasError(true)
        }}
      />
    </div>
  )
}
