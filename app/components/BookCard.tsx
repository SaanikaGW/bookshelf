type Props = {
  title: string
  author: string
  coverUrl: string | null
  onClick?: () => void
  badge?: string
}

export default function BookCard({ title, author, coverUrl, onClick, badge }: Props) {
  const inner = (
    <div className="group flex flex-col gap-3">
      <div className="relative overflow-hidden rounded-lg shadow-md transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={title}
            className="h-52 w-full object-cover"
          />
        ) : (
          <div className="flex h-52 w-full items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700">
            <span className="px-3 text-center text-xs font-medium text-zinc-400">{title}</span>
          </div>
        )}
        {badge && (
          <span className="absolute bottom-2 left-2 rounded-full bg-green-500 px-2 py-0.5 text-xs font-medium text-white shadow">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-0.5 px-0.5">
        <p className="line-clamp-2 text-xs font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
          {title}
        </p>
        <p className="truncate text-xs text-zinc-400">{author}</p>
      </div>
    </div>
  )

  if (onClick) {
    return (
      <button onClick={onClick} className="text-left">
        {inner}
      </button>
    )
  }

  return inner
}
