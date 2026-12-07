import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getSafeHttpUrl } from 'src/utils/UrlUtils'
import './changelog.css'

export default function ChangelogMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      className="changelog-markdown"
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ href, children, title }) => {
          const url = getSafeHttpUrl(href)
          return url ? (
            <a href={url} title={title} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ) : (
            <span>{children}</span>
          )
        },
      }}
    >
      {children}
    </ReactMarkdown>
  )
}
