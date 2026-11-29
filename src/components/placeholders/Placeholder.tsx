import React from 'react'

export const Placeholder = () => {
  return (
    <div className="animate-pulse snap-start px-4 pb-6 pt-4">
      <span className="block h-[17px] rounded bg-placeholder-bg" />
      <span className="mt-2 block h-3.5 w-[90%] rounded bg-placeholder-bg" />
      <div className="mt-2.5 flex flex-row">
        <span className="mr-4 h-2.5 w-[73px] rounded bg-placeholder-bg" />
        <span className="mr-4 h-2.5 w-[78px] rounded bg-placeholder-bg" />
        <span className="mr-4 h-2.5 w-[78px] rounded bg-placeholder-bg" />
      </div>
    </div>
  )
}
