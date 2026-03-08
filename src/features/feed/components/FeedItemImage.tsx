import { useState } from 'react'
import { BiNews } from 'react-icons/bi'

type FeedItemImageProps = {
  imageUrl?: string
  fallbackImage?: string | React.ReactNode
}

export const FeedItemImage = ({ imageUrl, fallbackImage }: FeedItemImageProps) => {
  const [hasError, setHasError] = useState(false)

  if (hasError || !imageUrl) {
    if (typeof fallbackImage === 'string') {
      return (
        <img
          src={fallbackImage}
          loading="lazy"
          className="mb-3 flex w-full items-center justify-center rounded object-cover [aspect-ratio:16/9] bg-[var(--placeholder-background-color)]"
          alt=""
        />
      )
    } else {
      return (
        fallbackImage || (
          <div className="mb-3 flex w-full items-center justify-center rounded object-cover [aspect-ratio:16/9] bg-[var(--placeholder-background-color)] placeholder">
            <BiNews size={52} />
            <span>Cover image not found</span>
          </div>
        )
      )
    }
  }

  return (
    <img
      src={imageUrl}
      className="mb-3 flex w-full items-center justify-center rounded object-cover [aspect-ratio:16/9] bg-[var(--placeholder-background-color)]"
      loading="lazy"
      alt=""
      onError={(e) => {
        e.currentTarget.onerror = null
        setHasError(true)
      }}
    />
  )
}
