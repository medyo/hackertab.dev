export const AdPlaceholder = () => {
  return (
    <div className="mx-auto flex w-[300px] flex-row gap-4 animate-pulse snap-start px-4 pb-6 pt-4">
      <span className="h-[100px] basis-[130px] bg-placeholder-bg" />
      <div className="flex flex-auto flex-col">
        <span className="block h-[17px] rounded bg-placeholder-bg" />
        <span className="mt-2 block h-3.5 w-[90%] rounded bg-placeholder-bg" />
        <span className="mt-2 block h-3.5 w-[90%] rounded bg-placeholder-bg" />
        <span className="mt-2 block h-3.5 w-[90%] rounded bg-placeholder-bg" />
      </div>
    </div>
  )
}
