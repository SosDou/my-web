import { useEffect, useRef, useState } from "react";

const MAX_FILE_SIZE = 500 * 1024 * 1024;
const WORKER_URL = "/eeg-to-hypnogram/eeg-inference.worker.js";

type ProgressStage = "loading" | "reading" | "predicting";
type FileError = "invalidExtension" | "emptyFile" | "fileTooLarge";

type WorkerMessage =
    | { type: "progress"; stage: ProgressStage }
    | { type: "success"; csv: string }
    | { type: "error"; message: string };

type Prediction =
    | { status: "idle" }
    | { status: "running"; stage: "preparing" | ProgressStage }
    | { status: "completed"; csv: string }
    | { status: "failed"; error: FileError | "workerLoadFailed" }
    | { status: "failed"; message: string };

function validateFile(file: File): FileError | undefined {
    if (!file.name.toLowerCase().endsWith(".edf")) return "invalidExtension";
    if (file.size === 0) return "emptyFile";
    if (file.size > MAX_FILE_SIZE) return "fileTooLarge";
}

export function useEdfPrediction() {
    const workerRef = useRef<Worker | null>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [prediction, setPrediction] = useState<Prediction>({ status: "idle" });
    const isRunning = prediction.status === "running";

    useEffect(() => () => {
        workerRef.current?.terminate();
        workerRef.current = null;
    }, []);

    function selectFile(file: File) {
        const error = validateFile(file);
        setSelectedFile(error ? null : file);
        setPrediction(error ? { status: "failed", error } : { status: "idle" });
    }

    function handleWorkerFailure(event: unknown) {
        console.error("EEG inference worker error:", event);
        workerRef.current?.terminate();
        workerRef.current = null;
        setPrediction({ status: "failed", error: "workerLoadFailed" });
    }

    function runPrediction() {
        if (!selectedFile || isRunning) return;

        setPrediction({ status: "running", stage: "preparing" });
        try {
            // 复用 Worker，避免每次推理时重新加载模型。
            let worker = workerRef.current;
            if (!worker) {
                worker = new Worker(WORKER_URL);
                workerRef.current = worker;
                worker.onerror = handleWorkerFailure;
                worker.onmessageerror = handleWorkerFailure;
                worker.onmessage = ({ data }: MessageEvent<WorkerMessage>) => {
                    switch (data.type) {
                        case "progress":
                            setPrediction({ status: "running", stage: data.stage });
                            break;
                        case "success":
                            setPrediction({ status: "completed", csv: data.csv });
                            break;
                        case "error":
                            setPrediction({ status: "failed", message: data.message });
                            break;
                    }
                };
            }
            worker.postMessage({ type: "predict", file: selectedFile });
        } catch (error) {
            handleWorkerFailure(error);
        }
    }

    return { selectedFile, prediction, isRunning, selectFile, runPrediction };
}
