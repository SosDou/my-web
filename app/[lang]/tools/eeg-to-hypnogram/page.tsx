import { EdfOfflineTool } from "@/components/eeg-to-hypnogram/edf-offline-tool";
import Breadcrumb from "@/components/ui/breadcrumb";
import { PageProps } from "@/i18n/config";
import { translation } from "@/i18n/translation";
import { Metadata } from "next";

// 生成页面的元数据
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  // 获取当前语言的翻译内容
  const eegToHypnogram = await translation(params, "eegToHypnogram");

  // 获取 params 中的语言环境
  const { lang } = await params;

  // 返回页面的元数据
  return {
    title: eegToHypnogram.title,
    description: eegToHypnogram.description,
    alternates: {
      canonical: `/${lang}/tools/eeg-to-hypnogram`,
    },
  };
}

export default async function EegToHypnogram({ params }: PageProps) {
    const eegToHypnogram = await translation(params, "eegToHypnogram");

    return (
        <EdfOfflineTool
            translations={eegToHypnogram}
            breadcrumb={<Breadcrumb params={params} section="tools" currentPage={eegToHypnogram.title} />}
        />
    );
}
