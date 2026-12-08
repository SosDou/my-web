const EXPECTED_HEADER = ["epoch_index", "start_seconds", "duration_seconds", "stage_id", "stage"];
const STAGE_BY_ID = ["W", "N1", "N2", "N3", "REM"] as const;

export type SleepStage = (typeof STAGE_BY_ID)[number];

type HypnogramEpoch = {
    startSeconds: number;
    endSeconds: number;
    stage: SleepStage;
};

type ParseResult =
    | { epochs: HypnogramEpoch[] }
    | {
        error: "noEpochData" | "invalidHeader" | "invalidRow" | "invalidValues" | "unorderedTimes";
        values?: Record<string, string | number>;
    };

function parseCsvLine(line: string): string[] | null {
    const fields: string[] = [];
    let field = "";
    let inQuotes = false;

    for (let index = 0; index < line.length; index += 1) {
        const character = line[index];
        if (character === '"') {
            if (inQuotes && line[index + 1] === '"') {
                field += '"';
                index += 1;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (character === "," && !inQuotes) {
            fields.push(field.trim());
            field = "";
        } else {
            field += character;
        }
    }

    if (inQuotes) return null;
    fields.push(field.trim());
    return fields;
}

export function parseHypnogramCsv(csv: string): ParseResult {
    const lines = csv
        .split(/\r?\n/)
        .map((line, index) => ({ text: line.trim(), row: index + 1 }))
        .filter(({ text }) => text.length > 0);

    if (lines.length < 2) return { error: "noEpochData" };

    const [headerLine, ...dataLines] = lines;
    const header = parseCsvLine(headerLine.text);
    if (
        header?.length !== EXPECTED_HEADER.length
        || header.some((field, index) => field !== EXPECTED_HEADER[index])
    ) {
        return { error: "invalidHeader", values: { header: EXPECTED_HEADER.join(",") } };
    }

    const epochs: HypnogramEpoch[] = [];
    for (const { text, row } of dataLines) {
        const fields = parseCsvLine(text);
        if (fields?.length !== EXPECTED_HEADER.length) {
            return { error: "invalidRow", values: { row } };
        }

        const [indexText, startText, durationText, stageIdText, stageText] = fields;
        const epochIndex = Number(indexText);
        const startSeconds = Number(startText);
        const durationSeconds = Number(durationText);
        const endSeconds = startSeconds + durationSeconds;
        const stage = STAGE_BY_ID[Number(stageIdText)];

        if (
            !indexText || !Number.isInteger(epochIndex) || epochIndex < 0
            || !startText || !Number.isFinite(startSeconds) || startSeconds < 0
            || !Number.isFinite(durationSeconds) || durationSeconds <= 0 || !Number.isFinite(endSeconds)
            || !stageIdText || !stage || stage !== stageText.toUpperCase()
        ) {
            return { error: "invalidValues", values: { row } };
        }

        const previousEpoch = epochs.at(-1);
        if (previousEpoch && startSeconds < previousEpoch.startSeconds) {
            return { error: "unorderedTimes", values: { row } };
        }

        epochs.push({ startSeconds, endSeconds, stage });
    }

    return { epochs };
}
