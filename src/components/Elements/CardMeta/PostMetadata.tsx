import clsx from 'clsx'
import { useContext } from 'react'
import { BiDotsHorizontalRounded } from 'react-icons/bi'
import { PostActionsContext } from '../CardWithActions/PostActionsContext'
import { CardMetaContainer, CardMetaContainerProps } from './CardMeta'

export const PostMetadata = ({
  children,
  className,
  as = 'div',
  layout = 'row',
}: CardMetaContainerProps) => {
  const actions = useContext(PostActionsContext)
  const Component = as

  if (!actions) {
    return (
      <CardMetaContainer as={as} layout={layout} className={className}>
        {children}
      </CardMetaContainer>
    )
  }

  return (
    <div
      tabIndex={0}
      role="group"
      aria-label="Post metadata and actions"
      className="post-metadata relative mt-2 grid min-w-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2">
      <div className="flex min-h-11 min-w-0 items-center [grid-area:1/1] [@media(hover:hover)_and_(pointer:fine)]:min-h-7">
        <Component
          className={clsx(
            'min-w-0 flex-1 text-xs text-text-secondary',
            layout === 'row' && 'flex flex-wrap items-center',
            className
          )}>
          {children}
        </Component>
        <button
          type="button"
          aria-label="Show post actions"
          title="Show post actions"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded text-lg text-card-action-fg hover:bg-card-action-bg focus-visible:outline-2 focus-visible:outline-offset-2 group-data-[actions-open=true]/card-row:invisible group-has-[:focus-visible]/card-row:invisible [@media(hover:hover)_and_(pointer:fine)]:hidden"
          onClick={() => actions.setTouchOpen(true)}>
          <BiDotsHorizontalRounded />
        </button>
      </div>
      <div className="pointer-events-none invisible flex min-h-11 min-w-0 translate-y-2 items-center justify-end opacity-0 transition-[opacity,translate,visibility] duration-200 ease-out [grid-area:1/1] group-data-[actions-open=true]/card-row:visible group-data-[actions-open=true]/card-row:translate-y-0 group-data-[actions-open=true]/card-row:opacity-100 group-has-[:focus-visible]/card-row:visible group-has-[:focus-visible]/card-row:translate-y-0 group-has-[:focus-visible]/card-row:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:min-h-7 [@media(hover:hover)_and_(pointer:fine)]:group-hover/card-row:visible [@media(hover:hover)_and_(pointer:fine)]:group-hover/card-row:translate-y-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover/card-row:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-focus-within/card-row:visible [@media(hover:hover)_and_(pointer:fine)]:group-focus-within/card-row:translate-y-0 [@media(hover:hover)_and_(pointer:fine)]:group-focus-within/card-row:opacity-100">
        {actions.toolbar}
      </div>
    </div>
  )
}
