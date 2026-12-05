"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/dictionaries/types";
import {
  CHINA_BBOX,
  GCJ02_INVERSE_DEFAULT_ITERATIONS,
  GCJ02_INVERSE_DEFAULT_THRESHOLD,
  GCJ02_INVERSE_MAX_ITERATIONS,
  gcj02ToWgs84WithProgress,
  wgs84ToGcj02,
  type InverseConversion,
  type MapCoordinate,
} from "./transform";

type Labels = Dictionary["tools"]["wgs84Gcj02"];
type Direction = "forward" | "inverse";

function formatCoordinate(value: number, digits = 8): string {
  return value.toFixed(digits);
}

export function CoordinateConverter({ labels, articleHref, breadcrumb }: { labels: Labels; articleHref: string; breadcrumb?: ReactNode }) {
  const [direction, setDirection] = useState<Direction>("forward");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [result, setResult] = useState<MapCoordinate | null>(null);
  const [iterationLimit, setIterationLimit] = useState(String(GCJ02_INVERSE_DEFAULT_ITERATIONS));
  const [precision, setPrecision] = useState(String(GCJ02_INVERSE_DEFAULT_THRESHOLD));
  const [inverseProgress, setInverseProgress] = useState<InverseConversion | null>(null);
  const [outside, setOutside] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function clearResult() {
    setResult(null);
    setInverseProgress(null);
    setError("");
    setCopied(false);
  }

  function convert(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopied(false);
    const lat = Number(latitude);
    const lng = Number(longitude);
    if (!latitude.trim() || !longitude.trim() || !Number.isFinite(lat) || !Number.isFinite(lng)
      || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      setResult(null);
      setInverseProgress(null);
      setError(labels.invalidCoordinates);
      return;
    }
    const limit = Number(iterationLimit);
    const threshold = Number(precision);
    if (direction === "inverse" && (!iterationLimit.trim() || !Number.isInteger(limit)
      || limit < 1 || limit > GCJ02_INVERSE_MAX_ITERATIONS)) {
      setResult(null);
      setInverseProgress(null);
      setError(labels.invalidIterations);
      return;
    }
    if (direction === "inverse" && (!precision.trim() || !Number.isFinite(threshold)
      || threshold <= 0 || threshold > 1)) {
      setResult(null);
      setInverseProgress(null);
      setError(labels.invalidPrecision);
      return;
    }
    setError("");
    const isOutside = lng < CHINA_BBOX.minLng || lng > CHINA_BBOX.maxLng
      || lat < CHINA_BBOX.minLat || lat > CHINA_BBOX.maxLat;
    setOutside(isOutside);
    if (direction === "forward") {
      setInverseProgress(null);
      setResult(wgs84ToGcj02(lat, lng));
    } else {
      const progress = gcj02ToWgs84WithProgress(lat, lng, limit, threshold);
      setInverseProgress(progress);
      setResult(progress.coordinate);
    }
  }

  function switchDirection() {
    if (result) {
      setLatitude(formatCoordinate(result.lat, resultDigits));
      setLongitude(formatCoordinate(result.lng, resultDigits));
    }
    setDirection(direction === "forward" ? "inverse" : "forward");
    clearResult();
  }

  async function copyResult() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(`${formatCoordinate(result.lat, resultDigits)}, ${formatCoordinate(result.lng, resultDigits)}`);
      setCopied(true);
    } catch {
      setError(labels.copyFailed);
    }
  }

  const source = direction === "forward" ? "WGS-84" : "GCJ-02";
  const target = direction === "forward" ? "GCJ-02" : "WGS-84";
  const resultDigits = direction === "inverse" && Number(precision) > 0
    ? Math.min(15, Math.max(8, Math.ceil(-Math.log10(Number(precision))) + 2))
    : 8;

  return (
    <section className="page-container page-shell w-full text-[var(--ds-color-foreground)]">
      {breadcrumb}
      <div className="mx-auto max-w-[var(--ds-reading-max)]">
        <h1 className="page-title">{labels.title}</h1>
        <p className="mt-[var(--ds-gap-title-description)] text-ds-body text-[var(--ds-color-muted-foreground)]">{labels.description}</p>

        <div className="mt-[var(--ds-gap-stack-lg)] rounded-[var(--ds-card-radius)] border border-[var(--ds-color-border)] bg-[var(--ds-color-card)] p-[var(--ds-card-padding)]">
          <div className="flex flex-wrap items-center gap-[var(--ds-gap-controls)]">
            <span className="text-ds-body font-semibold">{source} → {target}</span>
            <Button type="button" variant="outline" onClick={switchDirection}>{labels.switchDirection}</Button>
          </div>

          <form onSubmit={convert} className="mt-[var(--ds-gap-stack-lg)] flex flex-col gap-[var(--ds-gap-form-fields)]" noValidate>
            <div className="grid gap-[var(--ds-gap-form-fields)] sm:grid-cols-2">
              <label className="flex flex-col gap-[var(--ds-gap-label)] text-ds-body-sm font-medium">
                {labels.latitude}
                <input type="number" inputMode="decimal" step="any" min="-90" max="90" value={latitude}
                  placeholder={labels.latitudePlaceholder} onChange={(event) => { setLatitude(event.target.value); clearResult(); }}
                  aria-invalid={!!error} className="h-[var(--ds-input-height-lg)] w-full rounded-[var(--ds-input-radius)] border border-[var(--ds-color-input)] bg-[var(--ds-color-background)] px-[var(--ds-input-padding-inline)] text-ds-body font-normal text-[var(--ds-color-foreground)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-color-ring)]" />
              </label>
              <label className="flex flex-col gap-[var(--ds-gap-label)] text-ds-body-sm font-medium">
                {labels.longitude}
                <input type="number" inputMode="decimal" step="any" min="-180" max="180" value={longitude}
                  placeholder={labels.longitudePlaceholder} onChange={(event) => { setLongitude(event.target.value); clearResult(); }}
                  aria-invalid={!!error} className="h-[var(--ds-input-height-lg)] w-full rounded-[var(--ds-input-radius)] border border-[var(--ds-color-input)] bg-[var(--ds-color-background)] px-[var(--ds-input-padding-inline)] text-ds-body font-normal text-[var(--ds-color-foreground)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-color-ring)]" />
              </label>
            </div>
            {direction === "inverse" && (
              <div className="grid gap-[var(--ds-gap-form-fields)] sm:grid-cols-2">
                <label className="flex flex-col gap-[var(--ds-gap-label)] text-ds-body-sm font-medium">
                  {labels.iterationLimit}
                  <input type="number" inputMode="numeric" step="1" min="1" max={GCJ02_INVERSE_MAX_ITERATIONS}
                    value={iterationLimit} onChange={(event) => { setIterationLimit(event.target.value); clearResult(); }}
                    aria-invalid={!!error} className="h-[var(--ds-input-height-lg)] w-full rounded-[var(--ds-input-radius)] border border-[var(--ds-color-input)] bg-[var(--ds-color-background)] px-[var(--ds-input-padding-inline)] text-ds-body font-normal text-[var(--ds-color-foreground)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-color-ring)]" />
                </label>
                <label className="flex flex-col gap-[var(--ds-gap-label)] text-ds-body-sm font-medium">
                  {labels.precision}
                  <input type="number" inputMode="decimal" step="any" min="0" max="1"
                    value={precision} onChange={(event) => { setPrecision(event.target.value); clearResult(); }}
                    aria-invalid={!!error} className="h-[var(--ds-input-height-lg)] w-full rounded-[var(--ds-input-radius)] border border-[var(--ds-color-input)] bg-[var(--ds-color-background)] px-[var(--ds-input-padding-inline)] text-ds-body font-normal text-[var(--ds-color-foreground)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-color-ring)]" />
                </label>
              </div>
            )}
            {error && <p role="alert" className="m-0 text-ds-body-sm text-[var(--ds-color-destructive)]">{error}</p>}
            <div><Button type="submit">{labels.convert}</Button></div>
          </form>

          {result && (
            <div className="mt-[var(--ds-gap-stack-lg)] border-t border-[var(--ds-color-border)] pt-[var(--ds-gap-stack-lg)]" aria-live="polite">
              <h2 className="m-0 text-[length:var(--ds-text-title-sm-size)] font-semibold">{labels.result} · {target}</h2>
              <dl className="mt-[var(--ds-gap-stack)] grid gap-[var(--ds-gap-stack)] sm:grid-cols-2">
                <div><dt className="text-ds-body-sm text-[var(--ds-color-muted-foreground)]">{labels.latitude}</dt><dd className="m-0 break-all font-mono text-ds-body">{formatCoordinate(result.lat, resultDigits)}</dd></div>
                <div><dt className="text-ds-body-sm text-[var(--ds-color-muted-foreground)]">{labels.longitude}</dt><dd className="m-0 break-all font-mono text-ds-body">{formatCoordinate(result.lng, resultDigits)}</dd></div>
              </dl>
              {direction === "inverse" && inverseProgress && !outside && (
                <div className="mt-[var(--ds-gap-stack-lg)]">
                  <h3 className="m-0 text-ds-body font-semibold">{labels.iterationProgress}</h3>
                  <p className="mt-[var(--ds-gap-label)] text-ds-body-sm text-[var(--ds-color-muted-foreground)]">
                    {inverseProgress.steps.length} / {iterationLimit} · {inverseProgress.converged ? labels.converged : labels.limitReached}
                  </p>
                  <progress value={inverseProgress.steps.length} max={Number(iterationLimit)}
                    aria-label={labels.iterationProgress} className="mt-[var(--ds-gap-label)] h-[var(--ds-space-8)] w-full accent-[var(--ds-color-brand-primary-strong)]" />
                  <ol className="mt-[var(--ds-gap-stack)] flex max-h-64 flex-col gap-[var(--ds-gap-stack-sm)] overflow-y-auto pl-[var(--ds-space-24)] text-ds-body-sm">
                    {inverseProgress.steps.map((step) => (
                      <li key={step.iteration}>
                        <span className="font-medium">{labels.iteration} {step.iteration}:</span>{" "}
                        <span className="font-mono">{formatCoordinate(step.lat, resultDigits)}, {formatCoordinate(step.lng, resultDigits)}</span>{" "}
                        <span className="text-[var(--ds-color-muted-foreground)]">({labels.error}: {Math.max(Math.abs(step.errorLat), Math.abs(step.errorLng)).toExponential(2)}°)</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {outside && <p className="text-ds-body-sm text-[var(--ds-color-muted-foreground)]">{labels.outsideChina}</p>}
              <Button type="button" variant="outline" className="mt-[var(--ds-gap-stack)]" onClick={copyResult}>{copied ? labels.copied : labels.copy}</Button>
            </div>
          )}
        </div>
        <p className="mt-[var(--ds-gap-stack-lg)] text-ds-body-sm text-[var(--ds-color-muted-foreground)]">
          {labels.note} <Link href={articleHref} className="text-[var(--ds-color-link)] underline hover:text-[var(--ds-color-link-hover)]">{labels.learnMore}</Link>
        </p>
      </div>
    </section>
  );
}
