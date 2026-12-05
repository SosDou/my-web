import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";
import type { PageProps } from "@/i18n/config";
import { translation } from "@/i18n/translation";

type BreadcrumbProps = PageProps & {
  section?: "articles" | "tools";
  currentPage?: string;
};

export default async function Breadcrumb({ params, section, currentPage }: BreadcrumbProps) {
  const [{ lang }, labels] = await Promise.all([params, translation(params, "navbar")]);
  const items: { label: string; href?: string }[] = [
    { label: labels.home, href: `/${lang}` },
  ];

  if (section) {
    items.push({ label: labels[section], href: currentPage ? `/${lang}/${section}` : undefined });
  }
  if (currentPage) {
    items.push({ label: currentPage });
  }

  return (
    <nav className="breadcrumb" aria-label={labels.breadcrumbLabel}>
      <ol>
        {items.map(({ label, href }, index) => (
          <li key={href ?? label}>
            {index > 0 && <LuChevronRight className="breadcrumb-separator" aria-hidden="true" />}
            {href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
