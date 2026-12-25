import { useState } from 'react'
import { BsRssFill } from 'react-icons/bs'

const CardIcon = ({ url, alt = '' }: { url?: string; alt?: string }) => {
  const [failedUrl, setFailedUrl] = useState<string>()

  if (!url || url === failedUrl) {
    return <BsRssFill className="rss" aria-hidden="true" />
  }

  return <img src={url} alt={alt} onError={() => setFailedUrl(url)} />
}

export default CardIcon
