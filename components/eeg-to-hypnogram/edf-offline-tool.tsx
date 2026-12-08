"use client";

import { useRef, type ChangeEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/types";
import { Description } from "./description";
import { HypnogramPainter } from "./hypnogram-painter";
import { useEdfPrediction } from "./use-edf-prediction";

type EdfOfflineToolProps = {
    breadcrumb?: ReactNode;
    translations: Dictionary["eegToHypnogram"];
};

function downloadCsv(csv: string) {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hypnogram.csv";

    document.body.append(link);
    link.click();
    link.remove();

    // 等浏览器开始下载后再释放临时 URL。
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function EdfOfflineTool({ translations, breadcrumb }: EdfOfflineToolProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { selectedFile, prediction, isRunning, selectFile, runPrediction } = useEdfPrediction();
    const { title, description, actions, progress, errors, hypnogram, modelNotice, repositoryLink } = translations;

    const progressText = prediction.status === "running"
        ? progress[prediction.stage]
        : prediction.status === "completed" ? progress.completed : null;
    const errorMessage = prediction.status === "failed"
        ? ("message" in prediction ? prediction.message : errors[prediction.error])
        : null;
    const csvResult = prediction.status === "completed" ? prediction.csv : null;

    function handleFileChange({ currentTarget }: ChangeEvent<HTMLInputElement>) {
        const file = currentTarget.files?.[0];
        // 清空输入框，方便推理结束后重新选择同一个文件。
        currentTarget.value = "";
        if (file) selectFile(file);
    }

    return (
        <section className="page-container page-shell text-left">
            {breadcrumb}
            <div className="flex flex-col gap-[var(--ds-gap-stack-lg)]">
                <header className="flex flex-col gap-[var(--ds-gap-title-description)]">
                    <h1 className="page-title">{title}</h1>
                    <p className="m-0 text-ds-body text-muted-foreground">{description}</p>
                </header>

                <div className="flex min-w-0 flex-col gap-[var(--ds-gap-stack-sm)]">
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".edf,application/octet-stream"
                        disabled={isRunning}
                        hidden
                        onChange={handleFileChange}
                    />

                    <div className="flex flex-wrap items-center gap-[var(--ds-gap-controls)]">
                        <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            disabled={isRunning}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            {actions.selectFile}
                        </Button>
                        <Button
                            type="button"
                            size="lg"
                            disabled={!selectedFile || isRunning}
                            onClick={runPrediction}
                        >
                            {isRunning ? actions.running : actions.start}
                        </Button>
                    </div>

                    {selectedFile && (
                        <p className="text-ds-body-sm text-muted-foreground [overflow-wrap:anywhere]">{selectedFile.name}</p>
                    )}
                    {progressText && (
                        <p role="status" className="text-ds-body-sm text-muted-foreground">{progressText}</p>
                    )}
                    {errorMessage && (
                        <p role="alert" className="text-ds-body-sm [overflow-wrap:anywhere]">{errorMessage}</p>
                    )}
                </div>

                {csvResult !== null && (
                    <section className="flex min-w-0 flex-col items-start gap-[var(--ds-gap-stack)]">
                        <HypnogramPainter csvResult={csvResult} translations={hypnogram} />
                        <Button type="button" onClick={() => downloadCsv(csvResult)}>
                            {actions.download}
                        </Button>
                    </section>
                )}

                <Description translations={modelNotice} repositoryLinkLabel={repositoryLink} />
            </div>
        </section>
    );
}
