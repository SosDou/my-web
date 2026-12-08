import { LuArrowRight, LuGithub } from "react-icons/lu";
import type { Dictionary } from "@/i18n/dictionaries/types";
import styles from "./description.module.css";

export function Description({ translations, repositoryLinkLabel }: {
    translations: Dictionary["eegToHypnogram"]["modelNotice"];
    repositoryLinkLabel: string;
}) {
    return (
        <section className="mt-[var(--ds-gap-stack-sm)] border-t-[length:var(--ds-border-subtle)] border-border pt-[var(--ds-gap-stack)]" aria-labelledby="model-notice-title">
            <h2 id="model-notice-title" className="flex items-center gap-[var(--ds-gap-icon-text)] text-ds-title-sm font-semibold">
                <span aria-hidden="true" className={styles.warningIcon}>&#x26A0;&#xFE0F;</span>
                {translations.title}
            </h2>
            <p className="mt-[var(--ds-gap-title-description)] text-ds-body-sm text-muted-foreground">{translations.body}</p>
            <p className="mt-[var(--ds-gap-stack-sm)] text-ds-body-sm">
                <a
                    href="https://github.com/SosDou/eeg-to-hypnogram"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-[var(--ds-gap-icon-text)] text-link hover:underline"
                >
                    <LuGithub aria-hidden="true" />
                    {repositoryLinkLabel}
                    <LuArrowRight aria-hidden="true" />
                </a>
            </p>
        </section>
    );
}
