import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/breadcrumb";
import type { PageProps } from "@/i18n/config";
import { translation } from "@/i18n/translation";
import { CoordinateConverter } from "@/components/wgs84-gcj02/coordinate-converter";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const { wgs84Gcj02 } = await translation(params, "tools");
  return {
    title: wgs84Gcj02.title,
    description: wgs84Gcj02.description,
    alternates: { canonical: `/${lang}/tools/wgs84-gcj02` },
  };
}

export default async function Wgs84Gcj02Tool({ params }: PageProps) {
  const { lang } = await params;
  const { wgs84Gcj02 } = await translation(params, "tools");
  return (
    <CoordinateConverter
      labels={wgs84Gcj02}
      articleHref={`/${lang}/articles/wgs84-gcj02`}
      breadcrumb={<Breadcrumb params={params} section="tools" currentPage={wgs84Gcj02.title} />}
    />
  );
}
