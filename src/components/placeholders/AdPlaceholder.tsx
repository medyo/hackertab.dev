export const AdPlaceholder = () => {
  return (
    <div className="mx-auto flex w-full max-w-[300px] flex-row gap-3 animate-pulse snap-start p-2 md:w-[300px] md:gap-4 md:px-4 md:pb-6 md:pt-4">
      <span className="h-16 w-16 shrink-0 bg-placeholder-bg md:h-[100px] md:w-auto md:basis-[130px]" />
      <div className="flex flex-auto flex-col">
        <span className="block h-[17px] rounded bg-placeholder-bg" />
        <span className="mt-2 block h-3.5 w-[90%] rounded bg-placeholder-bg" />
        <span className="mt-2 block h-3.5 w-[90%] rounded bg-placeholder-bg" />
        <span className="mt-2 block h-3.5 w-[90%] rounded bg-placeholder-bg" />
      </div>
    </div>
  )
}
