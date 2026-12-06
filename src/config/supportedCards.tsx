import { CgIndieHackers } from 'react-icons/cg'
import { FaDev, FaFreeCodeCamp, FaMediumM, FaReddit } from 'react-icons/fa'
import { HiSparkles, HiTicket } from 'react-icons/hi'
import {
  SiAndroid,
  SiApple,
  SiCloudflare,
  SiDatadog,
  SiDocker,
  SiGithub,
  SiMeta,
  SiNetflix,
  SiProducthunt,
  SiReact,
  SiSentry,
  SiTerraform,
  SiYcombinator,
} from 'react-icons/si'
import HackernoonIcon from 'src/assets/icon_hackernoon.jpeg'
import HashNodeIcon from 'src/assets/icon_hashnode.png'
import LobstersIcon from 'src/assets/icon_lobsters.png'
import { AICard } from 'src/features/cards/components/aiCard'
import { SupportedCardType } from 'src/types'
import { lazyImport } from 'src/utils/lazyImport'
const { MediumCard } = lazyImport(() => import('src/features/cards'), 'MediumCard')
const { ConferencesCard } = lazyImport(() => import('src/features/cards'), 'ConferencesCard')
const { DevtoCard } = lazyImport(() => import('src/features/cards'), 'DevtoCard')
const { FreecodecampCard } = lazyImport(() => import('src/features/cards'), 'FreecodecampCard')
const { GithubCard } = lazyImport(() => import('src/features/cards'), 'GithubCard')
const { HackernewsCard } = lazyImport(() => import('src/features/cards'), 'HackernewsCard')
const { HashnodeCard } = lazyImport(() => import('src/features/cards'), 'HashnodeCard')
const { IndiehackersCard } = lazyImport(() => import('src/features/cards'), 'IndiehackersCard')
const { LobstersCard } = lazyImport(() => import('src/features/cards'), 'LobstersCard')
const { ProductHuntCard } = lazyImport(() => import('src/features/cards'), 'ProductHuntCard')
const { RedditCard } = lazyImport(() => import('src/features/cards'), 'RedditCard')
const { GenericArticleCard } = lazyImport(() => import('src/features/cards'), 'GenericArticleCard')
const { NewsletterCard } = lazyImport(() => import('src/features/cards'), 'NewsletterCard')

export const SUPPORTED_CARDS: SupportedCardType[] = [
  {
    value: 'docker',
    analyticsTag: 'docker',
    label: 'Docker Blog',
    component: GenericArticleCard,
    icon: <SiDocker color="#2496ED" />,
    link: 'https://www.docker.com/blog/',
    type: 'supported',
  },
  {
    value: 'apple',
    analyticsTag: 'apple',
    label: 'Apple Developer News',
    component: GenericArticleCard,
    icon: <SiApple className="text-source-icon" />,
    link: 'https://developer.apple.com/news/',
    type: 'supported',
  },
  {
    value: 'datadog',
    analyticsTag: 'datadog',
    label: 'Datadog Blog',
    component: GenericArticleCard,
    icon: <SiDatadog color="#632CA6" />,
    link: 'https://www.datadoghq.com/blog/',
    type: 'supported',
  },
  {
    value: 'meta',
    analyticsTag: 'meta',
    label: 'Meta Engineering',
    component: GenericArticleCard,
    icon: <SiMeta color="#0866FF" />,
    link: 'https://engineering.fb.com/',
    type: 'supported',
  },
  {
    value: 'logrocket',
    analyticsTag: 'logrocket',
    label: 'LogRocket Blog',
    component: GenericArticleCard,
    icon: <img alt="LogRocket" src="https://logrocket.com/favicon.ico" />,
    link: 'https://blog.logrocket.com/',
    type: 'supported',
  },
  {
    value: 'netflix',
    analyticsTag: 'netflix',
    label: 'Netflix Tech Blog',
    component: GenericArticleCard,
    icon: <SiNetflix color="#E50914" />,
    link: 'https://netflixtechblog.com/',
    type: 'supported',
  },
  {
    value: 'sentry',
    analyticsTag: 'sentry',
    label: 'Sentry Blog',
    component: GenericArticleCard,
    icon: <SiSentry className="text-source-icon" />,
    link: 'https://blog.sentry.io/',
    type: 'supported',
  },
  {
    value: 'androidweekly',
    analyticsTag: 'androidweekly',
    label: 'Android Weekly',
    component: NewsletterCard,
    icon: <SiAndroid color="#3DDC84" />,
    link: 'https://androidweekly.net/',
    type: 'supported',
  },
  {
    value: 'weeklytf',
    analyticsTag: 'weeklytf',
    label: 'weekly.tf',
    component: NewsletterCard,
    icon: <SiTerraform color="#0EB056" />,
    link: 'https://weekly.tf/',
    type: 'supported',
  },
  {
    value: 'thisweekinreact',
    analyticsTag: 'thisweekinreact',
    label: 'This Week In React',
    component: NewsletterCard,
    icon: <SiReact color="#61DAFB" />,
    link: 'https://thisweekinreact.com/',
    type: 'supported',
  },
  {
    value: 'cloudflare',
    analyticsTag: 'cloudflare',
    label: 'Cloudflare Blog',
    component: GenericArticleCard,
    icon: <SiCloudflare color="#F38020" />,
    link: 'https://blog.cloudflare.com/',
    type: 'supported',
  },
  {
    value: 'github',
    analyticsTag: 'github',
    label: 'Github repositories',
    component: GithubCard,
    icon: <SiGithub className="text-source-icon" />,
    link: 'https://github.com/',
    type: 'supported',
  },
  {
    value: 'hackernews',
    icon: <SiYcombinator color="#FB6720" />,
    analyticsTag: 'hackernews',
    label: 'Hackernews',
    component: HackernewsCard,
    link: 'https://news.ycombinator.com/',
    type: 'supported',
  },
  {
    value: 'conferences',
    icon: <HiTicket color="#4EC8AF" />,
    analyticsTag: 'events',
    label: 'Upcoming events',
    component: ConferencesCard,
    link: 'https://confs.tech/',
    type: 'supported',
  },
  {
    value: 'devto',
    icon: <FaDev className="text-source-icon" />,
    analyticsTag: 'devto',
    label: 'DevTo',
    component: DevtoCard,
    link: 'https://dev.to/',
    type: 'supported',
  },
  {
    value: 'producthunt',
    icon: <SiProducthunt color="#D65736" />,
    analyticsTag: 'producthunt',
    label: 'Product Hunt',
    component: ProductHuntCard,
    link: 'https://producthunt.com/',
    type: 'supported',
  },
  {
    value: 'reddit',
    icon: <FaReddit color="#FF4500" />,
    analyticsTag: 'reddit',
    label: 'Reddit',
    component: RedditCard,
    link: 'https://reddit.com/',
    type: 'supported',
  },
  {
    value: 'lobsters',
    icon: <img alt="lobsters" src={LobstersIcon} />,
    analyticsTag: 'lobsters',
    label: 'Lobsters',
    component: LobstersCard,
    link: 'https://lobste.rs/',
    type: 'supported',
  },
  {
    value: 'hashnode',
    icon: <img alt="hn" src={HashNodeIcon} />,
    analyticsTag: 'hashnode',
    label: 'Hashnode',
    component: HashnodeCard,
    link: 'https://hashnode.com/',
    type: 'supported',
  },
  {
    value: 'freecodecamp',
    icon: <FaFreeCodeCamp className="text-source-icon" />,
    analyticsTag: 'freecodecamp',
    label: 'FreeCodeCamp',
    component: FreecodecampCard,
    link: 'https://freecodecamp.com/news',
    type: 'supported',
  },
  {
    value: 'indiehackers',
    icon: <CgIndieHackers className="text-source-icon" />,
    analyticsTag: 'indiehackers',
    label: 'IndieHackers',
    component: IndiehackersCard,
    link: 'https://indiehackers.com/',
    type: 'supported',
  },
  {
    value: 'medium',
    icon: <FaMediumM className="text-source-icon" />,
    analyticsTag: 'medium',
    label: 'Medium',
    component: MediumCard,
    link: 'https://medium.com/',
    type: 'supported',
  },
  {
    value: 'ai',
    icon: <HiSparkles color="#F1D247" />,
    analyticsTag: 'ai',
    label: 'Powered by AI',
    component: AICard,
    type: 'supported',
    link: 'https://hackertab.dev/',
  },
  {
    value: 'hackernoon',
    analyticsTag: 'hackernoon',
    label: 'Hackernoon',
    component: GenericArticleCard,
    icon: <img alt="hackernoon" src={HackernoonIcon} />,
    link: 'https://hackernoon.com/',
    type: 'supported',
  },
]
