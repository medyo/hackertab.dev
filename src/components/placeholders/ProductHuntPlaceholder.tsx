import React from 'react'

export const ProductHuntPlaceholder = () => {
  return (
    <div className="flex flex-row animate-pulse snap-start px-4 pb-6 pt-4">
      <span className="mr-4 inline-block size-[50px] shrink-0 bg-placeholder-bg" />
      <div className="mr-5 flex flex-auto flex-col">
        <span className="block h-[17px] rounded bg-placeholder-bg" />
        <span className="mt-2 block h-3.5 w-[90%] rounded bg-placeholder-bg" />
        <div className="mt-2.5 flex flex-row">
          <span className="mr-4 h-2.5 w-[73px] rounded bg-placeholder-bg" />
          <span className="mr-4 h-2.5 w-[120px] rounded bg-placeholder-bg" />
        </div>
      </div>
      <div className="ml-auto h-11 w-[33px] bg-placeholder-bg" />
    </div>
  )
}
