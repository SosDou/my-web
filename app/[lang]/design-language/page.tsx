import type { Metadata } from "next";
import type { PageProps } from "@/i18n/config";
import { translation } from "@/i18n/translation";
import DesignLanguage from "@/components/design-language/design-language";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const content = await translation(params, "designLanguage");
  const { lang } = await params;

  return {
    title: content.title,
    description: content.description,
    alternates: { canonical: `/${lang}/design-language` },
  };
}

export default function DesignLanguagePage({ params }: PageProps) {
  return <DesignLanguage params={params} />;
}
