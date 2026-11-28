import { Item, Menu, MenuId, animation, useContextMenu } from 'react-contexify'
import { RiArrowDownSFill } from 'react-icons/ri'

type Option = {
  label: string
  value: string
}

type DropDownMenuProps = {
  data: Option[]
  tagId: string
  label: string
  setSelectedDropDownItem: (option: Option) => void
}
export const DropDownMenu = ({
  data,
  tagId,
  label,
  setSelectedDropDownItem,
}: DropDownMenuProps) => {
  const { show: showMenu } = useContextMenu()

  const displayMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    const targetId = e.currentTarget.getAttribute('data-target-id')
    if (targetId) {
      showMenu(e, { id: targetId as unknown as MenuId })
    }
  }

  return (
    <>
      <button
        onClick={displayMenu}
        className="cursor-pointer border-0 border-b-2 border-b-[var(--app-name-text-color)] bg-transparent p-0 font-bold text-inherit"
        data-target-id={tagId}>
        {label}
        <RiArrowDownSFill className="relative ml-1 top-0.5" />
      </button>
      <Menu
        id={tagId}
        animation={animation.fade}
        className="!bg-card-bg [&_.react-contexify__item__content]:!text-text-primary [&_.react-contexify__item__content:hover]:!bg-[var(--app-name-text-color)] [&_.react-contexify__item__content:hover]:!text-background [&_.react-contexify__item__content:active]:!bg-[var(--app-name-text-color)] [&_.react-contexify__item__content:active]:!text-background">
        {data &&
          data.map((tag) => {
            return (
              <Item key={tag.value} onClick={() => setSelectedDropDownItem(tag)}>
                {tag.label}
              </Item>
            )
          })}
      </Menu>
    </>
  )
}
