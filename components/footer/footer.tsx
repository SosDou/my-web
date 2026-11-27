import Link from "next/link";
import type { PageProps } from "@/i18n/config";
import { translation } from "@/i18n/translation";
import { siteConfig } from "@/config/site";
import { LuGithub, LuMail } from "react-icons/lu";

type FooterSection = {
  href?: string;
  label: string;
  links: readonly { href: string; label: string }[];
};

const sectionLinkClass =
  "w-fit text-sm font-semibold text-[var(--color-text)] no-underline hover:underline hover:underline-offset-4";
const itemLinkClass =
  "text-sm text-[var(--color-text-secondary)] no-underline hover:underline hover:underline-offset-4";

export default async function Footer({ params }: PageProps) {
  const { lang } = await params;
  const footer = await translation(params, "footer");
  const sections: FooterSection[] = [
    {
      href: `/${lang}/articles`,
      label: footer.articles.label,
      links: [
        {
          href: `/${lang}/articles/wgs84-gcj02`,
          label: footer.articles.wgs84Gcj02.label,
        },
      ],
    },
    {
      href: `/${lang}/tools`,
      label: footer.tools.label,
      links: [
        {
          href: `/${lang}/tools/wgs84-gcj02`,
          label: footer.tools.wgs84Gcj02.label,
        },
        {
          href: `/${lang}/tools/eeg-to-hypnogram`,
          label: footer.tools.eegToHypnogram.label,
        },
      ],
    },
    {
      label: footer.other.label,
      links: [
        {
          href: `/${lang}/design-language`,
          label: footer.other.designLanguage.label,
        },
      ],
    },
  ];

  return (
    <footer className="w-full border-t border-[var(--color-border)] bg-[var(--color-background)]">
      <div className="mx-auto w-full max-w-[var(--layout-max-width)] px-[var(--ds-padding-page)] py-10 sm:py-12">
        <Link
          href={`/${lang}`}
          className="inline-block w-fit text-lg font-semibold text-[var(--color-text)] no-underline hover:underline hover:underline-offset-4"
        >
          {siteConfig.myName}
        </Link>

        <nav
          aria-label={footer.label}
          className="mt-8 grid grid-cols-3 gap-x-4 gap-y-6 sm:gap-x-8"
        >
          {sections.map((section) => (
            <section className="min-w-0" key={section.label}>
              {section.href ? (
                <Link href={section.href} className={sectionLinkClass}>
                  {section.label}
                </Link>
              ) : (
                <h2 className="m-0 text-sm font-semibold text-[var(--color-text)]">
                  {section.label}
                </h2>
              )}
              <ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
                {section.links.map((item) => (
                  <li className="min-w-0 break-words" key={item.href}>
                    <Link href={item.href} className={itemLinkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>

        <address
          aria-label={footer.contact.label}
          className="mt-8 flex flex-nowrap items-center justify-end gap-6 border-t border-[var(--color-border)] pt-6 not-italic"
        >
          <a href="mailto:Sos_Dou@qq.com" className={`inline-flex items-center gap-2 ${itemLinkClass}`}>
            <LuMail className="h-4 w-4 shrink-0" aria-hidden="true" />
            Sos_Dou@qq.com
          </a>
          <a href="https://github.com/SosDou" className={`inline-flex items-center gap-2 ${itemLinkClass}`}>
            <LuGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
            GitHub
          </a>
        </address>
      </div>
    </footer>
  );
}
