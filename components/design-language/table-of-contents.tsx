import type { Dictionary } from "@/i18n/dictionaries/types";

type TableOfContentsItem = {
  id: string;
  label: string;
  level: 1 | 2 | 3;
};

type TableOfContentsProps = {
  translations: Dictionary["designLanguage"];
};

export function TableOfContents({ translations }: TableOfContentsProps) {
  const { sections, space, components } = translations;
  const items: TableOfContentsItem[] = [
    { id: "design-language-title", label: translations.title, level: 1 },
    { id: "principles-title", label: sections.principles, level: 2 },
    { id: "color-title", label: sections.color, level: 2 },
    { id: "type-title", label: sections.type, level: 2 },
    { id: "space-title", label: sections.space, level: 2 },
    { id: "spacing-title", label: space.spacing, level: 3 },
    { id: "shape-title", label: space.shape, level: 3 },
    { id: "components-title", label: sections.components, level: 2 },
    { id: "actions-title", label: components.actions, level: 3 },
    { id: "cards-title", label: components.cardTitle, level: 3 },
    { id: "motion-title", label: components.motion, level: 3 },
  ];

  return (
    <aside
      aria-label={translations.tableOfContents.ariaLabel}
      className="fixed left-[calc(50%+412px)] top-24 z-10 max-h-[calc(100vh-7.5rem)] w-max min-w-52 max-w-[calc(50vw-428px)] overflow-y-auto max-[1279px]:hidden"
    >
      <nav className="border-l border-[var(--color-border)] pl-4">
        <p className="mb-3 text-sm font-semibold text-[var(--color-text)]">
          {translations.tableOfContents.title}
        </p>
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
  );
}
