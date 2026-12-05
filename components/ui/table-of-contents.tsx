export type TableOfContentsItem = {
  id: string;
  label: string;
  level: 1 | 2 | 3;
};

type TableOfContentsProps = {
  ariaLabel: string;
  title: string;
  items: TableOfContentsItem[];
};

export function TableOfContents({ ariaLabel, title, items }: TableOfContentsProps) {
  return (
    <div className="absolute top-0 bottom-[var(--ds-gap-sections)] left-[calc(50%+412px)] z-10 max-[1279px]:hidden">
      <aside
        aria-label={ariaLabel}
        className="sticky top-[calc(var(--ds-nav-height)+var(--ds-space-24))] max-h-[calc(100dvh-var(--ds-nav-height)-var(--ds-space-48))] w-max min-w-52 max-w-[calc(50vw-428px)] overflow-y-auto"
      >
        <nav className="border-l border-[var(--color-border)] pl-4">
          <p className="mb-3 text-sm font-semibold text-[var(--color-text)]">{title}</p>
          <ol className="space-y-2">
            {items.map((item) => (
              <li
                key={item.id}
                className={item.level === 2 ? "pl-3" : item.level === 3 ? "pl-6" : undefined}
              >
                <a
                  href={`#${item.id}`}
                  className="block break-words text-sm leading-5 text-[var(--color-text-secondary)] no-underline transition-colors hover:text-[var(--color-text)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>
    </div>
  );
}
