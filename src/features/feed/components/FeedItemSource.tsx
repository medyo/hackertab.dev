import { memo, useState } from 'react'
import { CgIndieHackers } from 'react-icons/cg'
import { FaDev, FaMediumM, FaReddit } from 'react-icons/fa'
import { GoDotFill } from 'react-icons/go'
import { SiGithub, SiProducthunt, SiYcombinator } from 'react-icons/si'
import HashNodeIcon from 'src/assets/icon_hashnode.png'
import LobstersIcon from 'src/assets/icon_lobsters.png'

const SOURCE_MAP: Record<string, React.ReactNode> = {
  producthunt: (
    <>
      <SiProducthunt color="#D65736" /> Product hunt
    </>
  ),
  github: (
    <>
      <SiGithub className="text-black dark:text-white" /> Github
    </>
  ),
  reddit: (
    <>
      <FaReddit color="#FF4500" /> Reddit
    </>
  ),
  medium: (
    <>
      <FaMediumM className="text-black dark:text-white" /> Medium
    </>
  ),
  devto: (
    <>
      <FaDev className="text-black dark:text-white" /> Dev.to
    </>
  ),
  hashnode: (
    <>
      <img alt="hn" className="size-3" src={HashNodeIcon} /> Hashnode
    </>
  ),
  hackernews: (
    <>
      <SiYcombinator color="#FB6720" /> Hackernews
    </>
  ),
  lobsters: (
    <>
      <img alt="lobsters" className="size-3" src={LobstersIcon} /> Lobsters
    </>
  ),
  indiehackers: (
    <>
      <CgIndieHackers className="text-black dark:text-white" /> Indiehackers
    </>
  ),
}
export const FeedItemSource = memo(({ source }: { source: string }) => {
  const [fallback, setFallback] = useState(false)

  if (SOURCE_MAP[source]) {
    return SOURCE_MAP[source]
  }

  if (!fallback && source.includes('.')) {
    return (
      <>
        <img
          src={`https://icons.duckduckgo.com/ip3/${source}.ico`}
          alt={source}
          className="size-3"
          onError={() => {
            setFallback(true)
          }}
        />
        <span className="normal-case first-letter:capitalize">{source}</span>
      </>
    )
  }

  return (
    <>
      <GoDotFill className="inline-block align-[-0.125em]" />{' '}
      <span className="normal-case first-letter:capitalize">{source}</span>
    </>
  )
})
