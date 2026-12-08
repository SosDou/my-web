import { useId } from "react";
import type { Dictionary } from "@/i18n/dictionaries/types";
import { parseHypnogramCsv, type SleepStage } from "./hypnogram-csv";
import "./hypnogram-painter.css";

type HypnogramPainterProps = {
    csvResult: string;
    translations: Dictionary["eegToHypnogram"]["hypnogram"];
};

const STAGES: readonly SleepStage[] = ["W", "REM", "N1", "N2", "N3"];

// SVG 视图框和绘图区域的尺寸
const VIEWBOX_WIDTH = 1200;
const VIEWBOX_HEIGHT = 420;
const PLOT_LEFT = 76;
const PLOT_RIGHT = 28;
const PLOT_TOP = 28;
const PLOT_BOTTOM = 58;
const TICK_INTERVALS = 6;

function formatTranslation(
    template: string,
    values: Record<string, string | number> = {},
): string {
    return Object.entries(values).reduce(
        (formatted, [key, value]) =>
            formatted.replaceAll(`{${key}}`, String(value)),
        template,
    );
}

function formatTime(seconds: number): string {
    const roundedSeconds = Math.max(0, Math.round(seconds));
    const hours = Math.floor(roundedSeconds / 3600);
    const minutes = Math.floor((roundedSeconds % 3600) / 60);

    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, "0")}`;
    }

    const remainingSeconds = roundedSeconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export function HypnogramPainter({
    csvResult,
    translations,
}: HypnogramPainterProps) {
    const id = useId();
    const titleId = `${id}-title`;
    const descriptionId = `${id}-description`;
    const parsedResult = parseHypnogramCsv(csvResult);

    if ("error" in parsedResult) {
        return (
            <div className="hypnogram-error" role="alert">
                {formatTranslation(translations.errors[parsedResult.error], parsedResult.values)}
            </div>
        );
    }

    const { epochs } = parsedResult;
    const firstStart = epochs[0].startSeconds;
    const lastEnd = epochs.reduce(
        (latestEnd, epoch) => Math.max(latestEnd, epoch.endSeconds),
        firstStart,
    );
    const timeSpan = Math.max(lastEnd - firstStart, 1);
    const plotWidth = VIEWBOX_WIDTH - PLOT_LEFT - PLOT_RIGHT;
    const plotHeight = VIEWBOX_HEIGHT - PLOT_TOP - PLOT_BOTTOM;
    const stageSpacing = plotHeight / (STAGES.length - 1);
    const xForTime = (seconds: number) =>
        PLOT_LEFT + ((seconds - firstStart) / timeSpan) * plotWidth;
    const yForStage = (stage: SleepStage) =>
        PLOT_TOP + STAGES.indexOf(stage) * stageSpacing;

    const path = epochs.map(({ startSeconds, endSeconds, stage }, index) => {
        const y = yForStage(stage);
        const endX = xForTime(endSeconds);
        const previous = epochs[index - 1];
        const isContinuous = previous && Math.abs(startSeconds - previous.endSeconds) < 0.001;

        return isContinuous ? `V ${y} H ${endX}` : `M ${xForTime(startSeconds)} ${y} H ${endX}`;
    }).join(" ");

    const ticks = Array.from({ length: TICK_INTERVALS + 1 }, (_, index) => {
        const ratio = index / TICK_INTERVALS;
        return {
            x: PLOT_LEFT + ratio * plotWidth,
            label: formatTime(ratio * timeSpan),
        };
    });

    return (
        <figure className="hypnogram-figure">
            <div className="hypnogram-chart-scroll">
                <svg
                    className="hypnogram-chart"
                    viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
                    role="img"
                    aria-labelledby={titleId}
                    aria-describedby={descriptionId}
                >
                    <title id={titleId}>{translations.title}</title>
                    <desc id={descriptionId}>
                        {formatTranslation(translations.description, {
                            count: epochs.length,
                        })}
                    </desc>

                    <rect
                        className="hypnogram-plot-background"
                        x={PLOT_LEFT}
                        y={PLOT_TOP}
                        width={plotWidth}
                        height={plotHeight}
                    />

                    {STAGES.map((stage) => {
                        const y = yForStage(stage);
                        return (
                            <g key={stage}>
                                <line
                                    className="hypnogram-grid-line"
                                    x1={PLOT_LEFT}
                                    x2={PLOT_LEFT + plotWidth}
                                    y1={y}
                                    y2={y}
                                />
                                <text
                                    className="hypnogram-stage-label"
                                    x={PLOT_LEFT - 16}
                                    y={y}
                                >
                                    {translations.stages[stage]}
                                </text>
                            </g>
                        );
                    })}

                    {ticks.map((tick) => (
                        <g key={tick.x}>
                            <line
                                className="hypnogram-tick-line"
                                x1={tick.x}
                                x2={tick.x}
                                y1={PLOT_TOP}
                                y2={PLOT_TOP + plotHeight}
                            />
                            <text
                                className="hypnogram-time-label"
                                x={tick.x}
                                y={PLOT_TOP + plotHeight + 28}
                            >
                                {tick.label}
                            </text>
                        </g>
                    ))}

                    <path className="hypnogram-stage-path" d={path} />

                    <text
                        className="hypnogram-axis-title"
                        x={PLOT_LEFT + plotWidth / 2}
                        y={VIEWBOX_HEIGHT - 8}
                    >
                        {translations.timeAxis}
                    </text>
                </svg>
            </div>
            <figcaption className="hypnogram-caption">
                {formatTranslation(translations.summary, {
                    count: epochs.length,
                    duration: formatTime(timeSpan),
                })}
            </figcaption>
        </figure>
    );
}
